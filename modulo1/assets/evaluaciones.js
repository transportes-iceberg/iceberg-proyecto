/* Banco de preguntas de las evaluaciones.
   Verdadero/falso: {t:afirmación, vf:true|false, r:refuerzo}. Selección: {t, o:[opciones], c:índice correcto, r}.
   partes = núcleos que deben estar completos para habilitar la evaluación (clave: páginas totales). */
window.EVALS={
  m1:{
    programa:'Escuela de Pilotos',
    titulo:'Módulo 1 · Formación teórica',
    version:2, // súbela si cambias las preguntas (descarta evaluaciones a medio hacer)
    partes:{m1v2_n1:14,m1v2_n2:22,m1v2_n3:19},
    preguntas:[
      {t:"La Visión Cero plantea que ninguna muerte en la vía es aceptable.",vf:true,r:"Los siniestros graves se pueden prevenir."},
      {t:"Al adelantar a un ciclista se debe dejar mínimo 1,50 m de distancia.",vf:true,r:"Menos de 1,50 m pone en riesgo al ciclista."},
      {t:"La velocidad máxima en Transportes Iceberg es 70 km/h.",vf:false,r:"El máximo es 65 km/h en ruta nacional."},
      {t:"Las curvas cerradas se deben tomar a máximo 25 km/h.",vf:true,r:"25 km/h es el máximo en curvas."},
      {t:"La jornada laboral empieza cuando el conductor llega a la empresa.",vf:false,r:"Empieza cuando se enciende la unidad."},
      {t:"Se puede adelantar en una curva si no se ve venir ningún vehículo.",vf:false,r:"Nunca se adelanta en curva ni cerca de una cima."},
      {t:"El cambio de carril no está autorizado, salvo en casos excepcionales.",vf:true,r:"El tractocamión va siempre por el carril derecho."},
      {t:"Una señal en forma de rombo amarillo es reglamentaria.",vf:false,r:"Es preventiva: avisa un peligro."},
      {t:"Las indicaciones del agente de tránsito están por encima del semáforo.",vf:true,r:"Orden: agente → transitorias → semáforo → verticales → demarcaciones."},
      {t:"El punto de referencia (PR) nos indica la ruta y el tramo.",vf:true,r:"Ejemplo: PR 45+500 es el kilómetro 45 más 500 m dentro del tramo de la ruta."}
    ]
  },
  m2:{
    programa:'Escuela de Pilotos',
    titulo:'Módulo 2 · El vehículo',
    version:1,
    partes:{m2_kit:4,m2_llantas:10,m2_pre:13},
    preguntas:[
      {t:"El QR preoperacional se llena antes de mover la unidad.",vf:true,r:"Primero el QR, después se arranca."},
      {t:"Con una fuga de aire crítica se puede salir y reportar al llegar.",vf:false,r:"Una fuga crítica no deja salir la unidad: se inmoviliza y se reporta al jefe de taller."},
      {t:"La falla más común en el preoperacional son las fugas de aire.",vf:true,r:"Revisa bien las líneas de aire."},
      {t:"El equipo de carretera tiene 9 elementos.",vf:true,r:"Ley 769, art. 30."},
      {t:"El chaleco reflectivo es parte del equipo de carretera.",vf:false,r:"No está en la lista, pero sí es obligatorio en planta."},
      {t:"Los 2 tacos son parte del equipo de carretera.",vf:true,r:"Sirven para bloquear el vehículo."},
      {t:"Los cables de batería son obligatorios en el equipo de carretera.",vf:false,r:"No están en la lista de los 9."},
      {t:"Las llantas 295/80R22.5 van mínimo a 100 psi.",vf:false,r:"Mínimo 115 psi."},
      {t:"Las llantas single 385/65R22.5 van mínimo a 125 psi.",vf:true,r:"125 psi."},
      {t:"El QR de Tocancipá se llena antes de entrar a esa planta.",vf:true,r:"Es diferente al QR de Iceberg."}
    ]
  },
  m3:{
    programa:'Escuela de Pilotos',
    titulo:'Módulo 3 · Formación específica',
    version:1,
    partes:{m3_cabina:16,m3_manejo:11,m3_acople:15},
    preguntas:[
      {t:"Un testigo rojo en el tablero indica falla o peligro: hay que detenerse en un lugar seguro y reportar.",vf:true,r:"Rojo = ¡detente! Lugar seguro, luces de emergencia, apaga el motor y avisa."},
      {t:"Un testigo amarillo se puede dejar para el próximo mantenimiento.",vf:false,r:"Amarillo = revísalo pronto: anota qué testigo, cuándo, y repórtalo."},
      {t:"Las trabas se usan en terreno de poca adherencia, a baja velocidad y en línea recta.",vf:true,r:"Y se desactivan al salir de ahí."},
      {t:"El retardador se puede dejar activado durante toda la bajada.",vf:false,r:"Intermitente, máximo 10 segundos: comparte la refrigeración del motor."},
      {t:"El freno de motor funciona aunque la caja esté en neutro.",vf:false,r:"Necesita la marcha engranada y el embrague suelto."},
      {t:"La zona verde del motor X12 va de 1000 a 1400 rpm.",vf:true,r:"Ahí está el torque máximo con menos consumo."},
      {t:"La zona verde del motor ISZ va de 1100 a 1400 rpm.",vf:true,r:"ISZ: verde entre 1100 y 1400 rpm."},
      {t:"Después de acoplar, la manija de la quinta rueda queda abajo, en bloqueo y con el seguro puesto.",vf:true,r:"Si la manija no baja a bloqueo, el acople no quedó bien: repítelo."},
      {t:"Si hay afán, se puede saltar la prueba de tiro para comprobar el enganche.",vf:false,r:"¡No la saltes! Frenos del tráiler, marcha baja y halar suave."},
      {t:"Si queda espacio entre la quinta rueda y la tornamesa, el acople quedó bien.",vf:false,r:"No debe quedar espacio, y el cerrojo va sobre el cuello del king pin."}
    ]
  },
  pp:{
    programa:'Plan Padrino',
    titulo:'Plan Padrino · Operación segura en planta',
    version:1,
    madrina:'Karen Infante López',
    volver:'../../plan-padrino/',
    partes:{"pp_reglas": 9, "pp_tocancipa": 9, "pp_trafico": 11, "pp_reversa": 6, "pp_talanqueras": 8, "pp_redbox1": 7, "pp_redbox2": 8, "pp_par": 6, "pp_quiz": 5, "pp_compromiso": 3},
    preguntas:[
      {t:"En el plano, la línea azul es la entrada y la roja es la salida de los vehículos nacionales.",vf:true,r:"Azul: entrada · Rojo: salida de vehículos nacionales."},
      {t:"La bodega nueva es el punto 51 del plan de tráfico.",vf:true,r:"51 = Bodega nueva (T2, KA, T1)."},
      {t:"La bodega antigua es el punto 51 del plan de tráfico.",vf:false,r:"La bodega antigua es el punto 47."},
      {t:"La velocidad máxima dentro de la planta es 20 km/h.",vf:false,r:"El máximo dentro de la planta es 10 km/h."},
      {t:"Las barandas de segregación protegen la vida de los peatones.",vf:true,r:"Separan a los peatones de los vehículos."},
      {t:"Dentro de la planta se transita con los vidrios arriba.",vf:false,r:"Siempre abajo; a la mitad si llueve; en reversa, siempre abajo."}
    ],
    practica:[
      {mano:true,t:"Maniobra de posicionamiento en las bahías #2 a #6.",img:"../../plan-padrino/img/ev_bahias_2_6.jpg"},
      {t:"Maniobra de posicionamiento en las bahías #7 a #12.",img:"../../plan-padrino/img/ev_bahias_7_12.jpg"},
      {t:"Maniobra de posicionamiento para el ingreso a las bahías de verificación.",img:"../../plan-padrino/img/ev_verificacion.jpg"},
      {abierta:true,t:"Describe el procedimiento ante una varada o incidente dentro de la planta."},
      {abierta:true,t:"Identifica si la imagen muestra un acto o una condición insegura y qué debe hacer como conductor.",img:"../../plan-padrino/img/ev_acto_condicion.jpg"},
      {abierta:true,t:"Explica paso a paso el protocolo de bloqueo y manejo de llaves (RED BOX)."},
      {abierta:true,t:"Indica en qué momento y en qué zonas se puede bajar del vehículo."},
      {abierta:true,t:"Menciona 4 normas de seguridad de la planta."},
      {abierta:true,t:"Menciona al menos 5 maniobras inseguras dentro de la planta."},
      {t:"Ubica en el plano la portería logística."},
      {t:"Identifica en el plano los senderos peatonales para aplicar PAR."},
      {t:"Identifica en el plano la zona de verificación."},
      {t:"Identifica en el plano las barandas de segregación."}
    ]
  },
  fc_alcohol:{
    programa:'Formación continua',
    titulo:"Formación continua · Alcohol y volante",
    version:1,
    volver:'../../formacion-continua/',
    partes:{fc_alcohol:11},
    preguntas:[
      {t:"Un tinto cargado o una ducha fría bajan el alcohol en la sangre.",vf:false,r:"Solo el tiempo saca el alcohol del cuerpo."},
      {t:"Un hígado sano elimina más o menos una cerveza por hora.",vf:true,r:"6 cervezas son 6 horas o más."},
      {t:"Si tomé hasta la madrugada, al otro día puedo dar positivo en la prueba.",vf:true,r:"Dormir no es lo mismo que estar sobrio."}
    ]
  },
  fc_curvas:{
    programa:'Formación continua',
    titulo:"Formación continua · Curvas críticas zona Costa",
    version:1,
    volver:'../../formacion-continua/',
    partes:{fc_curvas:16},
    preguntas:[
      {t:"En curva abierta la velocidad máxima de la política es 35 km/h.",vf:true,r:"Abierta 35 · cerrada 25."},
      {t:"La velocidad se baja dentro de la curva, frenando en ella.",vf:false,r:"Se baja antes, unos 200 m antes; frenar en curva desestabiliza el semirremolque."},
      {t:"Si la señal de la vía dice 50 km/h, puedo tomar la curva a 50.",vf:false,r:"Manda la política: 35 km/h."}
    ]
  },
  fc_descanso:{
    programa:'Formación continua',
    titulo:"Formación continua · Descanso reparador",
    version:1,
    volver:'../../formacion-continua/',
    partes:{fc_descanso:11},
    preguntas:[
      {t:"12 horas libres son 12 horas de descanso.",vf:false,r:"Quedan 4 a 5 h de sueño real; el cuerpo necesita 7 a 9."},
      {t:"Manejar con 17 a 19 horas despierto es como manejar con alcohol en la sangre.",vf:true,r:"La reacción puede ser hasta 50 % más lenta."},
      {t:"Ante la primera señal de sueño, el tinto o la ventana abierta lo resuelven.",vf:false,r:"Busca dónde parar y duerme 20 minutos."}
    ]
  },
  fc_argus:{
    programa:'Formación continua',
    titulo:"Formación continua · Distracciones en cabina · Argus",
    version:1,
    volver:'../../formacion-continua/',
    partes:{fc_argus:15},
    preguntas:[
      {t:"Argus graba todo el viaje.",vf:false,r:"Solo guarda de 5 a 10 segundos cuando detecta un riesgo."},
      {t:"Mirar el celular 5 segundos a 80 km/h es recorrer unos 111 m a ciegas.",vf:true,r:"Más que una cancha de fútbol."},
      {t:"Tapar la cámara de Argus es una falta crítica para Bavaria.",vf:true,r:"La cámara siempre 100 % despejada."}
    ]
  },
  fc_ojos:{
    programa:'Formación continua',
    titulo:"Formación continua · Ojos y mente en la tarea",
    version:1,
    volver:'../../formacion-continua/',
    partes:{fc_ojos:13},
    preguntas:[
      {t:"En el RED BOX, recibir la llave significa que ya puedo arrancar.",vf:false,r:"Arranca solo con el montacarguista en su equipo y a 5 metros."},
      {t:"Si pierdo visibilidad o al guía durante la reversa, detengo la unidad y reevalúo.",vf:true,r:"Reevalúa antes de continuar."},
      {t:"En la zona de carpado, con luz verde puedo avanzar aunque la talanquera no esté totalmente arriba.",vf:false,r:"El asta debe estar totalmente arriba y el paso libre."}
    ]
  },
  fc_decisiones:{
    programa:'Formación continua',
    titulo:"Formación continua · Toma de decisiones seguras",
    version:1,
    volver:'../../formacion-continua/',
    partes:{fc_decisiones:8},
    preguntas:[
      {t:"El afán o la presión de otros justifican omitir un control.",vf:false,r:"El afán no reemplaza la verificación del entorno."},
      {t:"En PAR, reinicio solo cuando el riesgo está controlado; si no, reporto y pido apoyo.",vf:true,r:"Pare, Analice y Reinicie."},
      {t:"Si la talanquera no está completamente levantada, avanzo con cuidado para no retrasar el flujo.",vf:false,r:"Permanezco detenido hasta confirmar la apertura."}
    ]
  },
  fc_riesgo:{
    programa:'Formación continua',
    titulo:"Formación continua · Percepción del riesgo dentro de planta",
    version:1,
    volver:'../../formacion-continua/',
    partes:{fc_riesgo:8},
    preguntas:[
      {t:"La rutina puede hacer que dejemos de notar los peligros.",vf:true,r:"Por eso la inspección 360° va siempre."},
      {t:"Si un peatón aparece mientras retrocedo, sigo despacio y espero que se aparte.",vf:false,r:"Me detengo y confirmo que el área esté despejada."},
      {t:"Antes de mover el vehículo confirmo la señal, la talanquera, la ruta y el guía cuando aplique.",vf:true,r:"Verificación del entorno según el procedimiento de la planta."}
    ]
  }
};
