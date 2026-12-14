window.dataLayer=window.dataLayer||[];
function bfEvent(name,params){window.dataLayer.push(Object.assign({event:name,page_path:location.pathname},params||{}));}
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||!a.href)return;var h=a.href;
if(h.includes('wa.me')||h.includes('whatsapp.com')||h.includes('api.whatsapp'))bfEvent('whatsapp_click',{link_url:h});
else if(h.includes('uplcm.com')||h.includes('asiafilm.org'))bfEvent('ad_picture_click',{link_url:h});
else if(/package/i.test(h)||/package/i.test(a.textContent||''))bfEvent('package_click',{link_url:h});});
document.addEventListener('submit',function(e){bfEvent('audit_form_submit',{});});
if(/^\/blog\/.+/.test(location.pathname)){var sent=false;window.addEventListener('scroll',function(){if(sent)return;var d=document.documentElement;var pct=(d.scrollTop+innerHeight)/d.scrollHeight;if(pct>=0.75){sent=true;bfEvent('article_read',{scroll_percent:75});}},{passive:true});}
