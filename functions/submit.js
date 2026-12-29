import { sampleLogos, validDestination, validPostalCode } from "../src/lib/sample-quote.mjs";

const escapeHtml = (value) => String(value ?? "")
  .slice(0, 5000)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

const detailRow = (label, value, fallback = "Not provided") =>
  `<p><strong>${label}:</strong> ${escapeHtml(value || fallback)}</p>`;

// Email clients collapse bare newlines. Keep real line and paragraph
// boundaries even when client CSS is stripped. Never interpret buyer HTML.
function messageBlock(value) {
  const text = value?.trim() || "No message";
  const blocks = escapeHtml(text).replace(/\r\n?/g, "\n").split(/\n(?:[ \t]*\n)+/);
  return '<div style="margin:20px 0;padding:15px 17px;border:1px solid #dedede;border-radius:8px;line-height:1.55;overflow-wrap:anywhere;word-break:break-word">' +
    '<strong>Message:</strong>' +
    blocks.map(block=>'<p style="margin:12px 0 0">' + block.replaceAll("\n","<br>") + '</p>').join("") +
    '</div>';
}

// The explicit sample fields are sent together. Legacy forms and ordinary
// wholesale orders (even a single piece) keep their existing contract.
function sampleSummary(data) {
  const items = data.sample_items?.trim();
  const country = data.country?.trim() || "";
  const code = data.postal_code?.trim() || "";
  const exempt = data.no_postal_code === "yes";
  if (!items || !Object.hasOwn(sampleLogos, data.sample_logo) || !validDestination(country) ||
      (data.no_postal_code && !exempt) || (exempt ? !!code : !validPostalCode(code))) return null;
  return {
    items, country, logo: sampleLogos[data.sample_logo],
    postal: exempt ? "No postal code for this destination" : code,
  };
}

function sampleCard(sample) {
  return `<div style="margin:18px 0;padding:16px 18px;background:#fbf7ec;border-left:3px solid #c9a84c;line-height:1.55;overflow-wrap:anywhere">
    <strong style="color:#785918;font-size:17px">Sample quote</strong>
    <div style="margin:6px 0 10px">${escapeHtml(sample.items).replaceAll("\n","<br>")}</div>
    <div><strong>Sample logo:</strong> ${escapeHtml(sample.logo)}</div>
    <div><strong>Ship to:</strong> ${escapeHtml(sample.country)}</div>
    <div><strong>ZIP / postal code:</strong> ${escapeHtml(sample.postal)}</div>
  </div>`;
}

const attributionFields = ['landing_page', 'referrer', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'ai_source'];
const invalid = (error, status = 400) => new Response(JSON.stringify({ error }), {
  status, headers: { 'Content-Type': 'application/json' },
});

function validateAttachment(file) {
  if (!file || typeof file !== 'object' || typeof file.filename !== 'string' ||
      file.filename.length > 180 || /[\\/\x00-\x1f\x7f]/.test(file.filename) ||
      !/\.(png|ai|pdf)$/i.test(file.filename) || typeof file.content !== 'string') {
    throw new Error('Choose a PNG, AI or PDF file up to 10 MB.');
  }
  if (!file.content.length || file.content.length > 4 * Math.ceil(10 * 1024 * 1024 / 3) ||
      file.content.length % 4 || !/^[A-Za-z0-9+/]*={0,2}$/.test(file.content)) {
    throw new Error('Invalid attachment or file exceeds 10 MB.');
  }
  const decodedLength = file.content.length * 3 / 4 - (file.content.endsWith('==') ? 2 : file.content.endsWith('=') ? 1 : 0);
  const decoded = atob(file.content.slice(0, 32));
  if (decodedLength > 10 * 1024 * 1024) throw new Error('File exceeds 10 MB.');
  const ext = file.filename.split('.').pop().toLowerCase();
  const valid = ext === 'png' ? decoded.startsWith('\x89PNG\r\n\x1a\n') :
    ext === 'pdf' ? decoded.startsWith('%PDF-') : decoded.startsWith('%PDF-') || decoded.startsWith('%!PS-Adobe-');
  if (!valid) throw new Error('The attachment content does not match PNG, AI or PDF format.');
  return { filename: file.filename, content: file.content };
}

