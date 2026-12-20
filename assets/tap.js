/* Tap tools for phones: no pointer on a touch screen, so a tap shows the chosen tool (hammer by default) where the finger lands. */
(function(){
if(matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var RM=matchMedia('(prefers-reduced-motion: reduce)');
var T=['hammer','tape','flashlight','drill','caliper'];
var st=document.createElement('style');
st.textContent='.idst-tap{position:fixed;width:84px;height:84px;margin:-42px 0 0 -42px;pointer-events:none;z-index:2147483646;transform-origin:70% 80%;animation:idstTap .55s ease-out forwards}'+
'@keyframes idstTap{0%{opacity:0;transform:rotate(-35deg) scale(.7)}25%{opacity:1;transform:rotate(12deg) scale(1)}45%{transform:rotate(-4deg) scale(1)}75%{opacity:1}100%{opacity:0;transform:rotate(0) scale(.95)}}'+
'.idst-tap-r{position:fixed;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:3px solid #E9925A;pointer-events:none;z-index:2147483645;animation:idstRing .5s ease-out forwards}'+
'@keyframes idstRing{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(5)}}';
document.head.appendChild(st);
function tool(){var c='hammer';try{c=localStorage.getItem('idst-cursor')||c}catch(e){}if(c==='normal')return null;return T.indexOf(c)>-1?c:'hammer'}
var last=0;
document.addEventListener('pointerdown',function(e){
 if(e.pointerType==='mouse'||RM.matches)return;
 var t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable=true]'))return;
 var now=Date.now();if(now-last<120)return;last=now;
 var c=tool();if(!c)return;
 var r=document.createElement('div');r.className='idst-tap-r';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
 var i=document.createElement('img');i.className='idst-tap';i.alt='';i.src='/assets/tap/'+c+'.png';i.style.left=e.clientX+'px';i.style.top=e.clientY+'px';
 document.body.appendChild(r);document.body.appendChild(i);
 setTimeout(function(){r.remove();i.remove()},650);
},{passive:true});
})();
