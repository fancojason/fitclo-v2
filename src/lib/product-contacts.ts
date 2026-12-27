// Only product and general quote entry points may receive purchase details.
// Keep weekly requests, support, OEM and consultation links independent.
export function productContacts() {
  const quotes=Array.from(document.links).filter(a=>a.origin===location.origin &&
    a.pathname==='/inquiry/' && !a.search && (!a.hash || a.hash.startsWith('#bulk=')));
  const links=Array.from(document.links).filter(a=>a.matches('main a, .r7-contact a') &&
    ['api.whatsapp.com','wa.me'].includes(a.hostname));
  const trigger=document.getElementById('wa-trigger');
  function chats(message:string){
    for(const a of links){
      const url=new URL(a.href);
      url.searchParams.set('text',message);
      a.href=url.href;
    }
    if(trigger && links.length) trigger.dataset.waUrl=links[0].href;
  }
  return {quotes,chats};
}

