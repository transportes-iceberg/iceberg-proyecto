/* Simulador de la caja manual (8 cambios con bajo) frente a la automatizada (1 a 16).
   Cada cambio entra primero en doble (bajo adelante) y después en sencilla (bajo atrás). */
(function(){
var c=document.getElementById('caja16');if(!c)return;
var X={1:34,2:34,3:134,4:134},Y={1:44,2:176,3:44,4:176},M=110,i=0,ocup=false,auto=false,paro=0;
function P(n){return ((n-1)>>1)+1}            // cambio 1 a 8
function doble(n){return n%2===1}
function pos(n){return (P(n)-1)%4+1}
function altas(n){return P(n)>4}
function nom(n){return P(n)+(doble(n)?' doble':' sencilla')}
c.innerHTML='<div class="c16-t"><div><small>Manual</small><b id="c16m"></b></div><div class="amt"><small>Automatizada</small><b id="c16a"></b></div></div>'+
'<svg viewBox="0 0 440 236" role="img" aria-label="Palanca, mono, bajo y embrague"><g stroke="#A9D4F7" stroke-width="16" stroke-linecap="round" fill="none"><path d="M34 44V176M134 44V176M34 110H134"/></g><g id="c16n"></g>'+
'<circle id="c16l" r="25" fill="#24106E" stroke="#fff" stroke-width="4"/><text id="c16lt" text-anchor="middle" font-size="24" font-weight="800" fill="#fff"></text>'+
'<text x="84" y="226" text-anchor="middle" class="r">PALANCA</text>'+
'<path d="M264 218V120H346V218Z" fill="#5b5757"/><path d="M234 80q4-46 60-46h28q46 6 46 58v20q0 14-14 14H266q-34-6-32-46Z" fill="#2f2c2c"/>'+
'<g id="c16r"><rect x="212" y="84" width="30" height="42" rx="8" fill="#F07800"/></g>'+
'<text x="196" y="18" text-anchor="middle" class="r" style="fill:#C85F00">MONO</text><text x="196" y="42" text-anchor="middle" class="s" id="c16ra">▲ altas</text><text x="198" y="172" text-anchor="middle" class="s" id="c16rb">▼ bajas</text>'+
'<rect x="268" y="136" width="74" height="26" rx="13" fill="#3b3838"/><g id="c16b"><rect x="270" y="132" width="34" height="34" rx="9" fill="#C9CFD3" stroke="#fff" stroke-width="2"/></g>'+
'<text x="305" y="188" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">BAJO</text><text x="305" y="208" text-anchor="middle" font-size="15" font-weight="700" fill="#FFE08A" id="c16bt"></text>'+
'<text x="318" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#5B6B85">◀ adelante · atrás ▶</text>'+
'<g id="c16e"><rect x="382" y="66" width="42" height="62" rx="8" fill="#5B6B85"/><path d="M390 82H416M390 97H416M390 112H416" stroke="#fff" stroke-width="4" opacity=".7"/></g><path d="M366 178H438" stroke="#C9D6E6" stroke-width="6" stroke-linecap="round"/><text x="397" y="204" text-anchor="middle" class="r" style="font-size:14px">EMBRAGUE</text></svg>'+
'<div class="c16-p" id="c16p" aria-live="polite"></div>'+
'<div class="c16-b"><button type="button" id="c16d">▼ Bajar</button><button type="button" id="c16u">▲ Subir</button></div><button type="button" class="c16-v" id="c16v">▶ Ver recorrido completo</button>'+
'<div class="c16-g" id="c16g"></div>';
function $(k){return document.getElementById('c16'+k)}
var g='';for(var n=1;n<=16;n++)g+='<button type="button" data-n="'+n+'" aria-label="'+nom(n)+', automatizada '+n+'"><span>'+P(n)+(doble(n)?'D':'S')+'</span><b>'+n+'</b></button>';
$('g').innerHTML='<div class="glab">Manual arriba · automatizada abajo · D doble, S sencilla</div>'+g;
var L={x:X[1],y:Y[1]},st={alt:false,bajo:true};
function llev(){$('l').setAttribute('cx',L.x);$('l').setAttribute('cy',L.y);$('lt').setAttribute('x',L.x);$('lt').setAttribute('y',L.y+8)}
function mandos(){
  $('r').style.transform='translateY('+(st.alt?-22:16)+'px)';$('b').style.transform='translateX('+(st.bajo?0:34)+'px)';
  $('bt').textContent=st.bajo?'PUESTO':'SIN BAJO';$('ra').style.opacity=st.alt?1:.35;$('rb').style.opacity=st.alt?.35:1;
  $('n').innerHTML=[1,2,3,4].map(function(k){return '<circle cx="'+X[k]+'" cy="'+Y[k]+'" r="21" fill="#DCE6F2"/><text x="'+X[k]+'" y="'+(Y[k]+8)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#5B6B8C">'+(st.alt?k+4:k)+'</text>'}).join('');
}
function emb(p){$('e').style.transform=p?'translateY(40px)':'';$('e').firstChild.setAttribute('fill',p?'#E53935':'#5B6B85')}
function titulo(){$('m').textContent=nom(i+1);$('a').textContent=i+1;$('lt').textContent=P(i+1);
  [].forEach.call($('g').querySelectorAll('button'),function(b){b.classList.toggle('on',+b.dataset.n===i+1)});
  $('d').disabled=ocup||auto||i===0;$('u').disabled=ocup||auto||i===15;$('v').textContent=auto?'■ Detener':'▶ Ver recorrido completo'}
function mover(p,fin){                                // recorre la H pasando por neutro
  var t0=null,a={x:L.x,y:L.y},tot=0,seg=p.map(function(q){var d=Math.abs(q[0]-a.x)+Math.abs(q[1]-a.y),s={a:a,b:{x:q[0],y:q[1]},d:d};a=s.b;tot+=d;return s}),dur=Math.max(260,tot*3);
  if(!tot)return fin();
  requestAnimationFrame(function f(t){if(t0===null)t0=t;var r=Math.min(1,(t-t0)/dur)*tot;
    for(var k=0;k<seg.length;k++){var s=seg[k];if(r<=s.d||k===seg.length-1){var u=s.d?Math.min(1,r/s.d):1;L.x=s.a.x+(s.b.x-s.a.x)*u;L.y=s.a.y+(s.b.y-s.a.y)*u;break}r-=s.d}
    llev();if(t-t0<dur)requestAnimationFrame(f);else fin()});
}
function ir(d,listo){                                 // d: índice 0 a 15
  if(ocup||d===i||d<0||d>15)return;ocup=true;
  var A=i+1,B=d+1,p=pos(B),dest=[[X[p],Y[p]]],pasos=[['Pise el embrague',function(f){emb(1);f()}]],rango=altas(A)!==altas(B),pal=pos(A)!==p||rango,baj=doble(A)!==doble(B);
  var tb=doble(B)?'Bajo adelante (puesto)':'Bajo atrás (sin bajo)';
  if(rango){pasos.push(['Palanca a neutro',function(f){mover([[L.x,M],[84,M]],f)}]);
    pasos.push([altas(B)?'Mono arriba: altas':'Mono abajo: bajas',function(f){st.alt=altas(B);mandos();f()}]);
    if(baj)pasos.push([tb,function(f){st.bajo=doble(B);mandos();f()}]);
    pasos.push(['Entra el '+P(B),function(f){$('lt').textContent=P(B);mover([[X[p],M]].concat(dest),f)}]);
  }else{
    if(pal)pasos.push(['Palanca al '+P(B),function(f){mover(X[p]===L.x?dest:[[L.x,M],[X[p],M]].concat(dest),function(){$('lt').textContent=P(B);f()})}]);
    if(baj)pasos.push([tb,function(f){st.bajo=doble(B);mandos();f()}]);
  }
  pasos.push(['Suelte el embrague',function(f){emb(0);f()}]);
  $('p').className='c16-p'+(rango?' ojo':'');
  $('p').innerHTML='<b>De '+nom(A)+' a '+nom(B)+(rango?' · el paso clave':pal?'':' · la palanca no se mueve')+'</b><ol>'+pasos.map(function(x){return '<li>'+x[0]+'</li>'}).join('')+'</ol>';
  var li=$('p').querySelectorAll('li'),k=0,pausa=rango?850:480;titulo();
  (function sig(){
    if(k===pasos.length){ocup=false;i=d;titulo();if(listo)listo();return}
    [].forEach.call(li,function(x,j){x.className=j<k?'ya':j===k?'va':''});
    pasos[k][1](function(){setTimeout(function(){li[k].className='ya';k++;sig()},pausa)});
  })();
}
function parar(){auto=false;paro++;titulo()}
$('u').onclick=function(){ir(i+1)};$('d').onclick=function(){ir(i-1)};
$('g').onclick=function(e){var b=e.target.closest('button');if(b&&!auto)ir(+b.dataset.n-1)};
$('v').onclick=function(){
  if(auto)return parar();if(ocup)return;
  auto=true;var id=++paro;
  function s(){if(id!==paro)return;if(i===15||!c.offsetParent)return parar();ir(i+1,function(){if(id===paro)setTimeout(s,500)})}
  if(i===15){i=0;st={alt:false,bajo:true};L={x:X[1],y:Y[1]};llev();mandos()}
  titulo();s();
};
llev();mandos();titulo();$('p').innerHTML='<b>Está en 1 doble. Toque Subir y mire qué se mueve.</b>';
})();
