window.dataLayer=window.dataLayer||[];
function bfEvent(name,params){window.dataLayer.push(Object.assign({event:name,page_path:location.pathname},params||{}));}
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||!a.href)return;var h=a.href;var t=(a.textContent||'').trim();
var decoded=h;try{decoded=decodeURIComponent(h);}catch(_){}
if(h.includes('wa.me')||h.includes('whatsapp.com')||h.includes('api.whatsapp'))bfEvent('whatsapp_click',{link_url:h,link_text:t});
if(h.includes('uplcm.com')||h.includes('asiafilm.org'))bfEvent('ad_picture_click',{link_url:h});
if(/package/i.test(decoded)||/package/i.test(t)||/get (starter|growth|scale) pricing/i.test(t))bfEvent('package_click',{link_url:h,link_text:t});},true);
document.addEventListener('submit',function(e){bfEvent('audit_form_submit',{});});
if(/^\/blog\/.+/.test(location.pathname)){var sent=false;window.addEventListener('scroll',function(){if(sent)return;var d=document.documentElement;var pct=(d.scrollTop+innerHeight)/d.scrollHeight;if(pct>=0.75){sent=true;bfEvent('article_read',{scroll_percent:75});}},{passive:true});}
