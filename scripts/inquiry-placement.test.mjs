import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';

const moduleURL = text => 'data:text/javascript;base64,' + Buffer.from(text).toString('base64');
const read = file => stripTypeScriptTypes(readFileSync(new URL('../src/lib/'+file+'.ts',import.meta.url),'utf8'));
const source = read('inquiry-client').replace("'./ai-referral.mjs'", JSON.stringify(new URL('../src/lib/ai-referral.mjs',import.meta.url).href));
const {initInquiryTracking, inquiryPlacement} = await import(moduleURL(source));
const {initWhatsAppLinks} = await import(moduleURL(read('whatsapp-client')
  .replace("'./inquiry-client'", JSON.stringify(moduleURL(source)))
  .replace("'./whatsapp'", JSON.stringify(moduleURL(read('whatsapp'))))));

class Link {
  constructor(href, parents={}, dataset={}) {
    const url = new URL(href, window.location.href);
    Object.assign(this, {href:url.href, origin:url.origin, pathname:url.pathname, hash:url.hash, parents, dataset});
  }
  closest(selector) {
    if (selector === 'a[href]' || selector === 'a[href], #wa-trigger') return this;
    return this.parents[selector] || null;
  }
}
function setup(path, code, transport='gtag') {
  const events=[], callbacks=[];
  globalThis.Element = globalThis.HTMLAnchorElement = Link;
  globalThis.window = {location:new URL('https://www.fitcloo.com'+path), dataLayer:events};
  if(transport==='gtag') window.gtag = (type,event,params)=>events.push({event,...params});
  globalThis.location = window.location;
  globalThis.document = {
    documentElement:{lang:path.startsWith('/es/')?'es':'en',dataset:{}},referrer:'',
    getElementById:id=>id==='inquiry-form'?{}:null,
    querySelectorAll:()=>[],
    querySelector:s=>s.startsWith('[data-inquiry-view-code]') && code ? {dataset:{inquiryViewCode:code}} : null,
    addEventListener:(name,cb)=>{if(name==='click')callbacks.push(cb)}
  };
  for(let i=0;i<2;i++){initInquiryTracking();initWhatsAppLinks()}
  return {events,click:target=>callbacks.forEach(fn=>fn({target}))};
}
for (const mode of ['gtag','dataLayer']) {
  test(mode+' - single product view and correct location even on a product page',()=>{
    const {events, click}=setup('/es/products/3366/','3366',mode);
    assert.deepEqual(events.map(e=>[e.event,e.product_code,e.site_language]),[['view_product','3366','es']]);
    click(new Link('/es/inquiry/?style=untrusted#inquiry-form'));
    click(new Link('https://wa.me/123'));
    click(new Link('https://wa.me/123',{'footer':true}));
    click(new Link('https://wa.me/123',{'.whatsapp-float, .quote-float':true}));
    assert.deepEqual(events.slice(1).map(e=>[e.event,e.cta_location]),[
      ['quote_link_click','product_detail'],['whatsapp_click','product_detail'],
      ['whatsapp_click','footer'],['whatsapp_click','floating']
    ]);
    assert.equal(events[1].product_code,'3366');
    assert.ok(!JSON.stringify(events).includes('untrusted'));
  });
  test(mode+' - inline and route CTAs, catalog SKUs and exclusion of unrelated links',()=>{
    const {events,click}=setup('/ready-to-ship/',null,mode);
    const card={dataset:{waProductCode:'B3086+K7013'}};
    click(new Link('#inquiry-form',{'.whatsapp-float, .quote-float':true}));
    click(new Link('/inquiry/',{'[data-home-hero]':true}));
    click(new Link('/inquiry/#bulk=B3086%2BK7013',{'article[data-wa-product-code]':card,'[data-ready-card]':card}));
    click(new Link('https://wa.me/123',{'[data-ready-card]':card},{waProductCode:'B3086+K7013'}));
    click(new Link('https://wa.me/123',{section:{querySelector:()=>true}}));
    click(new Link('https://example.invalid/inquiry/'));
    click(new Link('#catalog'));
    click(new Link('#inquiry'));
    assert.deepEqual(events.map(e=>[e.cta_location,e.source_component]),[
      ['floating','FloatingButtons'],['hero','HomeHero'],['catalog','ReadyStockCatalog'],
      ['product_card','ReadyStockCatalog'],['hero','PageHero']
    ]);
    assert.equal(events[2].product_code,card.dataset.waProductCode);
    assert.equal(events[3].style_code,card.dataset.waProductCode);
    assert.equal(events.filter(e=>e.event==='quote_link_click').length,3);
  });
}
test('unrelated same-page links on the quote page never count as inquiry starts',()=>{
  const {events,click}=setup('/inquiry/');
  click(new Link('#'));
  click(new Link('#unrelated'));
  click(new Link('/inquiry/'));
  assert.equal(events.length,0);
  click(new Link('#inquiry-form'));
  assert.deepEqual(events.map(e=>e.event),['quote_link_click']);
});
test('legacy views stay opt-in and explicit overrides take precedence',()=>{
  const {events}=setup('/products/womens-yoga-set/');
  assert.equal(events.length,0);
  const link=new Link('/inquiry/',{header:true},{waSourceComponent:'WholesaleSolutions',waCtaLocation:'homepage_featured_product'});
  assert.deepEqual(inquiryPlacement(link),{source_component:'WholesaleSolutions',cta_location:'homepage_featured_product'});
});
for(const mode of ['gtag','dataLayer']){
  test(mode+' - A08 adds only an allowlisted intent to the existing English quote click',()=>{
    const {events,click}=setup('/inquiry/?private=test#bulk=8650',null,mode);
    const link=new Link('https://wa.me/123?text=private-note', {'.whatsapp-float, .quote-float':true});
    click(link);
    const legacy=events.pop();
    for(const value of ['general','style_quote','price_only','sample','branding','mixed']){
      link.dataset.waQuoteIntent=value;
      click(link);
      assert.deepEqual(events.splice(0),[{...legacy,quote_intent:value}]);
    }
    assert.equal(legacy.event,'whatsapp_click');
    assert.equal(legacy.page_path,'/inquiry/');
    assert.equal(legacy.cta_location,'floating');
    assert.doesNotMatch(JSON.stringify(legacy),/private|8650/);
    link.dataset.waQuoteIntent='private-note';
    click(link);
    assert.deepEqual(events,[legacy]);
    for(const path of ['/','/es/inquiry/','/ready-to-ship/']){
      const other=setup(path,null,mode);
      link.dataset.waQuoteIntent='sample';
      other.click(link);
      assert.ok(!('quote_intent' in other.events[0]));
    }
  });
}
