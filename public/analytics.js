/* Basic consent mode: never fetch GTM before opt-in. */
(function(){
'use strict';
const key='lab_analytics_consent_v1',ttl=180*86400000;
let preference=null,loaded=false;
try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&['allow','deny'].includes(saved.choice)&&Date.now()-saved.at<ttl&&Date.now()>=saved.at)preference=saved.choice;}catch{}
window.dataLayer=window.dataLayer||[];
window.gtag=function(){window.dataLayer.push(arguments);};
window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
window.labAnalyticsAllowed=function(){return preference==='allow';};
function start(){
 if(loaded||preference!=='allow')return;
 loaded=true;
 window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 const product=location.pathname.match(/\/(payready|bidguard|agentproof)\.html$/);
 window.dataLayer.push({product:product?product[1]:'other'});
 window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtm.js?id=GTM-58D78ZZ5';tag.id='lab-gtm';document.head.append(tag);
}
function remember(choice){preference=choice;try{localStorage.setItem(key,JSON.stringify({choice,at:Date.now()}));}catch{}}
if(preference==='allow')start();
document.addEventListener('DOMContentLoaded',function(){
 const panel=document.createElement('aside');panel.id='analytics-consent';panel.setAttribute('aria-label','Analytics preferences');panel.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;max-width:680px;margin:auto;z-index:1000;padding:16px;background:#fff;color:#172a32;border:1px solid #bccbc9;border-radius:12px;box-shadow:0 4px 24px #223b3230;font:14px/1.5 system-ui';
 panel.innerHTML='<strong>Optional analytics</strong><p style="margin:6px 0 12px">Allow Google analytics tags to measure page visits and demo engagement? Declining does not affect the demos or registration. <a href="privacy.html">Privacy notice</a>.</p>';
 const allow=document.createElement('button');allow.type='button';allow.textContent='Allow analytics';
 const deny=document.createElement('button');deny.type='button';deny.textContent='Decline analytics';deny.className='ghost';deny.style.marginLeft='8px';
 panel.append(allow,deny);document.body.append(panel);
 const prefs=document.createElement('button');prefs.type='button';prefs.className='ghost';prefs.textContent='Analytics preferences';prefs.setAttribute('aria-controls',panel.id);prefs.style.cssText='display:block;margin:16px auto;font-size:13px';document.body.append(prefs);
 function toggle(show){panel.hidden=!show;panel.style.display=show?'block':'none';prefs.setAttribute('aria-expanded',String(show));}
 toggle(!preference);
 prefs.addEventListener('click',()=>toggle(panel.hidden));
 allow.addEventListener('click',()=>{remember('allow');start();toggle(false);prefs.focus();});
 deny.addEventListener('click',()=>{const hadLoaded=loaded;remember('deny');toggle(false);if(hadLoaded){window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});location.reload();}else prefs.focus();});
});
})();