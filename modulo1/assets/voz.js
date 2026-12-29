/* Escuela de Pilotos · voz del instructor por página.
   Uso: <section class="slide" data-voz="../audio/archivo.mp3"> y cargar este archivo ANTES de app.js.
   La página se habilita solo cuando el audio termina. Si el audio no carga, no bloquea a nadie. */
(function(){
  var KEY=document.body.getAttribute('data-key')+'_voz';
  var oidos={};try{oidos=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
  var au=new Audio();au.preload='auto';                 // un solo reproductor: el primer toque lo habilita en iPhone
  var src='',falla={},maxT=0,desde=0,extra=0,quiere=false,reloj=null,aviso=function(){};
  var intentos=0,reint=null,ultimo=0;   // si la señal se corta, se reconecta y sigue desde donde iba

  var css=document.createElement('style');
  css.textContent=
  '.voz{position:fixed;left:0;right:0;z-index:19;display:none;align-items:center;gap:10px;background:#fff;color:#1A1440;padding:8px 14px;box-shadow:0 -4px 16px rgba(26,20,64,.12)}'+
  '.voz.on{display:flex}'+
  '.voz button{flex:none;border:0;border-radius:99px;background:#009CCE;color:#fff;font:inherit;font-weight:700;font-size:15px;min-width:44px;height:44px;padding:0 14px;cursor:pointer}'+
  '.voz .rep{background:#E8F3FC;color:#24106E}'+
  '.voz .med{flex:1;min-width:0;font-size:13px;line-height:1.25}'+
  '.voz .pista{height:6px;border-radius:9px;background:#DCE8F7;margin-top:6px;overflow:hidden}.voz .pista i{display:block;height:100%;width:0;background:#2BB673}'+
  '.voz.toca button.play{animation:vozP 1.2s infinite}@keyframes vozP{50%{box-shadow:0 0 0 9px rgba(0,156,206,.25)}}'+
  '@media (prefers-reduced-motion:reduce){.voz.toca button.play{animation:none;box-shadow:0 0 0 4px rgba(0,156,206,.35)}}';
  document.head.appendChild(css);
  var bar=document.createElement('div');bar.className='voz';bar.setAttribute('role','group');bar.setAttribute('aria-label','Voz del instructor');
  bar.innerHTML='<button type="button" class="play"></button><div class="med"><span></span><div class="pista"><i></i></div></div><button type="button" class="rep" aria-label="Escuchar desde el inicio">↺</button>';
  document.body.appendChild(bar);
  var bP=bar.querySelector('.play'),bR=bar.querySelector('.rep'),txt=bar.querySelector('span'),pista=bar.querySelector('i');

  var EXTRA=3;   // segundos adicionales, contados desde que termina el audio (no depende de bajar la página)
  var hoja=null;
  function mmss(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function pintar(){
    if(!src||falla[src]){
      bar.classList.toggle('on',!!src);bP.style.display=bR.style.display='none';bar.classList.remove('toca');pista.style.width='0';
      if(src)txt.textContent='El audio no cargó. Lee la página con calma y continúa.';
      return ubicar();
    }
    bP.style.display=bR.style.display='';bar.classList.add('on');
    var listo=!!oidos[src],suena=!au.paused&&!au.ended,ini=au.currentTime<.2;
    bP.textContent=suena?'⏸':(ini&&!listo?'▶ Comenzar':'▶');
    bP.setAttribute('aria-label',suena?'Pausar':'Escuchar');
    bar.classList.toggle('toca',!suena&&!listo);
    txt.textContent=reint?'Reconectando el audio…':suena?'Escuchando a tu instructor · '+mmss(au.currentTime)+' / '+mmss(au.duration):
      listo?'✓ Audio escuchado':(ini?'Toca Comenzar para escuchar esta página':'En pausa · toca ▶ para seguir');
    pista.style.width=(listo&&!suena?100:au.duration?au.currentTime/au.duration*100:0)+'%';
    ubicar();
  }
  function cumplio(){return Date.now()>=desde+extra*1000}
  function ubicar(){
    var f=document.querySelector('footer'),m=document.getElementById('main');if(!f||!m)return;
    var h=bar.classList.contains('on')?bar.offsetHeight:0;
    bar.style.bottom=(window.innerHeight-f.getBoundingClientRect().top)+'px';
    m.style.marginBottom=h?h+'px':'';
  }
  function fallo(){
    if(!src||reint)return;clearTimeout(reloj);
    if(intentos<4){                                        // reintenta a los 0,5 · 1,5 · 3 · 5 segundos
      // dirección nueva en cada intento: el navegador no reutiliza la copia dañada
      var s=src,t=Math.max(0,au.currentTime-.5),sigue=quiere;
      reint=setTimeout(function(){reint=null;if(s!==src)return;
        au.addEventListener('loadedmetadata',function f(){au.removeEventListener('loadedmetadata',f);if(s===src&&t>.2)au.currentTime=t});
        ultimo=t;au.src=s+'?r='+Date.now();if(sigue)tocar();else au.load();pintar()},[500,1500,3000,5000][intentos++]);
      return pintar();
    }
    quiere=false;if(oidos[src])return pintar();
    falla[src]=1;au.pause();pintar();aviso()}
  function vigilar(){                                     // sin avance en 15 s = mala señal: no se bloquea al conductor
    clearTimeout(reloj);if(!quiere)return;var t=au.currentTime,s=src;
    reloj=setTimeout(function(){if(quiere&&s===src){if(au.currentTime===t)fallo();else vigilar()}},15000);
  }
  function tocar(){
    quiere=true;vigilar();var s=src,p=au.play();
    if(p&&p.catch)p.catch(function(e){if(s!==src||reint)return;
      if(e&&e.name==='NotSupportedError')return fallo();
      if(e&&e.name==='AbortError')return pintar();
      quiere=false;clearTimeout(reloj);pintar()});     // sin toque previo: espera el botón
  }
  bP.onclick=function(){if(au.paused||au.ended)tocar();else{quiere=false;clearTimeout(reloj);au.pause()}};
  bR.onclick=function(){au.currentTime=0;tocar()};
  au.addEventListener('timeupdate',function(){if(!au.seeking&&au.currentTime>maxT)maxT=au.currentTime;if(intentos&&au.currentTime>ultimo+5)intentos=0;pintar()});
  au.addEventListener('seeking',function(){if(src&&!oidos[src]&&au.currentTime>maxT+1.5)au.currentTime=maxT}); // no se adelanta
  ['play','pause','loadedmetadata'].forEach(function(n){au.addEventListener(n,pintar)});
  au.addEventListener('error',function(){if(au.getAttribute('src'))fallo()});
  au.addEventListener('ended',function(){quiere=false;clearTimeout(reloj);
    if(src&&!oidos[src]){desde=Date.now();extra=EXTRA}
    if(src){oidos[src]=1;try{localStorage.setItem(KEY,JSON.stringify(oidos))}catch(e){}}pintar();aviso()});
  // la voz y los videos no suenan a la vez: al dar play a un video la voz espera, y sigue cuando el video termina
  var porVideo=false;
  document.addEventListener('play',function(e){if(e.target.tagName==='VIDEO'&&!au.paused){porVideo=true;quiere=false;clearTimeout(reloj);au.pause()}},true);
  document.addEventListener('ended',function(e){if(e.target.tagName==='VIDEO'&&porVideo){porVideo=false;tocar()}},true);
  window.addEventListener('resize',ubicar);
  if(window.ResizeObserver&&document.querySelector('footer'))new ResizeObserver(ubicar).observe(document.querySelector('footer'));

  window.VozNucleo={
    alCambiar:function(f){aviso=f},
    pausar:function(){quiere=false;clearTimeout(reloj);au.pause()},
    entrar:function(slide,vista){                          // app.js avisa al mostrar cada página
      porVideo=false;quiere=false;clearTimeout(reloj);clearTimeout(reint);reint=null;intentos=0;ultimo=0;au.pause();maxT=0;src=slide.getAttribute('data-voz')||'';
      hoja={el:slide,vista:!!vista};desde=0;extra=0;
      if(!src){au.removeAttribute('src');return pintar()}
      if(falla[src])delete falla[src];                    // al volver a entrar se reintenta
      au.src=src;pintar();
      if((!vista&&!oidos[src])||slide.getAttribute('data-end'))tocar();   // el cierre suena siempre al llegar
    },
    listo:function(slide){var s=slide.getAttribute('data-voz');
      if(!s||falla[s])return true;
      if(!oidos[s]||!cumplio())return false;
      if(hoja&&!hoja.vista){hoja.vista=true;pintar()}
      return true},
    texto:function(slide){return oidos[slide.getAttribute('data-voz')]?'Sigues en '+Math.max(1,Math.ceil((desde+extra*1000-Date.now())/1000))+'…':'🔊 Escucha hasta el final'}
  };
})();
