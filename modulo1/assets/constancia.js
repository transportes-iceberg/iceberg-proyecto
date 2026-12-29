/* Constancia de evaluación: MISMA plantilla que usa Apps Script para el PDF de Drive.
   Si cambias una, cambia la otra (copiar htmlEvaluacion_ de Codigo.gs). */
(function(){
function htmlEvaluacion_(d, LOGO_B64, CONF) {
  // Misma plantilla en Apps Script (PDF de Drive) y en la app (impresión): modulo1/assets/constancia.js
  function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var navy='#1A1440', teal='#009CCE', ok='#16A34A', bad='#DC2626';
  var A=d.detalle||[], B=d.practica||[];
  var total=Number(d.total)||0, ac=Number(d.aciertos)||0, pct=total?Math.round(ac/total*100):0;
  var esPP=B.length>0, aprobado=ac===total;
  var fecha=d.fechaTexto||'';
  var res;
  var aMano=Number(d.aMano)||0;
  if(esPP&&!aprobado) res=['#FEE2E2',bad,'DEBE REPETIR EL PLAN PADRINO · '+ac+' de '+total+' puntos en la app'];
  else if(esPP&&aMano) res=null;   // la calificación final queda en la hoja física: no se muestra recuadro
  else if(esPP) res=['#DCFCE7',ok,'APROBADO · '+ac+' de '+total+' puntos'];
  else if(d.encuesta) res=['#E6F6FB',navy,'Encuesta respondida · '+A.length+' preguntas'];
  else if(Number(d.minimo)>0) res=pct>=Number(d.minimo)?['#DCFCE7',ok,'APROBADO · '+ac+' de '+total+' correctas ('+pct+' %) · mínimo '+d.minimo+' %']:
    ['#FEE2E2',bad,'NO APROBADO · '+ac+' de '+total+' correctas ('+pct+' %) · mínimo '+d.minimo+' %'];
  else res=['#E6F6FB',navy,'Resultado: '+ac+' de '+total+' respuestas correctas ('+pct+' %)'];
  function fila(k,v){return '<tr><td style="padding:3px 8px;color:#5B6B8C;width:34%;border-bottom:1px solid #E3EAF3">'+e(k)+'</td><td style="padding:3px 8px;font-weight:bold;border-bottom:1px solid #E3EAF3">'+e(v)+'</td></tr>'}
  var datos=fila('Operador',d.nombre)+fila('Cédula',d.cedula)+(d.placa?fila('Placa',d.placa):'')+fila('Fecha y hora',fecha)+
    fila('Programa',d.programa)+fila('Instructor',CONF.instructor)+fila('Cliente',CONF.cliente)+(d.madrina?fila('Madrina',d.madrina):'')+fila('Código de envío',d.id);
  var th='background:#E8F1FA;color:'+navy+';padding:6px;font-size:10pt;text-align:left;border-bottom:2px solid '+navy;
  // Material que el conductor vio antes de responder (infografía en miniatura o portada del video)
  var mv='';
  if(d.material&&d.material.length){
    mv='<p style="margin:10px 0 4px;font-weight:bold;font-size:10pt;color:'+navy+'">Material visto</p><table width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse"><tr>';
    d.material.slice(0,4).forEach(function(m){
      var ic=m.tipo==='imagen'?'Infografía':'Video',dur=m.dur?' ('+Math.floor(m.dur/60)+':'+('0'+(m.dur%60)).slice(-2)+')':'';
      mv+='<td width="'+Math.floor(100/Math.min(4,d.material.length))+'%" style="vertical-align:top;padding:0 8px 0 0;font-size:8.5pt;color:#5B6B8C">'+
        (m.src?'<img src="'+m.src+'" width="150" style="width:150px;max-height:110px;border:1px solid #DDE3EE;display:block;margin-bottom:3px">':'')+
        e(ic+' · '+m.titulo+dur)+'</td>';
    });
    mv+='</tr></table>';
  }
  var ta;
  if(d.encuesta){
    ta='<table style="width:100%;border-collapse:collapse;font-size:10pt"><tr><th bgcolor="#E8F1FA" style="'+th+';width:6%">#</th><th bgcolor="#E8F1FA" style="'+th+';width:52%">Pregunta</th><th bgcolor="#E8F1FA" style="'+th+'">Respuesta</th></tr>';
    A.forEach(function(q,i){var z=i%2?'#F7FAFD':'#FFFFFF';
      ta+='<tr bgcolor="'+z+'" style="background:'+z+'"><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3;vertical-align:top">'+(i+1)+'</td><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3;vertical-align:top">'+e(q.t)+'</td><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3;font-weight:bold;vertical-align:top">'+e(q.r)+'</td></tr>'});
  } else {
  var ta='<table style="width:100%;border-collapse:collapse;font-size:10pt"><tr><th bgcolor="#E8F1FA" style="'+th+';width:6%">#</th><th bgcolor="#E8F1FA" style="'+th+'">'+(esPP?'Parte A · Afirmación':'Pregunta')+'</th><th bgcolor="#E8F1FA" style="'+th+';width:15%">Respondió</th><th bgcolor="#E8F1FA" style="'+th+';width:15%">Correcta</th><th bgcolor="#E8F1FA" style="'+th+';width:13%">Resultado</th></tr>';
  A.forEach(function(q,i){var z=i%2?'#F7FAFD':'#FFFFFF';
    ta+='<tr bgcolor="'+z+'" style="background:'+z+'"><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3">'+(i+1)+'</td><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3">'+e(q.t)+'</td><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3">'+e(q.r)+'</td><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3">'+e(q.c==null||q.c===''?'—':q.c)+'</td><td style="padding:4px 6px;border-bottom:1px solid #E3EAF3;font-weight:bold;color:'+(q.ok==null?'#5B6B8C':q.ok?ok:bad)+'">'+(q.ok==null?'—':q.ok?'Correcta':'Incorrecta')+'</td></tr>'});
  }
  ta+='</table>';
  var tb='';
  if(esPP){
    // Parte B: el punto 7 lleva su imagen 3D; el 11 sus fotos; del 10 al 15 renglones para respuesta escrita a mano.
    tb='<p style="margin:14px 0 6px;font-weight:bold;color:'+navy+'">Parte B · Práctica en piso (verificada por la madrina)</p>';
    // casillas vacías para que la madrina marque a mano
    var caja='<td width="13" height="13" style="width:13px;height:13px;border:1.5px solid '+navy+'">&nbsp;</td>';
    var cajas='<table cellpadding="0" cellspacing="0" align="right" style="border-collapse:separate;border-spacing:0;font-size:10pt;font-weight:bold;color:'+navy+'"><tr>'+
      caja+'<td style="padding:0 12px 0 5px">Cumple</td>'+caja+'<td style="padding:0 0 0 5px">No cumple</td></tr></table>';
    B.forEach(function(q,i){
      var n=A.length+i+1, abierta=q.abierta!=null?!!q.abierta:(q.mano&&n>=10&&n<=15);
      var img=n===7&&CONF.img7?'<img src="'+CONF.img7+'" width="420" height="300" style="width:420px;height:300px;margin:4px 0 2px;border:1px solid #DDE3EE">':
              n===11&&CONF.img11?'<img src="'+CONF.img11+'" width="300" height="121" style="width:300px;height:121px;margin:4px 0 2px">':'';
      var lin='';
      if(abierta){lin='<div style="font-size:8.5pt;color:#5B6B8C;margin:4px 0 0">Respuesta escrita a mano por el conductor:</div>';
        for(var k=0;k<4;k++)lin+='<table width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse"><tr><td height="28" style="height:28px;border-bottom:1px solid #9AA6BF">&nbsp;</td></tr></table>';}
      tb+='<table width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:0 0 '+(img||abierta?'10':'0')+'px;page-break-inside:avoid">'+
        '<tr><td style="padding:5px 0;border-bottom:'+(img||abierta?'0':'1px solid #E3EAF3')+';font-weight:bold;font-size:10pt">'+n+'. '+e(q.t)+'</td>'+
        '<td align="right" width="'+(q.mano?170:110)+'" style="width:'+(q.mano?170:110)+'px;padding:5px 0;text-align:right;font-weight:bold;font-size:10pt;color:'+(q.mano?navy:q.ok?ok:bad)+';border-bottom:'+(img||abierta?'0':'1px solid #E3EAF3')+'">'+(q.mano?cajas:q.ok?'✓ Cumple':'✗ No cumple')+'</td></tr>'+
        (img||lin?'<tr><td colspan="2">'+img+lin+'</td></tr>':'')+'</table>';
    });
  }
  function firma(img,nombre,rol){
    return '<td style="width:50%;padding:0 10px;vertical-align:bottom;text-align:center">'+(img?'<img src="'+img+'" height="70" style="height:70px;max-width:240px">':'')+
      '<div style="border-top:1px solid '+navy+';margin-top:4px;padding-top:4px;font-weight:bold">'+e(nombre)+'</div><div style="color:#5B6B8C;font-size:9pt">'+e(rol)+'</div></td>'}
  // Calificación final en papel (cuando hay puntos que la madrina califica a mano)
  var final=esPP&&aMano&&aprobado?
    '<table width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-top:16px;page-break-inside:avoid"><tr><td style="border:1.5px solid '+navy+';padding:10px 12px;font-size:10.5pt">'+
      '<b>Calificación final (la llena la madrina):</b> '+ac+' (app) + ______ (hoja) = ______ de '+(total+aMano)+
      '<table cellpadding="0" cellspacing="0" style="border-collapse:separate;margin-top:8px;font-weight:bold"><tr>'+caja+'<td style="padding:0 16px 0 6px">Aprobado</td>'+caja+'<td style="padding:0 0 0 6px">Debe repetir</td></tr></table>'+
      '<div style="margin-top:34px;border-top:1px solid '+navy+';width:260px;padding-top:4px;font-size:9pt;color:#5B6B8C">Firma de la madrina · calificación final</div></td></tr></table>':'';
  var xp='';
  if(d.expres&&d.expres.length){var tx=0,tt=0,cel='padding:4px 8px;border-bottom:1px solid #E3EAF3;font-size:9pt;vertical-align:top';
    var ff=function(s){var m=String(s||'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[3]+'/'+m[2]+'/'+m[1]:''};
    xp='<p style="margin:12px 0 4px;font-weight:bold;font-size:10pt;color:'+navy+'">Evaluaciones exprés del módulo <span style="font-weight:normal;color:#5B6B8C;font-size:8.5pt">· primer intento, al terminar cada parte</span></p>'+
      '<table width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;border-top:2px solid '+navy+'"><tr>'+
      ['Parte','Fecha','Primer intento','Falló en'].map(function(h){return '<td style="'+cel+';font-weight:bold;color:'+navy+'">'+h+'</td>'}).join('')+'</tr>';
    d.expres.forEach(function(x){
      var r=x.sin?'<span style="color:#9AA6B8">Sin registro en este equipo</span>':x.inst?'<span style="color:#5B6B8C">Completado por el instructor</span>':
        '<b style="color:'+(x.ok===x.tot?ok:(x.ok>=x.tot-1?'#B45309':bad))+'">'+e(x.ok)+' de '+e(x.tot)+'</b>';
      if(!x.sin&&!x.inst){tx+=Number(x.ok)||0;tt+=Number(x.tot)||0}
      xp+='<tr><td style="'+cel+'">'+e(x.p)+'</td><td style="'+cel+'">'+e(ff(x.f))+'</td><td style="'+cel+'">'+r+'</td><td style="'+cel+';color:#5B6B8C">'+((x.mal&&x.mal.length)?x.mal.map(e).join('<br>'):'—')+'</td></tr>'});
    if(tt)xp+='<tr><td style="'+cel+';font-weight:bold" colspan="2">Total exprés</td><td style="'+cel+';font-weight:bold" colspan="2">'+tx+' de '+tt+' · '+Math.round(tx*100/tt)+' %</td></tr>';
    xp+='</table>'}
  var firmas='<table style="width:100%;margin-top:10px"><tr>'+firma(d.firma1,d.nombre,'Conductor · C.C. '+d.cedula)+(esPP?firma(d.firma2,d.madrina,'Madrina · Plan Padrino'):'<td></td>')+'</tr></table>';
  return '<html><head><meta charset="utf-8"></head><body style="font-family:Arial,Helvetica,sans-serif;color:#1A1440;font-size:10.5pt;margin:0">'+
    '<img src="'+CONF.head(d.programa)+'" width="680" height="72" style="width:680px;height:72px;display:block">'+
    '<div style="padding:14px 18px">'+
      '<div style="font-size:9pt;letter-spacing:1.5px;color:'+teal+';font-weight:bold">CONSTANCIA DE EVALUACIÓN</div>'+
      '<div style="font-size:16pt;font-weight:bold;margin:2px 0 8px">'+e(d.titulo)+'</div>'+
      '<table style="width:100%;border-collapse:collapse;font-size:10pt;margin-bottom:10px">'+datos+'</table>'+
      mv+(res?'<table width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:6px 0 12px"><tr><td bgcolor="'+res[1]+'" width="5" style="width:5px;background:'+res[1]+'"></td><td bgcolor="'+res[0]+'" style="background:'+res[0]+';color:'+res[1]+';font-weight:bold;font-size:12pt;padding:10px 12px">'+e(res[2])+'</td></tr></table>':'')+
      ta+tb+xp+
      '<p style="font-size:8.5pt;color:#5B6B8C;margin:14px 0 4px"><b>Autorización de datos:</b> al firmar y enviar, el operador autorizó a Transportes Iceberg a tratar sus datos personales (nombre, cédula, placa y firma) para registrar su capacitación en '+e(d.programa)+', conforme a la Ley 1581 de 2012.</p>'+
      firmas+final+
      '<p style="font-size:8pt;color:#9AA6B8;text-align:center;margin-top:16px;border-top:1px solid #E3EAF3;padding-top:6px">Documento generado automáticamente por la Academia Iceberg · Transportes Iceberg · '+e(fecha)+'</p>'+
    '</div></body></html>';
}

window.htmlEvaluacion_=htmlEvaluacion_;
})();
