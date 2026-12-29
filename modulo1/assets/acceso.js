/* Escuela de Pilotos · control de acceso a una parte (enlace directo o QR).
   Si la parte o su módulo están apagados o fuera de fecha desde el panel, vuelve a la portada de la Escuela.
   Necesita escuela.js. El encendido se maneja en Resultados → Configuración. */
(function(){
  var E=window.Escuela,k=document.body.getAttribute('data-key');
  if(!E||!E.estadoParte||!k)return;
  var portada=new URL('../',document.currentScript.src).href;
  function revisar(cfg){if(E.estadoParte(k,cfg).abierta)return false;location.replace(portada+'?cerrado='+encodeURIComponent(k));return true}
  if(!revisar(E.configGuardada()))E.config(true).then(revisar);
})();
