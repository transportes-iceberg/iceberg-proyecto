/* Academia Iceberg · barra de navegación común.
   Uso: <script src="(ruta)/assets/nav.js" data-sec="inicio|escuela|padrino|continua" data-modo="completo|compacto" defer></script>
   Se inserta en el <header> de la página (o en el elemento con data-nav-host).
   Para agregar una sección nueva, súmala a SECCIONES. */
(function(){
  var me=document.currentScript;
  var base=new URL('..',me.src).href;              // raíz del sitio
  var sec=me.getAttribute('data-sec')||'';
  var modo=me.getAttribute('data-modo')||'completo';
  var SECCIONES=[
    {id:'inicio',  t:'Inicio',             url:''},
    {id:'escuela', t:'Escuela de Pilotos', url:'modulo1/'},
    {id:'padrino', t:'Plan Padrino',       url:'plan-padrino/'},
    {id:'continua',t:'Formación continua', url:'formacion-continua/'},
    {id:'panel',   t:'🔒 Administración',  url:'panel/'}
  ];

  var css=document.createElement('style');
  css.textContent=
  '.anav{display:flex;align-items:center;gap:4px;margin-left:auto}'+
  '.anav a{color:#DCE8F7;text-decoration:none;font-size:14px;font-weight:600;padding:8px 12px;border-radius:10px;white-space:nowrap}'+
  '.anav a:hover{background:rgba(255,255,255,.1);color:#fff}'+
  '.anav a.on{background:rgba(0,156,206,.25);color:#fff;box-shadow:inset 0 -2px 0 #009CCE}'+
  '.anav a small{font-size:10.5px;font-weight:700;color:#F5B700;margin-left:5px}'+
  '.anav-btn{display:none;align-items:center;gap:6px;margin-left:auto;background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:10px;padding:8px 11px;font:inherit;font-size:14px;cursor:pointer;flex:none}'+
  '.anav-btn i{display:block;width:16px;height:2px;background:#fff;box-shadow:0 -5px 0 #fff,0 5px 0 #fff;margin:0 2px}'+
  '.anav-panel{position:fixed;left:0;right:0;z-index:60;background:#1A1440;padding:6px 10px 12px;box-shadow:0 14px 30px rgba(10,8,30,.35);display:none}'+
  '.anav-panel.on{display:block;animation:anavIn .18s ease}'+
  '@keyframes anavIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}'+
  '.anav-panel a{display:flex;justify-content:space-between;align-items:center;color:#fff;text-decoration:none;font-size:16px;font-weight:600;padding:14px 12px;border-radius:12px}'+
  '.anav-panel a.on{background:rgba(0,156,206,.25)}'+
  '.anav-panel a small{font-size:11.5px;font-weight:700;color:#1A1440;background:#F5B700;border-radius:99px;padding:3px 9px}'+
  '.anav-velo{position:fixed;inset:0;z-index:59;background:rgba(10,8,30,.35);display:none}.anav-velo.on{display:block}'+
  '@media (max-width:900px){.anav{display:none}.anav-btn{display:inline-flex}}'+
  '.anav-compacto .anav{display:none}.anav-compacto .anav-btn{display:inline-flex}';
  document.head.appendChild(css);

  /* ===== Programas apagados desde Administración (interruptor general) ===== */
  var PROG={escuela:'ep',padrino:'pp',continua:'fc'},RUTA={'modulo1/':'escuela','plan-padrino/':'padrino','formacion-continua/':'continua'};
  var END='https://script.google.com/macros/s/AKfycbwPjkZCHXCnwcC-TW1FEc7PnGVB4pHTimDQTimUlchcCJu5K159cN_9FckU8JZwb-EA/exec';
  function cfgApp(){try{return JSON.parse(localStorage.getItem('acad_config')||'null')}catch(e){return null}}
  function esInstructor(){try{return !!localStorage.getItem('acad_inst')}catch(e){return false}}
  function apagado(id,c){c=c||cfgApp();var x=PROG[id]&&c&&c.prog&&c.prog[PROG[id]];return !!x&&x.activo===false}
  function visible(id){return !apagado(id)||esInstructor()}
  // las páginas de los módulos 2 y 3 son de Escuela de Pilotos
  var secReal=sec||'';if(!secReal&&/\/modulo[123]\//.test(location.pathname))secReal='escuela';
  // la página de evaluación es compartida: el programa sale de ?m= (pp = Plan Padrino, fc_… = Formación continua)
  if(/\/modulo1\/evaluacion\//.test(location.pathname)){var mq=(new URLSearchParams(location.search).get('m')||'').toLowerCase();
    secReal=mq==='pp'?'padrino':mq.indexOf('fc_')===0?'continua':'escuela'}

  function links(cls){
    return SECCIONES.filter(function(s){return visible(s.id)}).map(function(s){
      return '<a href="'+base+s.url+'"'+(s.id===sec?' class="on" aria-current="page"':'')+'>'+s.t+
             (s.pronto?'<small>'+(cls==='p'?'Próximamente':'Pronto')+'</small>':'')+'</a>';
    }).join('');
  }

  function montar(){
    var host=document.querySelector('[data-nav-host]')||document.querySelector('header');
    if(!host)return;
    if(modo==='compacto')host.classList.add('anav-compacto');
    var nav=document.createElement('nav');nav.className='anav';nav.setAttribute('aria-label','Academia Iceberg');
    nav.innerHTML=links('d');
    var btn=document.createElement('button');btn.type='button';btn.className='anav-btn';
    btn.setAttribute('aria-label','Menú de la Academia');btn.setAttribute('aria-expanded','false');
    btn.innerHTML='<i></i>'+(modo==='compacto'?'':'Menú');
    var otro=host.querySelector('#openMenu');           // botón "Índice" de las diapositivas
    if(otro){host.insertBefore(btn,otro)}else{host.appendChild(nav);host.appendChild(btn)}
    var panel=document.createElement('div');panel.className='anav-panel';panel.innerHTML=links('p');
    var velo=document.createElement('div');velo.className='anav-velo';
    document.body.appendChild(velo);document.body.appendChild(panel);
    function cerrar(){panel.classList.remove('on');velo.classList.remove('on');btn.setAttribute('aria-expanded','false')}
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      if(panel.classList.contains('on'))return cerrar();
      panel.style.top=Math.round(host.getBoundingClientRect().bottom)+'px';
      panel.classList.add('on');velo.classList.add('on');btn.setAttribute('aria-expanded','true');
    });
    velo.addEventListener('click',cerrar);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar()});
  }
  function aplicarProgramas(){
    var c=cfgApp(),ins=esInstructor();
    [].forEach.call(document.querySelectorAll('.anav,.anav-panel'),function(n){n.innerHTML=links(n.className.indexOf('panel')>=0?'p':'d')});
    // tarjetas del inicio
    var vis=0,cards=document.querySelectorAll('main.cards > a.c');
    [].forEach.call(cards,function(a){var id=RUTA[a.getAttribute('href')];if(!id)return;var off=apagado(id,c);
      var oc=off&&!ins;a.style.display=oc?'none':'';a.classList.toggle('c-off',off&&ins);if(!oc)vis++});
    var vac=document.getElementById('sinProgramas');
    if(cards.length&&!vis){if(!vac){vac=document.createElement('p');vac.id='sinProgramas';vac.style.cssText='grid-column:1/-1;text-align:center;color:#5A6275;font-weight:600;padding:30px 10px';
      vac.textContent='Por ahora no hay programas disponibles. Vuelve pronto.';document.querySelector('main.cards').appendChild(vac)}}else if(vac)vac.remove();
    // página de un programa apagado
    var bloq=document.getElementById('progApagado'),off=PROG[secReal]&&apagado(secReal,c);
    if(off&&!ins){if(!bloq){bloq=document.createElement('div');bloq.id='progApagado';
      bloq.innerHTML='<div><div style="font-size:46px">🔒</div><h2>Por ahora este programa no está disponible</h2><p>Cuando se vuelva a abrir lo encontrarás aquí mismo. Tu avance no se pierde.</p><a href="'+base+'">Ir al inicio</a></div>';
      document.body.appendChild(bloq);document.documentElement.style.overflow='hidden'}}
    else if(bloq){bloq.remove();document.documentElement.style.overflow=''}
    var av=document.getElementById('progAviso');
    if(off&&ins){if(!av){av=document.createElement('div');av.id='progAviso';av.textContent='👁 Programa apagado para los conductores · lo ves por ser instructor';document.body.appendChild(av)}}else if(av)av.remove();
  }
  var css3=document.createElement('style');css3.textContent=
    '#progApagado{position:fixed;inset:0;z-index:7000;background:#F3F6FB;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}'+
    '#progApagado h2{color:#1A1440;font-size:22px;margin:10px 0 6px}#progApagado p{color:#5A6275;margin:0 0 18px;max-width:340px}'+
    '#progApagado a{display:inline-block;background:#009CCE;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:12px}'+
    '#progAviso{position:fixed;top:0;left:0;right:0;z-index:7000;background:#B42318;color:#fff;font:700 12.5px system-ui,sans-serif;text-align:center;padding:5px 8px}'+
    'main.cards > a.c.c-off{opacity:.55;outline:2px dashed #B42318;outline-offset:-2px}';
  document.head.appendChild(css3);
  function refrescarProgramas(){
    var c=cfgApp();if(c&&c.t&&Date.now()-c.t<120000)return;if(navigator.onLine===false)return;
    fetch(END,{method:'POST',body:JSON.stringify({accion:'config'})}).then(function(r){return r.json()}).then(function(j){
      if(j&&j.fc){try{localStorage.setItem('acad_config',JSON.stringify(j))}catch(e){}aplicarProgramas()}}).catch(function(){});
  }
  function arrancar(){montar();aplicarProgramas();refrescarProgramas()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrancar);else arrancar();
  document.addEventListener('visibilitychange',function(){if(!document.hidden)refrescarProgramas()});

  /* ===== App instalable y sin señal (PWA) ===== */
  if(window.__acadApp)return; window.__acadApp=true;
  var esIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var instalada=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  var css2=document.createElement('style');
  css2.textContent=
  '.aapp-bar{position:fixed;left:12px;right:12px;margin:0 auto;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9000;display:none;align-items:center;gap:10px;max-width:520px;box-sizing:border-box;opacity:1;'+
   'background:#1A1440;color:#fff;border-radius:14px;padding:11px 14px;font:600 14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 10px 30px rgba(10,8,30,.35)}'+
  '.aapp-bar.on{display:flex;animation:aappIn .2s ease}@keyframes aappIn{from{opacity:0}to{opacity:1}}'+
  '.aapp-bar>span{flex:1}.aapp-bar b{color:#5FD3F5}.aapp-bar button{flex:none;background:#009CCE;color:#fff;border:0;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer}'+
  '.aapp-bar .x{background:transparent;color:#A9B4D6;padding:6px}'+
  '.aapp-chip{display:none;align-items:center;gap:5px;flex:none;border:0;border-radius:99px;padding:6px 10px;font:700 12.5px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;margin-left:auto;white-space:nowrap}'+
  '.aapp-chip.on{display:inline-flex}.aapp-chip.sin{background:#F5B700;color:#1A1440}.aapp-chip.pend{background:#fff;color:#1A1440;box-shadow:inset 0 0 0 2px #F5B700}'+
  '.aapp-chip.on~.anav,.aapp-chip.on~.anav-btn{margin-left:8px}'+
  '.anav-compacto~* .aapp-bar,.aapp-alto{bottom:calc(92px + env(safe-area-inset-bottom))!important}'+
  '.aapp-ver{text-align:center;color:#8A93B2;font:500 12px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:18px 12px calc(70px + env(safe-area-inset-bottom))}'+
  '.aapp-ver button{background:none;border:0;color:#009CCE;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;padding:4px}';
  document.head.appendChild(css2);
  var reg=null, version='', listo=false, bar, chip, ver;
  function mostrarBar(html,boton,accion,cerrable){
    bar.innerHTML='<span>'+html+'</span>'+(boton?'<button type="button" class="aapp-ok">'+boton+'</button>':'')+(cerrable?'<button type="button" class="x" aria-label="Cerrar">✕</button>':'');
    bar.classList.add('on');
    var b=bar.querySelector('.aapp-ok');if(b)b.onclick=accion;
    var x=bar.querySelector('.x');if(x)x.onclick=function(){bar.classList.remove('on')};
  }
  function pendientes(){try{var c=JSON.parse(localStorage.getItem('cola_envios')||'[]');return Array.isArray(c)?c.length:0}catch(e){return 0}}
  function pintarEstado(){
    var sin=navigator.onLine===false, n=pendientes();
    chip.className='aapp-chip'+(sin?' on sin':n>0?' on pend':'');
    chip.textContent=sin?('📵 Sin señal'+(n?' · ⏳ '+n:'')):('⏳ '+n+' por enviar');
  }
  function pintarVersion(){
    if(!ver)return;
    ver.innerHTML='Academia Iceberg · versión '+(version||'web')+(listo?' · lista sin señal ✓':'')+
      (instalada?'':' · <button type="button" id="aappInst">Instalar app</button>');
    var b=document.getElementById('aappInst');if(b)b.onclick=instalar;
  }
  var promptInst=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();promptInst=e;
    if(sec==='inicio'&&!instalada&&!localStorage.getItem('acad_inst_no'))mostrarBar('Instala <b>Academia Iceberg</b> para usarla sin señal.','Instalar',instalar,true)});
  function instalar(){
    if(promptInst){promptInst.prompt();promptInst.userChoice.then(function(){promptInst=null;bar.classList.remove('on')});return}
    if(esIOS)mostrarBar('En Safari toca <b>Compartir</b> <span style="font-size:17px">⎙</span> y luego <b>Agregar a inicio</b>.',null,null,true);
    else mostrarBar('Abre el menú del navegador <b>⋮</b> y elige <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.',null,null,true);
  }
  function aplicarActualizacion(){
    if(reg&&reg.waiting){reg.waiting.postMessage('ACTUALIZAR')}else location.reload();
  }
  function avisoActualizacion(){mostrarBar('Hay una actualización de la Academia.','Toca para actualizar',aplicarActualizacion,false)}
  // Para el panel del instructor
  window.AcademiaApp={
    version:function(){return version},
    buscar:function(){
      if(!reg)return Promise.resolve('Este navegador no permite modo sin señal.');
      if(navigator.onLine===false)return Promise.resolve('Sin señal: busca la actualización cuando haya conexión.');
      return reg.update().then(function(){
        return new Promise(function(ok){setTimeout(function(){
          if(reg.waiting){avisoActualizacion();ok('Hay una versión nueva: toca el aviso de abajo para actualizar.')}
          else if(reg.installing)ok('Descargando la versión nueva…');
          else ok('La app está al día (versión '+version+').')},1500)});
      },function(){return 'No se pudo revisar. Intenta de nuevo con señal.'});
    }
  };
  function montarApp(){
    bar=document.createElement('div');bar.className='aapp-bar';bar.setAttribute('role','status');
    if(modo==='compacto')bar.classList.add('aapp-alto');
    chip=document.createElement('button');chip.type='button';chip.className='aapp-chip';
    var host=document.querySelector('[data-nav-host]')||document.querySelector('header');
    var antes=host&&(host.querySelector('.anav')||host.querySelector('.anav-btn'));
    if(host){if(antes)host.insertBefore(chip,antes);else host.appendChild(chip)}else{chip.style.cssText='position:fixed;top:10px;right:10px;z-index:80';document.body.appendChild(chip)}
    chip.onclick=function(){
      var n=pendientes(),sin=navigator.onLine===false,t;
      if(sin)t='<b>Sin señal:</b> puedes seguir con el material y las evaluaciones. '+(n?n+' por enviar; ':'')+'se envían solas cuando vuelva la conexión.';
      else{t='⏳ <b>'+n+'</b> por enviar. Enviando…';try{window.Escuela&&Escuela.enviarPendientes().then(function(r){document.dispatchEvent(new Event('cola'));
        mostrarBar(r?'Aún quedan '+r+' por enviar. Se reintentará solo.':'Todo enviado ✓',null,null,true)})}catch(e){}}
      mostrarBar(t,null,null,true);
    };
    document.body.appendChild(bar);
    if(modo!=='compacto'){ver=document.createElement('div');ver.className='aapp-ver';document.body.appendChild(ver)}
    // botón "Buscar actualización" en el panel del instructor
    var dr=document.getElementById('devReset');
    if(dr&&!document.getElementById('devUpd')){
      var b=document.createElement('button');b.className='btn';b.id='devUpd';b.type='button';
      b.style.cssText='background:#1A1440;margin:8px 0 0';b.textContent='⟳ Buscar actualización';
      dr.parentNode.insertBefore(b,dr.nextSibling);
      b.onclick=function(){var m=document.getElementById('devMsg');if(m)m.textContent='Buscando…';
        window.AcademiaApp.buscar().then(function(t){if(m)m.textContent=t})};
    }
    window.addEventListener('online',pintarEstado);window.addEventListener('offline',pintarEstado);
    document.addEventListener('cola',pintarEstado);window.addEventListener('storage',pintarEstado);
    var vuelta=0;
    setInterval(function(){pintarEstado();
      // reintento automático (por si hay wifi sin internet o el aviso de conexión no llega)
      if(++vuelta%8===0&&pendientes()&&navigator.onLine!==false&&window.Escuela)
        Escuela.enviarPendientes().then(function(){document.dispatchEvent(new Event('cola'))});
    },4000);
    pintarEstado();pintarVersion();
    if(!('serviceWorker' in navigator))return;
    var recargando=false;
    navigator.serviceWorker.addEventListener('controllerchange',function(){
      if(recargando||!hadCtrl)return;recargando=true;location.reload()});
    var hadCtrl=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('message',function(e){
      var d=e.data||{};
      if(d.tipo==='progreso'&&!localStorage.getItem('acad_listo_'+d.version)){
        var pct=Math.round(d.hechos*100/d.total);
        if(d.hechos<d.total){ if(!reg||!reg.active||!hadCtrl)mostrarBar('Preparando la app para usar sin señal… <b>'+pct+' %</b>',null,null,false) }
        else{
          if(d.fallos){mostrarBar('Faltaron '+d.fallos+' archivos por descargar. Se completarán con señal.',null,null,true)}
          else{try{localStorage.setItem('acad_listo_'+d.version,'1')}catch(x){}listo=true;version=d.version;pintarVersion();
            if(!hadCtrl)mostrarBar('Lista para usar sin señal ✓',null,null,true);setTimeout(function(){if(bar.textContent.indexOf('Lista')===0)bar.classList.remove('on')},5000)}
        }
      }
      if(d.tipo==='version'||d.tipo==='activa'){version=d.version;listo=!!localStorage.getItem('acad_listo_'+d.version);pintarVersion()}
    });
    navigator.serviceWorker.register(base+'sw.js',{scope:base}).then(function(r){
      reg=r;
      if(r.active)r.active.postMessage('VERSION');
      if(r.waiting&&hadCtrl)avisoActualizacion();
      r.addEventListener('updatefound',function(){
        var w=r.installing;if(!w)return;
        w.addEventListener('statechange',function(){if(w.state==='installed'&&hadCtrl)avisoActualizacion()});
      });
      // revisa actualizaciones al volver a la app
      document.addEventListener('visibilitychange',function(){if(!document.hidden&&navigator.onLine!==false)r.update().catch(function(){})});
    }).catch(function(){});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montarApp);else montarApp();
})();
