/* LEXIQUE mascot: shared navigation transition */
(function(){
 if(window.__lexiqueBrandLoaderReady)return;window.__lexiqueBrandLoaderReady=true;
 const mascot='assets/lexique-mascot.webp';
 const header=document.querySelector('.site-header');
 if(header&&!header.querySelector('.lx-mascot-mark')){
  const mark=document.createElement('img');mark.className='lx-mascot-mark';mark.src=mascot;mark.alt='LEXIQUE mascot';mark.setAttribute('aria-hidden','true');header.appendChild(mark);
 }
 const overlay=document.createElement('div');overlay.className='lx-page-loader';overlay.setAttribute('role','status');overlay.setAttribute('aria-live','polite');
 overlay.innerHTML='<span class="lx-loader-sparkle one" aria-hidden="true">✦</span><span class="lx-loader-sparkle two" aria-hidden="true">✧</span><div class="lx-loader-card"><img class="lx-loader-mascot" src="'+mascot+'" alt=""><p class="lx-loader-title">UN PETIT INSTANT !</p><p class="lx-loader-copy">On prépare votre prochaine étape…</p><span class="lx-loader-track" aria-hidden="true"></span></div>';
 document.body.appendChild(overlay);
 let hideTimer;
 function hide(){overlay.classList.remove('is-visible');document.body.classList.remove('lx-is-leaving');clearTimeout(hideTimer)}
 function show(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.body.classList.add('lx-is-leaving');overlay.classList.add('is-visible');clearTimeout(hideTimer);hideTimer=setTimeout(hide,9000)}
 document.addEventListener('click',function(event){
  const link=event.target.closest('a[href]');if(!link)return;
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  if(link.target&&link.target!=='_self'||link.hasAttribute('download'))return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||url.pathname===location.pathname&&url.search===location.search||url.hash&&url.pathname===location.pathname)return;
  if(!/\.html?$/.test(url.pathname))return;
  show();
 },true);
 window.addEventListener('pageshow',hide);
 window.addEventListener('pagehide',function(){clearTimeout(hideTimer)});
})();
