/* Project-owned Cloudflare Web Analytics. Failure to load it is non-blocking. */
(()=>{
 if(document.querySelector('script[data-cf-beacon]'))return;
 const beacon=document.createElement('script');
 beacon.type='module';
 beacon.src='https://static.cloudflareinsights.com/beacon.min.js';
 beacon.dataset.cfBeacon=JSON.stringify({token:'31aa2017f59545979f5ee699ec0c229c'});
 beacon.onerror=()=>{};
 document.head.append(beacon);
})();
