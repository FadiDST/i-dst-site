/* The words and the switches Fadi put on the page in nolo. The page is complete without this; when he changes a word, it comes in here. Words go in as text, never as code */
(function(){
if(parent!==window)return;var D=document,U='https://firestore.googleapis.com/v1/projects/i-dock-60b8b/databases/(default)/documents/pub/live',O={},ON={};
var esc=function(t){var e=D.createElement('i');e.textContent=String(t).replace(/'/g,'’');return e.innerHTML.replace(/\|/g,' <br>').replace(/i-DST(?!\w)/g,'<span class="nb">i-DST</span>').replace(/\*([^*]+)\*/g,'<em>$1</em>')};
function ap(d){if(!d||typeof d!=='object')return;var w=d.w||{},s=d.s||{};
 D.querySelectorAll('[data-c]').forEach(function(e){var k=e.dataset.c,v=w[k];if(typeof v==='string'){if(O[k]===undefined)O[k]=e.innerHTML;var h=esc(v);if(e.innerHTML!==h)e.innerHTML=h}else if(O[k]!==undefined)e.innerHTML=O[k]});
 Object.keys(s).forEach(function(n){if(s[n]===true){var z=D.querySelector('style[data-off="'+n.replace(/[^a-z0-9]/g,'')+'"]');if(z)z.remove()}});
 D.querySelectorAll('[data-s]').forEach(function(e){if(s[e.dataset.s]===false)e.style.setProperty('display','none','important');else if(ON[e.dataset.s])e.style.removeProperty('display');if(s[e.dataset.s]===false)ON[e.dataset.s]=1});
 if(window.IDSTW)Object.keys(window.IDSTW).forEach(function(k){if(typeof w[k]==='string')window.IDSTW[k]=w[k].replace(/\|/g,' ').replace(/\*/g,'')})}
var K='idst-live',c=null;try{c=sessionStorage.getItem(K);if(c)ap(JSON.parse(c))}catch(e){}
fetch(U,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){var s=j&&j.fields&&j.fields.site&&j.fields.site.stringValue||'';if(s===(c||''))return;try{sessionStorage.setItem(K,s)}catch(e){}ap(s?JSON.parse(s):{})}).catch(function(){});
})();