const syncCrmLead = async (data, env, inquiryId, reference) => {
  const webhookUrl = String(env.CRM_WEBHOOK_URL || "").trim();
  const apiSecret = String(env.CRM_API_SECRET || "").trim();

  if (!webhookUrl || !apiSecret) {
    console.warn(JSON.stringify({ event: 'crm_sync_skipped', inquiryId, reference, reason: 'configuration' }));
    return;
  }

  try {
    const endpoint = new URL("/api/crm/leads/website", webhookUrl);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiSecret}`,
      },
      body: JSON.stringify({
        inquiryId,
        reference,
        name: data.name,
        email: data.email,
        company: data.company,
        phone: data.phone,
        whatsapp: data.whatsapp || data.phone,
        country: data.country,
        inquiryType: data.inquiry_type,
        productType: data.product_type,
        quantity: data.quantity,
        colorsSizes: data.colors_sizes,
        targetLaunch: data.target_launch,
        brandingPackaging: data.branding_requirements,
        referenceLink: data.reference_link,
        material: data.material,
        logoPlacement: data.logo_placement,
        message: data.message,
        language: data.language || "en",
        pagePath: data.page_path,
        submittedAt: new Date().toISOString(),
        pageUrl: data.page_url || "https://www.fitcloo.com/inquiry/",
        productCode: data.product_code,
        productName: data.product_name,
        attribution: Object.fromEntries(attributionFields.map(key => [key, data[key] || ''])),
        attachmentFilename: data.attachment?.filename,
      }),
      signal: AbortSignal.timeout(5000),
    });

    // Correlate provider acceptance with CRM acknowledgement without logging buyer details.
    const receipt = await response.json().catch(() => null);
    const outcome = { inquiryId, reference, status: response.status };
    if (response.ok && receipt?.ok !== false && receipt?.success !== false && !receipt?.error) {
      // A bare HTTP 2xx is weaker than a positive acknowledgement with an inbox id.
      const acknowledged = receipt?.ok === true && typeof receipt.id === 'string' && Boolean(receipt.id);
      console.log(JSON.stringify({ event: 'crm_sync_accepted', ...outcome, acknowledged }));
    } else {
      console.error(JSON.stringify({ event: 'crm_sync_failed', ...outcome }));
    }
  } catch (error) {
    console.error(JSON.stringify({ event: 'crm_sync_failed', inquiryId, reference, reason: error?.name || 'network' }));
  }
};

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const RESEND_API_KEY = env.RESEND_API_KEY;

    if (!RESEND_API_KEY) {
      console.error("Inquiry email is not configured: missing RESEND_API_KEY.");
      return new Response(JSON.stringify({
        error: "The inquiry service is temporarily unavailable. Please contact us on WhatsApp.",
      }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (Number(request.headers?.get('content-length')) > 15 * 1024 * 1024) return invalid('Request too large', 413);
    let data;
    try { data = await request.json(); } catch { return invalid('Invalid JSON'); }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return invalid('Invalid inquiry');
    if (Object.entries(data).some(([key, value]) => key !== 'attachment' && (typeof value !== 'string' || value.length > 5000))) return invalid('Invalid field or field too long');

    if (!['chatgpt', 'claude', 'gemini', 'copilot', 'perplexity'].includes(data.ai_source)) delete data.ai_source;

    // Quietly accept bot submissions caught by the hidden website field.
    if (data.website) {
      return new Response(JSON.stringify({ success: true }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    // Basic validation
    if (!data.name?.trim() || (!data.email?.trim() && !data.phone?.trim()) || !data.product_type?.trim()) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const hasSample = Object.hasOwn(data, "sample_items") || Object.hasOwn(data, "sample_logo");
    const sample = hasSample ? sampleSummary(data) : null;
    const stockQuote = data.inquiry_type === 'Ready-stock wholesale' && data.page_path === '/inquiry/';
    // Style, color and size details can be in the buyer's message, not a
    // separate field. Don't label them missing on a stock or sample quote.
    const optionalRow = (label, value) => (sample || stockQuote) && !value?.trim() ? "" : detailRow(label, value);
    if (hasSample && !sample) return invalid("Check the sample logo, shipping country and postal code.");

    let attachment;
    if (data.attachment !== undefined) {
      try { attachment = validateAttachment(data.attachment); } catch (error) { return invalid(error.message); }
    }

    const reference = 'FC-' + crypto.randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase();
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Fitclo Website <inquiry@fitcloo.com>",
        to: ["sales@fitcloo.com"],
        subject: `[${reference}] New ${sample && data.inquiry_type === "Sample request" ? "Sample" : escapeHtml(data.inquiry_type || "Website")} Inquiry from ${escapeHtml(data.name)}`,
        reply_to: data.email || undefined,
        ...(attachment ? { attachments: [attachment] } : {}),
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #eee; border-radius: 10px;">
            <h2 style="color: #C9A84C;">New Website Inquiry</h2>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            ${detailRow("Reference", reference)}
            ${sample ? sampleCard(sample) : ""}
            ${detailRow("Name", data.name)}
            ${detailRow("Email", data.email)}
            ${optionalRow("Company", data.company)}
            ${optionalRow("Phone / WhatsApp", data.phone)}
            ${sample ? "" : detailRow("Country / Region", data.country)}
            ${detailRow("Inquiry Type", data.inquiry_type)}
            ${detailRow("Product Type", data.product_type)}
            ${detailRow("Quantity", data.quantity)}
            ${optionalRow("Colors & Sizes", data.colors_sizes)}
            ${optionalRow("Target Launch", data.target_launch)}
            ${optionalRow("Branding & Packaging", data.branding_requirements)}
            ${optionalRow("Reference / Tech Pack Link", data.reference_link)}
            ${optionalRow("Material", data.material)}
            ${optionalRow("Logo Placement", data.logo_placement)}
            ${messageBlock(data.message)}
            ${data.product_name ? detailRow("Product Name", data.product_name) : ""}
            ${data.product_code ? detailRow("Product Code", data.product_code) : ""}
            ${data.page_url ? detailRow("Page URL", data.page_url) : ""}
            ${detailRow("Language", data.language || "en")}
            ${data.page_path ? detailRow("Page Path", data.page_path) : ""}
            ${data.source_page ? detailRow("Source Page", data.source_page) : ""}
            ${attributionFields.filter(key => data[key]).map(key => detailRow(key, data[key])).join('')}
            ${attachment ? detailRow('Attachment', attachment.filename) : ''}
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #888;">This inquiry was sent from the contact form on fitcloo.com.</p>
          </div>
        `,
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!res.ok) {
      console.error(JSON.stringify({ event: 'inquiry_rejected', reference, status: res.status }));
      return new Response(JSON.stringify({
        error: "We couldn't send your request right now. Please try again or contact us on WhatsApp.",
      }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }

    const result = await res.json();
    if (!result.id) return invalid('The email provider did not confirm acceptance. Please try again.', 502);
    console.log(JSON.stringify({ event: 'inquiry_accepted', reference, id: result.id, language: data.language || 'en', page_path: typeof data.page_path === 'string' ? data.page_path.split('?')[0].slice(0,300) : '', has_attachment: Boolean(attachment) }));
    // Keep the existing CRM schema. The inbox can read the same sample facts
    // through its existing message field even without new custom columns.
    const crmData = sample ? { ...data, message: [
      "Sample quote", sample.items, "Sample logo: "+sample.logo,
      "Ship to: "+sample.country, "ZIP / postal code: "+sample.postal, "", data.message
    ].join("\n") } : data;
    const crmTask = syncCrmLead(crmData, env, result.id, reference);

    try {
      context.waitUntil?.(crmTask);
    } catch (error) {
      console.error("Unable to register CRM background sync; failure was ignored:", error);
    }

    return new Response(JSON.stringify({
      success: true,
      message: "Email sent successfully",
      id: result.id,
      reference
    }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(JSON.stringify({ event: 'inquiry_error', reason: err?.name || 'unknown' }));
    return new Response(JSON.stringify({ error: "Unable to confirm your request. Please try again or contact us directly." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
