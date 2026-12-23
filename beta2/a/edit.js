/* Changing words and switches with the page in front of you. Only our own console can talk to this page: it has to prove its address first. Nothing here saves or sends anything */
(function(){
if(parent===window)return;var OK=['a55b3e7097c3f53b39686ee13f76b219501a3b986bf954ce208763436ff2216f'],P='',D=document,B='/beta2/',W={},S={},O={},mode='edit';
var fmt=function(t){var e=D.createElement('i');e.textContent=String(t).replace(/'/g,'’');return e.innerHTML.replace(/\|/g,' <br>').replace(/i-DST(?!\w)/g,'<span class="nb">i-DST</span>').replace(/\*([^*]+)\*/g,'<em>$1</em>')};
var hex=function(s){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return [].map.call(new Uint8Array(b),function(x){return x.toString(16).padStart(2,'0')}).join('')})};
var tell=function(m){m.hv='site';if(P)parent.postMessage(m,P)};
var st=D.createElement('style');st.textContent='html.ed [data-c]{cursor:text!important}html.ed [data-c]:hover{outline:2px dashed #E9925A;outline-offset:3px;border-radius:4px}[data-c].edn{outline:3px solid #E9925A!important;outline-offset:4px;border-radius:4px}[data-s].off2{display:none!important}';D.head.appendChild(st);
function put(k){D.querySelectorAll('[data-c="'+k+'"]').forEach(function(e){if(O[k]===undefined)O[k]=e.innerHTML;e.innerHTML=W[k]===undefined?O[k]:fmt(W[k])})}
function sw(n){if(S[n]===true){var z=D.querySelector('style[data-off="'+n+'"]');if(z)z.remove()}D.querySelectorAll('[data-s="'+n+'"]').forEach(function(e){e.classList.toggle('off2',S[n]===false)})}
function keep(){try{sessionStorage.setItem('idst-edit',JSON.stringify({w:W}))}catch(e){}}
function act(m){
 if(m.open){try{sessionStorage.setItem('idst_ok','1')}catch(e){}D.documentElement.classList.remove('lk');var g=D.getElementById('gate');if(g)g.remove()}
 if(m.all){var A=Object.assign({},W,m.all.w),Z=Object.assign({},S,m.all.s);W=m.all.w||{};S=m.all.s||{};keep();Object.keys(A).forEach(put);Object.keys(Z).forEach(sw)}
 if(m.k){if(m.t===null)delete W[m.k];else W[m.k]=m.t;keep();put(m.k)}
 if(m.s){S[m.s]=m.on;sw(m.s)}
 if(m.mode){mode=m.mode;D.documentElement.classList.toggle('ed',mode==='edit')}
 if(m.go!==undefined)location.href=B+m.go+'?edit=1';
 if(m.show){D.querySelectorAll('.edn').forEach(function(x){x.classList.remove('edn')});var L=[].filter.call(D.querySelectorAll('[data-c="'+m.show+'"]'),function(x){return x.offsetParent}),e=L[0];if(e){e.classList.add('edn');e.scrollIntoView({block:'center',behavior:'instant'})}}
 if(m.at){var q=D.querySelector('[data-s="'+m.at+'"]:not(.off2)');if(q)q.scrollIntoView({block:'start',behavior:'instant'})}}
addEventListener('message',function(e){var m=e.data;if(!m||m.hv!=='site')return;if(P)return e.origin===P&&act(m);hex(e.origin).then(function(h){if(OK.indexOf(h)<0)return;P=e.origin;D.documentElement.classList.toggle('ed',mode==='edit');act(m);tell({page:D.body.dataset.p})})});
D.addEventListener('click',function(e){if(!P)return;var c=e.target.closest('[data-c]'),a=e.target.closest('a[href^="'+B+'"]');if(mode==='edit'){if(c){e.preventDefault();e.stopPropagation();tell({pick:c.dataset.c})}else if(a)e.preventDefault()}else if(a){e.preventDefault();location.href=a.getAttribute('href').split('?')[0].split('#')[0]+'?edit=1'}},true);
parent.postMessage({hv:'site',here:1},'*');
})();
