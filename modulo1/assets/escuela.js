/* Escuela de Pilotos · operador, cola de envíos y conexión con el consolidado (Google Sheets).
   Para migrar a otro servicio (p. ej. Power Automate) solo cambia ENDPOINT:
   recibe por POST el mismo JSON y debe responder {"ok":true}. */
(function(){
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwPjkZCHXCnwcC-TW1FEc7PnGVB4pHTimDQTimUlchcCJu5K159cN_9FckU8JZwb-EA/exec'; // ← URL de la aplicación web de Apps Script (termina en /exec)

  function load(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
  function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}

  function post(obj){
    if(!ENDPOINT)return Promise.reject(new Error('sin servidor configurado'));
    // text/plain evita la verificación previa (CORS) que Apps Script no responde
    return fetch(ENDPOINT,{method:'POST',body:JSON.stringify(obj)})
      .then(function(r){return r.json()})
      .then(function(j){if(!j||!j.ok)throw new Error((j&&j.error)||'respuesta no válida');return j});
  }

  var Q='cola_envios', busy=false;
  function cola(){var c=load(Q,[]);return Array.isArray(c)?c:[]}
  function encolar(item){var c=cola();c.push(item);var ok=set(Q,c);espejo(item);return ok}
  // Respaldo en IndexedDB para que Android envíe en segundo plano aunque la app esté cerrada
  function idb(fn){try{var r=indexedDB.open('academia',1);
    r.onupgradeneeded=function(){r.result.createObjectStore('cola',{keyPath:'id'})};
    r.onsuccess=function(){try{fn(r.result)}catch(e){}}}catch(e){}}
  function espejo(item){idb(function(db){db.transaction('cola','readwrite').objectStore('cola').put({id:item.id,_url:ENDPOINT,datos:item})});
    try{navigator.serviceWorker.ready.then(function(reg){if(reg.sync)return reg.sync.register('envios-academia')}).catch(function(){})}catch(e){}}
  function quitarEspejo(id){idb(function(db){db.transaction('cola','readwrite').objectStore('cola').delete(id)})}
  function enviarPendientes(){
    if(busy)return Promise.resolve(cola().length);
    var c=cola(); if(!c.length)return Promise.resolve(0);
    busy=true;
    var i=0;
    function sig(){
      if(i>=c.length){busy=false;return cola().length}
      var it=c[i++];
      return post(it).then(function(){
        set(Q,cola().filter(function(x){return x.id!==it.id}));quitarEspejo(it.id);
        var env=load('enviadas',{});env[it.modulo]=new Date().toISOString();set('enviadas',env);
        return sig();
      },function(){busy=false;return cola().length});
    }
    return sig();
  }
  function pendiente(mod){return cola().some(function(x){return x.modulo===mod})}

  var HK='acad_inst';
  function huella(c){try{return crypto.subtle.digest('SHA-256',new TextEncoder().encode('iceberg|'+c)).then(function(b){
    return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}catch(e){return Promise.resolve(null)}}
  function uid(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)}

  window.addEventListener('online',function(){enviarPendientes().then(function(){document.dispatchEvent(new Event('cola'))})});


  // Registro del conductor desde cualquier sección (ventana emergente propia).
  function registro(listo){
    var old=document.getElementById('regAcad');if(old)old.remove();
    var o=load('operador',null)||{};
    var css=document.getElementById('regAcadCss');
    if(!css){css=document.createElement('style');css.id='regAcadCss';css.textContent=
      '#regAcad{position:fixed;inset:0;z-index:8000;background:rgba(10,8,30,.55);display:flex;align-items:center;justify-content:center;padding:16px}'+
      '#regAcad .rcard{position:relative;width:min(440px,100%);background:#fff;border-radius:18px;padding:22px 18px 18px;box-shadow:0 20px 50px rgba(10,8,30,.35);color:#1A1440;font-family:inherit}'+
      '#regAcad h3{margin:0 0 4px;font-size:21px}#regAcad p{margin:0 0 10px;font-size:14px;color:#55607E}'+
      '#regAcad input{display:block;width:100%;box-sizing:border-box;margin:0 0 10px;padding:13px 14px;border:1.5px solid #CFD8E6;border-radius:12px;font:inherit;font-size:16px;color:#1A1440;background:#fff}'+
      '#regAcad input:focus{outline:none;border-color:#009CCE;box-shadow:0 0 0 3px rgba(0,156,206,.18)}'+
      '#regAcad .rok{display:block;width:100%;border:0;border-radius:12px;padding:14px;background:#009CCE;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer}'+
      '#regAcad .rx{position:absolute;top:10px;right:10px;width:34px;height:34px;border:0;border-radius:50%;background:#EEF2F8;cursor:pointer;font-size:15px}'+
      '#regAcad .rmsg{color:#C8322B;font-weight:700;min-height:18px;margin:8px 0 0;font-size:14px}';
      document.head.appendChild(css)}
    var m=document.createElement('div');m.id='regAcad';
    m.innerHTML='<div class="rcard" role="dialog" aria-modal="true" aria-labelledby="regAcadT"><button type="button" class="rx" aria-label="Cerrar">✕</button>'+
      '<h3 id="regAcadT">'+(o.nombre?'Cambiar datos':'Regístrate')+'</h3><p>Tus datos quedan en este equipo y se envían con tus evaluaciones.</p>'+
      '<input id="raNom" autocomplete="name" placeholder="Nombre completo">'+
      '<input id="raCed" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="Número de cédula">'+
      '<input id="raPla" autocomplete="off" maxlength="7" placeholder="Placa del tracto (opcional)" style="text-transform:uppercase">'+
      '<button type="button" class="rok">Guardar y continuar</button><p class="rmsg" role="alert"></p></div>';
    document.body.appendChild(m);
    var g=function(id){return m.querySelector('#'+id)};
    g('raNom').value=o.nombre||'';g('raCed').value=o.cedula||'';g('raPla').value=o.placa||'';
    function cerrar(){m.remove()}
    m.querySelector('.rx').onclick=cerrar;
    m.addEventListener('click',function(e){if(e.target===m)cerrar()});
    m.querySelector('.rok').onclick=function(){
      var n=g('raNom').value.trim().replace(/\s+/g,' '),c=g('raCed').value.replace(/\D/g,''),
          p=g('raPla').value.toUpperCase().replace(/[^A-Z0-9]/g,''),msg=m.querySelector('.rmsg');
      if(n.split(' ').length<2){msg.textContent='Escribe tu nombre y apellido.';return}
      if(c.length<5||c.length>11){msg.textContent='Revisa el número de cédula.';return}
      set('operador',{nombre:n,cedula:c,placa:p});cerrar();
      if(typeof listo==='function')listo();else location.reload();
    };
    setTimeout(function(){g('raNom').focus()},60);
  }

  // ---- Configuración (qué capacitaciones y formularios están vigentes) ----
  // Se pide al servidor y se guarda en el equipo para usarla sin señal.
  var CK='acad_config';
  function hoyISO(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function vigente(x){if(!x)return true;if(x.activo===false)return false;var h=hoyISO();
    if(x.desde&&h<x.desde)return false;if(x.hasta&&h>x.hasta)return false;return true}
  function config(fresca){
    var c=load(CK,null);
    if(!ENDPOINT||navigator.onLine===false)return Promise.resolve(c);
    var p=post({accion:'config'}).then(function(j){if(j&&j.fc){set(CK,j);return j}return c}).catch(function(){return c});
    // sin esperar al servidor si ya hay copia y no se pide fresca
    return (c&&!fresca)?(p.catch(function(){}),Promise.resolve(c)):p;
  }
  // Escuela de Pilotos: ¿está abierta esta parte (m2_kit) o este módulo (m2)? Sin configuración, todo está abierto.
  function estadoUno(x){
    if(vigente(x))return{abierta:true,txt:''};
    var h=hoyISO();
    if(x.activo!==false&&x.desde&&h<x.desde)return{abierta:false,txt:'Se abre el '+fechaCorta(x.desde)};
    if(x.activo!==false&&x.hasta&&h>x.hasta)return{abierta:false,txt:'Cerró el '+fechaCorta(x.hasta)};
    return{abierta:false,txt:'Aún no disponible'}}
  function estadoParte(k,cfg){
    var ep=(cfg&&cfg.ep)||{},mod=estadoUno(ep[k.slice(0,2)]);
    return mod.abierta?estadoUno(ep[k]):mod}
  function fechaCorta(x){return x?x.slice(8,10)+'/'+x.slice(5,7):''}

  window.Escuela={
    config:config, configGuardada:function(){return load(CK,null)}, vigente:vigente, estadoParte:estadoParte, hoyISO:hoyISO, fechaCorta:fechaCorta,
    load:load, set:set, post:post, uid:uid, endpoint:ENDPOINT,
    operador:function(){return load('operador',null)},
    guardarOperador:function(o){return set('operador',o)}, registro:registro,
    encolar:encolar, enviarPendientes:enviarPendientes, pendientes:function(){return cola().length}, pendiente:pendiente,
    // El código se valida en el servidor. Si ya se validó una vez con señal, queda una huella
    // (no el código) en el equipo para poder usar el panel sin señal.
    validarCodigo:function(c){return post({accion:'codigo',codigo:c}).then(function(){
        return huella(c).then(function(h){if(h)set(HK,h);return true})},function(e){
      if(/acción|respuesta/.test(e.message))return false;
      var g=load(HK,null); if(!g)throw e;
      return huella(c).then(function(h){return h===g})})},
    hayServidor:function(){return !!ENDPOINT},
    // Nuevo conductor: borra en este equipo los datos del operador, el avance y las evaluaciones
    // de los 3 programas. NO borra la cola de envíos pendientes ni lo ya enviado a la hoja.
    borrarEquipo:function(){
      var pref=['acad_super','operador','eval_','borrador_','m1','m2','m3','pp_','fc_','escuela_fin','enviadas'],quitar=[];
      try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
        if(k!==Q&&pref.some(function(x){return k.indexOf(x)===0}))quitar.push(k)}
        quitar.forEach(function(k){localStorage.removeItem(k)})}catch(e){}
      return quitar.length;
    }
  };
})();
