/* Escuela de Pilotos · Evaluación exprés al final de cada parte
   3 preguntas de verdadero o falso (1 de la evaluación final + 2 de refuerzo).
   Es obligatoria para que la parte quede como leída. Se guarda el PRIMER intento en este celular
   (clave <parte>_xp) y viaja con la evaluación final del módulo para quedar en su PDF. */
(function(){
  var X={
    m1v2_n1:{t:'Movilidad segura y sostenible',p:[
      {t:'Al adelantar a un ciclista se debe dejar mínimo 1,50 m de distancia.',vf:true,r:'Ley 2635: mínimo 1,50 m con ciclistas y patinetas.',fin:1},
      {t:'En el protocolo P.A.S., la A significa Avisar: llamar al 123.',vf:true,r:'Proteger, Avisar al 123 y Socorrer solo hasta donde sepa.'},
      {t:'En la pirámide de la movilidad, el transporte de carga va por encima del peatón.',vf:false,r:'Primero el peatón, luego el ciclista y el transporte público; la carga va cuarta.'}]},
    m1v2_n2:{t:'Normas de tránsito',p:[
      {t:'La jornada laboral empieza cuando el conductor llega a la empresa.',vf:false,r:'Empieza cuando se enciende la unidad.',fin:1},
      {t:'En servicio público, un grado 0 de alcohol la primera vez deja 2 años sin licencia.',vf:true,r:'La suspensión de 1 año se duplica en servicio público.'},
      {t:'Argus graba todo el viaje.',vf:false,r:'Solo envía un video de 5 a 10 segundos cuando detecta una falta o un riesgo.'}]},
    m1v2_n3:{t:'Señalización e infraestructura vial',p:[
      {t:'Una señal en forma de rombo amarillo es reglamentaria.',vf:false,r:'Es preventiva: avisa un peligro.',fin:1},
      {t:'Si el poste dice 60 km/h y la señal naranja de obra dice 30 km/h, se va a 30.',vf:true,r:'La señal transitoria manda sobre la permanente.'},
      {t:'La línea amarilla continua se puede cruzar para adelantar si no viene nadie.',vf:false,r:'La línea continua no se cruza ni se pisa.'}]},
    m2_kit:{t:'Kit de carretera',p:[
      {t:'El equipo de carretera tiene 9 elementos.',vf:true,r:'Ley 769, art. 30.',fin:1},
      {t:'El extintor del kit es multipropósito, de 20 libras, con el medidor en verde.',vf:true,r:'Y con la recarga vigente.'},
      {t:'Dentro de la planta Tocancipá la velocidad máxima es 20 km/h.',vf:false,r:'El máximo dentro de la planta es 10 km/h.'}]},
    m2_llantas:{t:'Llantas',p:[
      {t:'Las llantas 295/80R22.5 van mínimo a 100 psi.',vf:false,r:'Mínimo 115 psi.',fin:1},
      {t:'El labrado de tacos o bloques es para la llanta de dirección.',vf:false,r:'Los tacos muerden el piso: van en tracción, nunca en la dirección.'},
      {t:'La presión se calibra en frío: antes de rodar o con 3 horas de parqueo.',vf:true,r:'En carretera la presión sube: no desinfle una llanta caliente.'}]},
    m2_pre:{t:'Revisión preoperacional',p:[
      {t:'Con una fuga de aire crítica se puede salir y reportar al llegar.',vf:false,r:'Una fuga crítica no deja salir la unidad: se inmoviliza y se reporta al jefe de taller.',fin:1},
      {t:'El chequeo va siempre en el mismo orden: entorno, motor, cabina y acople.',vf:true,r:'Así no se salta ningún punto.'},
      {t:'Con el motor apagado es normal que el manómetro de aire baje.',vf:false,r:'Si baja con el motor apagado hay una fuga: se reporta.'}]},
    m3_cabina:{t:'Cabina y tablero',p:[
      {t:'Un testigo amarillo se puede dejar para el próximo mantenimiento.',vf:false,r:'Amarillo = revísalo pronto: anota qué testigo, cuándo, y repórtalo.',fin:1},
      {t:'Las trabas del diferencial se pueden usar en asfalto seco.',vf:false,r:'Solo en baja adherencia y a baja velocidad: en seco dañan llantas, ejes y transmisión.'},
      {t:'Con el testigo rojo de cabina sin bloquear no se debe conducir.',vf:true,r:'La cabina se puede voltear hacia adelante al frenar.'}]},
    m3_manejo:{t:'Manejo',p:[
      {t:'El retardador se puede dejar activado durante toda la bajada.',vf:false,r:'Intermitente, máximo 10 segundos: comparte la refrigeración del motor.',fin:1},
      {t:'El freno de motor funciona solo con la marcha engranada y el embrague suelto.',vf:true,r:'En neutro no frena.'},
      {t:'La caja con mando tipo Fuller se maneja igual que una caja Fuller.',vf:false,r:'Solo la pera es tipo Fuller: si la maneja como una Fuller, la maneja mal.'}]},
    m3_acople:{t:'Acople y semirremolques',p:[
      {t:'Si hay afán, se puede saltar la prueba de tiro para comprobar el enganche.',vf:false,r:'¡No la saltes! Frenos del tráiler, marcha baja y halar suave.',fin:1},
      {t:'Con el tráiler vacío se pueden subir dos ejes para ahorrar más.',vf:false,r:'Vacío, solo un eje arriba: con dos, el vehículo puede no frenar bien.'},
      {t:'Al desacoplar, el tren de apoyo baja en ALTA hasta el piso y luego en BAJA se dan 4 a 8 vueltas más.',vf:true,r:'Así el tren toma el peso y la quinta rueda queda libre.'}]}
  };
  function load(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
  function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var base=(function(){var s=document.currentScript&&document.currentScript.src||'';return s.replace(/assets\/expres\.js.*$/,'')})();

  var css=document.createElement('style');css.textContent=
    '.xp{background:#fff;color:#1A1440;border-radius:18px;padding:18px;margin:6px 0 14px;text-align:left;box-shadow:0 10px 30px rgba(0,0,0,.25);animation:pop .4s ease}'+
    '.xp .k{font-size:12px;font-weight:800;color:#009CCE;letter-spacing:.05em}.xp h2{color:#1A1440;font-size:22px;margin:4px 0 2px}.xp .s{font-size:13.5px;color:#5A6275;margin:0 0 12px}'+
    '.xp .dots{display:flex;gap:6px;margin:0 0 12px}.xp .dots i{flex:1;height:6px;border-radius:9px;background:#DDE6F2}.xp .dots i.ok{background:#16A34A}.xp .dots i.no{background:#E5533D}.xp .dots i.on{background:#009CCE}'+
    '.xp .pq{font-size:16.5px;font-weight:700;line-height:1.35;margin:0 0 12px}.xp .op{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
    '.xp .op button{border:2px solid #DDE3EE;background:#fff;border-radius:12px;padding:13px 8px;font:inherit;font-weight:800;font-size:15px;color:#1A1440;cursor:pointer}'+
    '.xp .op button.bien{border-color:#16A34A;background:#DCFCE7;color:#166534}.xp .op button.mal{border-color:#E5533D;background:#FDECEA;color:#9B2C1F}'+
    '.xp .fb{margin-top:12px;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.35}.xp .fb.bien{background:#DCFCE7;color:#14532D}.xp .fb.mal{background:#FDECEA;color:#7A271A}'+
    '.xp .go{display:block;width:100%;margin-top:14px;border:0;border-radius:12px;background:#009CCE;color:#fff;font:inherit;font-weight:800;font-size:16px;padding:14px;cursor:pointer}'+
    '.xp .res{font-size:40px;font-weight:800;text-align:center;margin:6px 0 2px}.xp .lst{margin:10px 0 0;padding:0;list-style:none;font-size:13.5px}.xp .lst li{padding:7px 0;border-top:1px solid #EEF2F8}';
  document.head.appendChild(css);

  window.Expres={
    datos:X,
    tiene:function(k){return !!X[k]},
    hecha:function(k){return !!load(k+'_xp',null)},
    /* resumen de las exprés de un módulo para mandar con la evaluación final */
    resumen:function(claves){return claves.filter(function(k){return X[k]}).map(function(k){var r=load(k+'_xp',null);
      return r?{p:X[k].t,f:r.f||'',ok:r.ok,tot:r.tot,mal:r.mal||[],inst:!!r.inst}:{p:X[k].t,sin:true}})},
    /* pinta la exprés dentro de la caja de cierre; fin() se llama al terminar */
    pintar:function(box,k,fin,opc){var prueba=!!(opc&&opc.prueba);
      var D=X[k],i=0,res=[],au=null;
      function inicio(){
        box.innerHTML='<div class="xp"><div class="k">⚡ EVALUACIÓN EXPRÉS'+(prueba?' · 🦸 PRUEBA, NO SE GUARDA':'')+'</div><h2>¿Cómo nos quedó el tema?</h2><p class="s">3 preguntas · 1 minuto · es obligatoria para terminar esta parte.</p>'+
          '<button type="button" class="go">Empezar ›</button></div>';
        box.querySelector('.go').onclick=function(){
          if(window.VozNucleo&&VozNucleo.pausar)VozNucleo.pausar();
          try{au=new Audio(base+'audio/expres.mp3');au.play().catch(function(){})}catch(e){}
          pregunta()};
      }
      function dots(){return '<div class="dots">'+D.p.map(function(q,j){return '<i class="'+(j<res.length?(res[j]?'ok':'no'):(j===i?'on':''))+'"></i>'}).join('')+'</div>'}
      function pregunta(){var q=D.p[i];
        box.innerHTML='<div class="xp"><div class="k">⚡ EVALUACIÓN EXPRÉS · '+esc(D.t.toUpperCase())+'</div>'+dots()+'<p class="pq">'+(i+1)+' de 3 · '+esc(q.t)+'</p>'+
          '<div class="op"><button type="button" data-v="1">Verdadero</button><button type="button" data-v="0">Falso</button></div><div class="ft"></div></div>';
        [].forEach.call(box.querySelectorAll('.op button'),function(b){b.onclick=function(){
          if(box.querySelector('.op button[disabled]'))return;
          var v=b.dataset.v==='1',ok=v===q.vf;res.push(ok);
          [].forEach.call(box.querySelectorAll('.op button'),function(x){x.disabled=true;if((x.dataset.v==='1')===q.vf)x.classList.add('bien')});
          if(!ok)b.classList.add('mal');
          box.querySelector('.dots').outerHTML=dots();
          box.querySelector('.ft').innerHTML='<div class="fb '+(ok?'bien':'mal')+'"><b>'+(ok?'¡Bien!':'No era así.')+'</b> '+(q.vf?'Es verdadero. ':'Es falso. ')+esc(q.r)+'</div>'+
            '<button type="button" class="go">'+(i<2?'Siguiente ›':'Ver resultado')+'</button>';
          box.querySelector('.ft .go').onclick=function(){i++;if(i<3)pregunta();else final()};
        }});
      }
      function final(){
        var ok=res.filter(Boolean).length;
        if(!prueba&&!load(k+'_xp',null)){var op={};try{op=JSON.parse(localStorage.getItem('operador')||'{}')||{}}catch(e){}
          store(k+'_xp',{f:new Date().toISOString(),ok:ok,tot:3,mal:D.p.filter(function(q,j){return !res[j]}).map(function(q){return q.t}),ced:op.cedula||''})}
        box.innerHTML='<div class="xp"><div class="k">⚡ EVALUACIÓN EXPRÉS · RESULTADO</div><div class="res" style="color:'+(ok===3?'#16A34A':ok===2?'#B45309':'#C0392B')+'">'+ok+' de 3</div>'+
          '<p class="s" style="text-align:center">'+(ok===3?'¡Excelente! Te quedó claro el tema.':ok===2?'Vas bien: repasa la que fallaste.':'Repasa este tema antes de la evaluación final.')+'</p>'+
          '<ul class="lst">'+D.p.map(function(q,j){return '<li>'+(res[j]?'✅':'❌')+' '+esc(q.t)+'</li>'}).join('')+'</ul>'+
          '<button type="button" class="go">Terminar esta parte ✓</button></div>';
        box.querySelector('.go').onclick=function(){if(au)try{au.pause()}catch(e){}fin()};
      }
      inicio();
    }
  };
})();
