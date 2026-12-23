/* Academia Iceberg · service worker (generado por herramientas/generar_app.py — no editar a mano) */
const VERSION = '2026-12-23-9215ef';
const FILES = {
"app/apple-touch-icon.png": "87dc71609c",
"app/icon-192.png": "38a43486cb",
"app/icon-512.png": "cbe7f014da",
"app/icon-maskable-512.png": "21d97b232b",
"app/manifest.webmanifest": "b5a2465991",
"assets/nav.js": "b83a926d4f",
"formacion-continua/alcohol/index.html": "2ed7051638",
"formacion-continua/argus/index.html": "f3a4652a3e",
"formacion-continua/assets/fc.css": "27247212c9",
"formacion-continua/curvas-costa/index.html": "cf932ee5f0",
"formacion-continua/descanso/index.html": "5302ce5a78",
"formacion-continua/formulario/index.html": "369096b044",
"formacion-continua/img/a_acompanante.png": "4cf1acf204",
"formacion-continua/img/a_celular.png": "8e77e9ba06",
"formacion-continua/img/a_cinturon.png": "606dbcb7f4",
"formacion-continua/img/a_mirada.png": "96adb9bc7a",
"formacion-continua/img/a_rostro.png": "2e7595f288",
"formacion-continua/img/a_tapada.png": "5c909b9288",
"formacion-continua/img/argus_sueno.png": "4c84c12595",
"formacion-continua/img/c_camara.png": "4c84c12595",
"formacion-continua/img/c_celular.png": "e4bddad1ce",
"formacion-continua/img/c_cinturon.png": "606dbcb7f4",
"formacion-continua/img/c_ruta.png": "10f8c87308",
"formacion-continua/img/c_suelto.png": "93509f44ae",
"formacion-continua/img/cabeza.png": "86a6557ddc",
"formacion-continua/img/cama.png": "b0777e2497",
"formacion-continua/img/camara.png": "4c84c12595",
"formacion-continua/img/cansado.png": "9f3f55a120",
"formacion-continua/img/cerveza.png": "5a4195e12f",
"formacion-continua/img/cortina.png": "98cb9089cd",
"formacion-continua/img/curva.png": "0e0596f3d5",
"formacion-continua/img/curva1_geocerca.jpg": "5e24e56f61",
"formacion-continua/img/curva1_llegando.jpg": "f1a2fa3880",
"formacion-continua/img/curva1_trazado.jpg": "6234f95c48",
"formacion-continua/img/curva2_geocerca.jpg": "41ad52c14c",
"formacion-continua/img/curva2_llegando.jpg": "1be3e8bd8e",
"formacion-continua/img/curva2_trazado.jpg": "96cacbc41c",
"formacion-continua/img/curva3_geocerca.jpg": "54aaf574a3",
"formacion-continua/img/curva3_llegando.jpg": "e3f74a7e77",
"formacion-continua/img/curva3_trazado.jpg": "4469ba7312",
"formacion-continua/img/curva4_geocerca.jpg": "38a75cffc8",
"formacion-continua/img/curva4_llegando.jpg": "fb19215f4b",
"formacion-continua/img/curva4_trazado.jpg": "cdd3372d9b",
"formacion-continua/img/curva5_geocerca.jpg": "492295928a",
"formacion-continua/img/curva5_llegando.jpg": "ad92e10524",
"formacion-continua/img/curva5_trazado.jpg": "fe7a4f1fdb",
"formacion-continua/img/curva6_geocerca.jpg": "6dbc64b3f0",
"formacion-continua/img/curva6_llegando.jpg": "2bdb5a8749",
"formacion-continua/img/curva6_trazado.jpg": "bba5668527",
"formacion-continua/img/curva7_geocerca.jpg": "b50fb05bf4",
"formacion-continua/img/curva7_llegando.jpg": "2d79b231b1",
"formacion-continua/img/curva7_trazado.jpg": "766f420b6d",
"formacion-continua/img/curva8_geocerca.jpg": "4c0b0c3d08",
"formacion-continua/img/curva8_llegando.jpg": "10ed41f849",
"formacion-continua/img/curva8_trazado.jpg": "df8dbc61af",
"formacion-continua/img/familia.png": "c5ad714c93",
"formacion-continua/img/licencia.png": "66bcd7c734",
"formacion-continua/img/ojo_tachado.png": "e5b5f9d816",
"formacion-continua/img/reloj.png": "9f6b03fb3d",
"formacion-continua/img/resaca.png": "9f3f55a120",
"formacion-continua/img/tinto.png": "05c863fad5",
"formacion-continua/img/trabajo.png": "4c84c12595",
"formacion-continua/img/tracto.png": "f141655243",
"formacion-continua/index.html": "4c5733e31b",
"img/logo.png": "532a976e66",
"img/portada.jpg": "d704631e91",
"index.html": "2358e0d428",
"modulo1/assets/app.css": "6b2585e347",
"modulo1/assets/app.js": "3d2a5a3228",
"modulo1/assets/constancia.js": "479ab3aea3",
"modulo1/assets/escuela.js": "4a8c19e8e6",
"modulo1/assets/evaluaciones.js": "41ebd88777",
"modulo1/assets/voz.js": "5f21bcaeac",
"modulo1/audio/eval_indicaciones.mp3": "f5d7ffdef6",
"modulo1/audio/n1_01.mp3": "8a3024c793",
"modulo1/audio/n1_02.mp3": "cd42f1a278",
"modulo1/audio/n1_03.mp3": "f70fcd77ad",
"modulo1/audio/n1_04.mp3": "59939aa829",
"modulo1/audio/n1_05.mp3": "342c9d5c60",
"modulo1/audio/n1_06.mp3": "4b6441cbc7",
"modulo1/audio/n1_07.mp3": "9ed479ebb2",
"modulo1/audio/n1_08.mp3": "044e42b986",
"modulo1/audio/n1_09.mp3": "cb321acf6b",
"modulo1/audio/n1_10.mp3": "1d7f52f598",
"modulo1/audio/n1_11.mp3": "2c73017a7b",
"modulo1/audio/n1_12.mp3": "c9b7c34b0b",
"modulo1/audio/n1_13.mp3": "ed71775ecb",
"modulo1/audio/n1_14.mp3": "e13125f1e0",
"modulo1/audio/n2_01.mp3": "3816d9ba0f",
"modulo1/audio/n2_02.mp3": "42d2815348",
"modulo1/audio/n2_03.mp3": "fc7c47b929",
"modulo1/audio/n2_04.mp3": "b9a92c170b",
"modulo1/audio/n2_05.mp3": "84909f0e20",
"modulo1/audio/n2_06.mp3": "270437bd46",
"modulo1/audio/n2_07.mp3": "3cc09d9311",
"modulo1/audio/n2_08.mp3": "e4c7e2a9b1",
"modulo1/audio/n2_09.mp3": "8975ac6778",
"modulo1/audio/n2_10.mp3": "28101d9d6d",
"modulo1/audio/n2_11.mp3": "dba747a453",
"modulo1/audio/n2_12.mp3": "14f7696f5f",
"modulo1/audio/n2_13.mp3": "f3057986b2",
"modulo1/audio/n2_14.mp3": "24f239911c",
"modulo1/audio/n2_15.mp3": "1b94e65acf",
"modulo1/audio/n2_16.mp3": "e994881cd3",
"modulo1/audio/n2_17.mp3": "38e54de779",
"modulo1/audio/n2_18.mp3": "407b5fc7fe",
"modulo1/audio/n2_19.mp3": "273bee1941",
"modulo1/audio/n2_20.mp3": "076d45b8de",
"modulo1/audio/n2_21.mp3": "4fe98b2b1e",
"modulo1/audio/n2_22.mp3": "d2a684e195",
"modulo1/audio/n3_01.mp3": "03f047c801",
"modulo1/audio/n3_02.mp3": "148aeb526b",
"modulo1/audio/n3_03.mp3": "943488c526",
"modulo1/audio/n3_04.mp3": "9d20a15d67",
"modulo1/audio/n3_05.mp3": "7327d5ffb7",
"modulo1/audio/n3_06.mp3": "22a2a62115",
"modulo1/audio/n3_07.mp3": "12abcf6f87",
"modulo1/audio/n3_08.mp3": "4fd294fa83",
"modulo1/audio/n3_09.mp3": "29a3869c7c",
"modulo1/audio/n3_10.mp3": "6b1fcf3519",
"modulo1/audio/n3_11.mp3": "b705924e91",
"modulo1/audio/n3_12.mp3": "139c1e4790",
"modulo1/audio/n3_13.mp3": "ad4657cd5b",
"modulo1/audio/n3_14.mp3": "815765421b",
"modulo1/audio/n3_15.mp3": "39323570a5",
"modulo1/audio/n3_16.mp3": "eb072c48da",
"modulo1/audio/n3_17.mp3": "7e6a141a88",
"modulo1/audio/n3_18.mp3": "a2291351de",
"modulo1/audio/n3_19.mp3": "12eb0c3291",
"modulo1/evaluacion/index.html": "c6c9d1437c",
"modulo1/img/SI-01.png": "6745543dbd",
"modulo1/img/SI-04.png": "c5dea1b676",
"modulo1/img/SI-16.png": "ff50ec7bde",
"modulo1/img/SI-21.png": "e98a703be3",
"modulo1/img/SI-22.png": "d7055edb95",
"modulo1/img/SI-23.png": "a6d2f62a87",
"modulo1/img/SI-26.png": "f8b57b208e",
"modulo1/img/SI-35.png": "52569f6665",
"modulo1/img/SI-35b.png": "52569f6665",
"modulo1/img/SIO-02.png": "2b335b52c0",
"modulo1/img/SIO-07.png": "53cec1847e",
"modulo1/img/SP-01.png": "73a976396c",
"modulo1/img/SP-11.png": "19edbfe836",
"modulo1/img/SP-20.png": "f82d47bc9c",
"modulo1/img/SP-23.png": "0a84197318",
"modulo1/img/SP-25.png": "ffa4b2a595",
"modulo1/img/SP-27.png": "7b5dae3bfa",
"modulo1/img/SP-27b.png": "7b5dae3bfa",
"modulo1/img/SP-36.png": "be9e450a11",
"modulo1/img/SP-36b.png": "be9e450a11",
"modulo1/img/SP-38.png": "b611fee2d2",
"modulo1/img/SP-39.png": "177b4faff2",
"modulo1/img/SP-44.png": "232e826071",
"modulo1/img/SP-47.png": "9c93d49ec9",
"modulo1/img/SP-50.png": "3ad99373dc",
"modulo1/img/SP-50b.png": "3ad99373dc",
"modulo1/img/SP-51.png": "901a64d2f0",
"modulo1/img/SP-52.png": "0181fa2853",
"modulo1/img/SP-69.png": "a4710e2dc4",
"modulo1/img/SP-73.png": "5918454a2a",
"modulo1/img/SP-73b.png": "5918454a2a",
"modulo1/img/SP-76.png": "108190e8ea",
"modulo1/img/SP-79.png": "ccf5d443d1",
"modulo1/img/SP-79b.png": "ccf5d443d1",
"modulo1/img/SPO-01.png": "72577944e0",
"modulo1/img/SPO-03.png": "a4baa74922",
"modulo1/img/SR-01.png": "d203dbee03",
"modulo1/img/SR-02.png": "f0d132a62f",
"modulo1/img/SR-03.png": "d32cc8770a",
"modulo1/img/SR-06.png": "76d3f9a86c",
"modulo1/img/SR-17.png": "dd71b285d1",
"modulo1/img/SR-18.png": "ffa248a50f",
"modulo1/img/SR-18A.png": "81d3156a0e",
"modulo1/img/SR-26.png": "3359954055",
"modulo1/img/SR-30.png": "951391ddd3",
"modulo1/img/SR-30b.png": "951391ddd3",
"modulo1/img/SR-31.png": "b63633fc98",
"modulo1/img/SR-32.png": "451878e84a",
"modulo1/img/SR-33.png": "92bd3d4ddf",
"modulo1/img/SR-35.png": "3df6dd1374",
"modulo1/img/SR-42.png": "3fedd8cf46",
"modulo1/img/SR-43.png": "67abbeeeef",
"modulo1/img/SR-44.png": "8ed3e59f77",
"modulo1/img/SR-48.png": "4381a09b68",
"modulo1/img/SR-55.png": "206d952951",
"modulo1/img/SR-59.png": "271bc5af20",
"modulo1/img/SRO-01.png": "ee93794a60",
"modulo1/img/a_camara.jpg": "4d70dccc6c",
"modulo1/img/a_celular.jpg": "3dff34783a",
"modulo1/img/a_cinturon.jpg": "437510107b",
"modulo1/img/a_pasajero.jpg": "dae750f6a4",
"modulo1/img/a_rostro.jpg": "795da9641c",
"modulo1/img/a_somnolencia.jpg": "ca4d526962",
"modulo1/img/accesibilidad.jpg": "92216e415b",
"modulo1/img/agente.jpg": "264efb54a2",
"modulo1/img/alcoholimetria.jpg": "e80551de0f",
"modulo1/img/argus.jpg": "599febd86a",
"modulo1/img/ciclista_foto.jpg": "bbdb1a3e66",
"modulo1/img/conductor_shacman.jpg": "a01d991292",
"modulo1/img/control.jpg": "6d574d3dba",
"modulo1/img/curva25.png": "4e56284a53",
"modulo1/img/dispositivos.jpg": "14d2222562",
"modulo1/img/distancia.jpg": "2569d21322",
"modulo1/img/ev_cabina.jpg": "26128ead5b",
"modulo1/img/ev_celular.jpg": "69fccee5a5",
"modulo1/img/ev_cigarrillo.jpg": "935651163e",
"modulo1/img/ev_ruta_curva.jpg": "c250767d46",
"modulo1/img/ev_somnolencia.jpg": "3acaf323b7",
"modulo1/img/ev_zona_escolar.jpg": "a6c4f2e102",
"modulo1/img/g_si.png": "d7055edb95",
"modulo1/img/g_sp.png": "7b5dae3bfa",
"modulo1/img/g_sr.png": "951391ddd3",
"modulo1/img/g_sro.png": "72577944e0",
"modulo1/img/ic_bici.png": "c176764ddb",
"modulo1/img/ic_camion.png": "bba33e55f2",
"modulo1/img/jornada.jpg": "76c1b397b8",
"modulo1/img/kit.jpg": "582e8f28e9",
"modulo1/img/logo.png": "532a976e66",
"modulo1/img/mantenimiento.jpg": "b8b21959ef",
"modulo1/img/no_estacionar.png": "63811184a8",
"modulo1/img/p1_1.png": "a0e92f118f",
"modulo1/img/p1_2.png": "44e030edc7",
"modulo1/img/p1_3.png": "27bdfbce66",
"modulo1/img/p1_4.png": "5db46af4aa",
"modulo1/img/p1_5.png": "bea1d6d60b",
"modulo1/img/p1_6.png": "c9fdc621c7",
"modulo1/img/p1_7.png": "cd5769b69b",
"modulo1/img/p2_1.png": "b7d7f863b9",
"modulo1/img/p2_2.png": "fa03e06080",
"modulo1/img/p2_3.png": "fd0f323c41",
"modulo1/img/p2_4.png": "36c67bf01c",
"modulo1/img/p2_5.png": "4cff0b4673",
"modulo1/img/p2_6.png": "d28c3ccb79",
"modulo1/img/p2_7.png": "c71480c502",
"modulo1/img/pas_foto.jpg": "2be723ea28",
"modulo1/img/pil_infra.png": "02f94a5c86",
"modulo1/img/pil_usu.png": "a0b49712ee",
"modulo1/img/pil_veh.png": "61109a98ac",
"modulo1/img/pil_vel.png": "e63f26c42c",
"modulo1/img/portada_flota.jpg": "b0c9a93ec2",
"modulo1/img/pr.png": "84253bb357",
"modulo1/img/pr_foto.jpg": "9d11bd95ec",
"modulo1/img/puntos_ciegos.jpg": "8564e7f4fc",
"modulo1/img/puntos_ciegos_2.jpg": "bec78f5de2",
"modulo1/img/rampa_esquema.png": "dbe1b4f9dd",
"modulo1/img/rampa_foto.jpg": "bddbedaae1",
"modulo1/img/restriccion_puente.jpg": "91ac4e1286",
"modulo1/img/runt.jpg": "b4e742debd",
"modulo1/img/sostenible.jpg": "a7b671c2f7",
"modulo1/img/tipos_via.jpg": "fbf4b7ff43",
"modulo1/img/tm_trailer.jpg": "caa4100013",
"modulo1/img/v_bici.png": "2eef4edaa4",
"modulo1/img/v_carro.png": "9b27156f6a",
"modulo1/img/v_moto.png": "cd6853f96d",
"modulo1/img/v_peaton.png": "161826785a",
"modulo1/img/vision_cero.jpg": "e2e94f397e",
"modulo1/index.html": "1b90092ec2",
"modulo1/nucleo1/index.html": "7955a8bf37",
"modulo1/nucleo2/index.html": "3c89a44532",
"modulo1/nucleo3/index.html": "29ca5acbeb",
"modulo1/qr_modulo1.png": "202a1ee15c",
"modulo1/video/ev1_rostro_fuera.jpg": "77c75ed798",
"modulo1/video/ev1_rostro_fuera.mp4": "3234901971",
"modulo1/video/ev2_adelanto_doble_linea.jpg": "b01bda90ec",
"modulo1/video/ev2_adelanto_doble_linea.mp4": "07c9a63c00",
"modulo1/video/ev3_celular.jpg": "897e845df1",
"modulo1/video/ev3_celular.mp4": "f22def5054",
"modulo1/video/ev4_somnolencia.jpg": "33e7341a83",
"modulo1/video/ev4_somnolencia.mp4": "1507264eae",
"modulo1/video/ev5_adelanto_curva.jpg": "7eed469f1a",
"modulo1/video/ev5_adelanto_curva.mp4": "1d20fa4321",
"modulo1/video/rampa_emergencia.jpg": "1daf227652",
"modulo1/video/rampa_emergencia.mp4": "d4e8e79905",
"modulo2/img/kit_botiquin.jpg": "2c6c7a6f95",
"modulo2/img/kit_cruceta.jpg": "175a0f10c1",
"modulo2/img/kit_extintor.jpg": "9da2d4c4bf",
"modulo2/img/kit_gato.jpg": "b8a5a10f35",
"modulo2/img/kit_herramientas.jpg": "3132871ce2",
"modulo2/img/kit_linterna.jpg": "3826badd3b",
"modulo2/img/kit_repuesto.jpg": "ac349aadda",
"modulo2/img/kit_senales.jpg": "81594ebd7a",
"modulo2/img/kit_tacos.jpg": "b89f45d0d6",
"modulo2/img/llanta_AD733.jpg": "a37be20da2",
"modulo2/img/llanta_AD733_c.jpg": "4be10c8b6d",
"modulo2/img/llanta_AT557.jpg": "bd6e92c3d3",
"modulo2/img/llanta_AT557_c.jpg": "4fa16409fa",
"modulo2/img/llanta_CM958.jpg": "60379bff46",
"modulo2/img/llanta_CM958_c.jpg": "bc223e6b68",
"modulo2/img/llanta_CR906.jpg": "64efe6261c",
"modulo2/img/llanta_CR906_c.jpg": "98e3601d0f",
"modulo2/img/llanta_CR926.jpg": "341c0da8f5",
"modulo2/img/llanta_CR926_c.jpg": "c82b5de0ba",
"modulo2/img/llanta_CR976A.jpg": "343ece850f",
"modulo2/img/llanta_CR976A_c.jpg": "a62d6672ff",
"modulo2/img/llanta_MD777.jpg": "ceeb5cc3a6",
"modulo2/img/llanta_MD777_c.jpg": "d5bde9c7c5",
"modulo2/img/pre_carpa.jpg": "816e791286",
"modulo2/img/pre_extintor_lineas.jpg": "a4832e5ae2",
"modulo2/img/pre_filtro.jpg": "c330aa3b33",
"modulo2/img/pre_motor.jpg": "b13a6438ce",
"modulo2/img/pre_purga.jpg": "3d990d29c5",
"modulo2/img/pre_tren_apoyo.jpg": "82e15ce767",
"modulo2/img/pre_unidad.jpg": "cd833cbf8b",
"modulo2/img/qr_iceberg.png": "c7c6d723f4",
"modulo2/img/qr_tocancipa.png": "3e82580ee1",
"modulo2/kit/index.html": "ddb84b7059",
"modulo2/llantas/index.html": "e4626c4376",
"modulo2/preoperacional/index.html": "eb62781cfd",
"modulo3/acople/index.html": "a8e1fa9c23",
"modulo3/assets/fuller.js": "78ba2d18a6",
"modulo3/assets/tablero.js": "e763633c23",
"modulo3/cabina/index.html": "77ab8239c5",
"modulo3/img/acople_infografia.jpg": "26ffac36b8",
"modulo3/img/caja_con_dir.jpg": "a985e93e4b",
"modulo3/img/caja_sin_dir.jpg": "e1270e2b57",
"modulo3/img/cintas_splt.jpg": "563851b305",
"modulo3/img/eje_dir_pulsador.jpg": "849a8932f8",
"modulo3/img/ejes_vacio.jpg": "d164590a92",
"modulo3/img/fuller_palanca.jpg": "58ebe91482",
"modulo3/img/fuller_selector.jpg": "cf9c3395c4",
"modulo3/img/mecanismo_quinta_rueda.gif": "264e2b7691",
"modulo3/img/qr_abajo.jpg": "03b8baa71f",
"modulo3/img/qr_abajo_numerada.jpg": "ec6aa8563d",
"modulo3/img/qr_numerada.jpg": "734cb9f2e9",
"modulo3/img/qr_placa.jpg": "390e6812e6",
"modulo3/img/s100.jpg": "7aea30bd60",
"modulo3/img/s102.jpg": "a41dee2505",
"modulo3/img/s103.jpg": "a438186faa",
"modulo3/img/s104.jpg": "6431269e61",
"modulo3/img/s121.jpg": "a6c3ecadc7",
"modulo3/img/s122.jpg": "b9c5a75743",
"modulo3/img/s123.jpg": "5dbbc67e9e",
"modulo3/img/s124.jpg": "afe4dc33dc",
"modulo3/img/s125.jpg": "b7da0c626e",
"modulo3/img/s126.jpg": "8acfd6580d",
"modulo3/img/s127.jpg": "eb017f2155",
"modulo3/img/s128.jpg": "2131a842fd",
"modulo3/img/s129.jpg": "4501e2fe3b",
"modulo3/img/s130.jpg": "67db5be545",
"modulo3/img/s131.jpg": "67e2754cb6",
"modulo3/img/s134.jpg": "b3f65a4f59",
"modulo3/img/s135.jpg": "89b9ac794a",
"modulo3/img/s136.jpg": "256ded55fa",
"modulo3/img/s137.jpg": "921a65dfd3",
"modulo3/img/s139.jpg": "1285c43f66",
"modulo3/img/s141.jpg": "ec6dcbf71b",
"modulo3/img/s145.jpg": "080e7b3ecf",
"modulo3/img/s146.jpg": "f530a7555b",
"modulo3/img/s149.jpg": "2a013dd18b",
"modulo3/img/s150.jpg": "a447e60475",
"modulo3/img/s156.jpg": "fbd59eabaf",
"modulo3/img/s157.jpg": "39a96da660",
"modulo3/img/s158.jpg": "96963ebf45",
"modulo3/img/s160.jpg": "a27a2fc5ac",
"modulo3/img/s161.jpg": "dbe6f77aaf",
"modulo3/img/s165.jpg": "02326765fd",
"modulo3/img/s166.jpg": "ddf6d64d63",
"modulo3/img/s167.jpg": "092d3b1329",
"modulo3/img/s168.jpg": "1f8a798e7f",
"modulo3/img/s169.jpg": "b231972655",
"modulo3/img/s170.jpg": "c07f07ea37",
"modulo3/img/t/abs.png": "47d4eb502d",
"modulo3/img/t/aceite.png": "9b7f6bda0b",
"modulo3/img/t/adblue.png": "f3af3da9fa",
"modulo3/img/t/agua_combustible.png": "89936fa0c2",
"modulo3/img/t/aire.png": "a86ac076dd",
"modulo3/img/t/antiniebla.png": "1c6b762287",
"modulo3/img/t/asr.png": "9a4b0e9860",
"modulo3/img/t/bateria.png": "e698b0f54f",
"modulo3/img/t/cabina.png": "c711f392bf",
"modulo3/img/t/cinturon.png": "2230939fb2",
"modulo3/img/t/combustible.png": "c86b803f82",
"modulo3/img/t/crucero.png": "c267118959",
"modulo3/img/t/diferencial.png": "1b9a16b5e2",
"modulo3/img/t/direccionales.png": "60dc1ebce2",
"modulo3/img/t/diurnas.png": "471358853c",
"modulo3/img/t/dpf.png": "dee0928f67",
"modulo3/img/t/edc.png": "7f4b6d6635",
"modulo3/img/t/falla_retardador.png": "2102273912",
"modulo3/img/t/falla_transmision.png": "af28dd580a",
"modulo3/img/t/filtro_aire.png": "d786fa9cf5",
"modulo3/img/t/freno_disco.png": "09645be8e5",
"modulo3/img/t/freno_escape.png": "5f5f66b184",
"modulo3/img/t/freno_parqueo.png": "41cdf313a6",
"modulo3/img/t/inmovilizador.png": "da92b0e3fc",
"modulo3/img/t/luces_altas.png": "3a7cbd6f59",
"modulo3/img/t/luces_bajas.png": "2d92307274",
"modulo3/img/t/mantenimiento.png": "217c5fcf79",
"modulo3/img/t/motor.png": "27274ce523",
"modulo3/img/t/motor_frio.png": "2902761df9",
"modulo3/img/t/neumaticos.png": "5485a6a64b",
"modulo3/img/t/nivel_refrigerante.png": "72996000d8",
"modulo3/img/t/precalentamiento.png": "fb50859403",
"modulo3/img/t/puerta.png": "7e52c724e5",
"modulo3/img/t/retardador.png": "4415e22d89",
"modulo3/img/t/stop.png": "09048f127e",
"modulo3/img/t/temp_refrigerante.png": "8ee5dc42da",
"modulo3/img/t/temp_transmision.png": "da213e0445",
"modulo3/img/tren_dentro.jpg": "24b842a0ba",
"modulo3/img/tren_pata.jpg": "5aa8e2bdde",
"modulo3/manejo/index.html": "d8166f4fdb",
"modulo3/video/acople.jpg": "2e4cc218d3",
"modulo3/video/acople.mp4": "3c556f185d",
"modulo3/video/ejes_elevables.jpg": "9f7939eb20",
"modulo3/video/ejes_elevables.mp4": "77468bac19",
"panel/index.html": "d457aeb4c3",
"panel/lib/qrcode.js": "4c79be1679",
"panel/lib/xlsx-mini.js": "4344200358",
"plan-padrino/assets/padrino.css": "319f818e31",
"plan-padrino/compromiso/index.html": "9ac001612e",
"plan-padrino/img/apoyos.png": "3790615bf0",
"plan-padrino/img/autorizacion.png": "1a10d40934",
"plan-padrino/img/bahias_3d.jpg": "f739273f81",
"plan-padrino/img/camion.png": "2acf901b56",
"plan-padrino/img/candado.png": "023a4ec6ad",
"plan-padrino/img/candado_abierto.png": "293028d301",
"plan-padrino/img/celular.png": "6038c58256",
"plan-padrino/img/cinco_metros.png": "5f982d63b9",
"plan-padrino/img/cinturon.png": "c457b3ab0a",
"plan-padrino/img/compromiso.png": "b232916273",
"plan-padrino/img/convenciones.jpg": "30e52293ad",
"plan-padrino/img/convenciones_puntos.jpg": "e42dd5a6df",
"plan-padrino/img/descanso.png": "61ecb67a6b",
"plan-padrino/img/encabezado_hoja.png": "2496070889",
"plan-padrino/img/entrega_llaves.png": "6289093032",
"plan-padrino/img/epp.png": "afa316ec5b",
"plan-padrino/img/escudo.png": "18f1ef5aca",
"plan-padrino/img/ev_acto_condicion.jpg": "53f2e4cd82",
"plan-padrino/img/ev_bahias_2_6.jpg": "77936c0379",
"plan-padrino/img/ev_bahias_7_12.jpg": "d217b9f50b",
"plan-padrino/img/ev_verificacion.jpg": "9cbe3d4379",
"plan-padrino/img/llave.png": "f00f36b268",
"plan-padrino/img/pare.png": "d19f8e016e",
"plan-padrino/img/peatones.png": "375f42a477",
"plan-padrino/img/plano.png": "0f09e5675c",
"plan-padrino/img/plano_trafico.jpg": "5cfbfac749",
"plan-padrino/img/posicionar.png": "13d1e61113",
"plan-padrino/img/pregunta.png": "b269e7688d",
"plan-padrino/img/protocolo_original.jpg": "34a474abea",
"plan-padrino/img/protocolos.png": "3064a80818",
"plan-padrino/img/reporte.png": "8860062675",
"plan-padrino/img/retiro_mampara.png": "204f5ae941",
"plan-padrino/img/reversa.png": "98dbaedd91",
"plan-padrino/img/revision360.png": "0a09be9735",
"plan-padrino/img/talanquera.png": "6ce447d3e5",
"plan-padrino/img/trabaruedas.png": "a11272d5cb",
"plan-padrino/img/trafico.png": "ef4bcfa4bc",
"plan-padrino/img/velocidad.png": "bbf9832d83",
"plan-padrino/img/zona_bodega_antigua.jpg": "da660e725d",
"plan-padrino/img/zona_bodega_nueva.jpg": "7c6791c7e3",
"plan-padrino/img/zona_entrada.jpg": "6b05e57e3d",
"plan-padrino/img/zona_porteria_logistica.jpg": "964c4a3f97",
"plan-padrino/index.html": "f4a05673dd",
"plan-padrino/par/index.html": "3ce3b250ea",
"plan-padrino/plan-trafico/index.html": "721a659587",
"plan-padrino/que-harias/index.html": "6bf3edb37c",
"plan-padrino/redbox-inmovilizar/index.html": "b903140eff",
"plan-padrino/redbox-liberar/index.html": "957a14f23f",
"plan-padrino/reglas-oro/index.html": "fbe931a451",
"plan-padrino/reversa/index.html": "321043c694",
"plan-padrino/talanqueras/index.html": "e8d1b56e96",
"plan-padrino/tocancipa/index.html": "1faf3fc690"
};            // ruta relativa → huella del contenido
const CACHE = 'academia-' + VERSION;
const BASE = new URL('./', self.location).pathname;   // /iceberg-proyecto/
const keyOf = (p) => BASE + p + '?__h=' + FILES[p];

function rutaDe(url) {
  const u = new URL(url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(BASE)) return null;
  let p = decodeURIComponent(u.pathname.slice(BASE.length));
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return Object.prototype.hasOwnProperty.call(FILES, p) ? p : null;
}
async function avisar(msg) {
  const cs = await self.clients.matchAll({ includeUncontrolled: true });
  cs.forEach(c => c.postMessage(msg));
}
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const lista = Object.keys(FILES);
    // primero lo liviano, al final los videos
    lista.sort((a, b) => (/\.(mp4|webm)$/.test(a) ? 1 : 0) - (/\.(mp4|webm)$/.test(b) ? 1 : 0));
    let hechos = 0, fallos = 0;
    const cola = lista.slice();
    async function trabajador() {
      while (cola.length) {
        const p = cola.shift(), k = keyOf(p);
        try {
          let r = await caches.match(k);                 // ya estaba en una versión anterior: se reutiliza
          if (!r) {
            r = await fetch(BASE + p, { cache: 'reload' });
            if (!r.ok) throw new Error(r.status);
          }
          await cache.put(k, r);
        } catch (err) { fallos++; }
        hechos++;
        if (hechos % 5 === 0 || hechos === lista.length) avisar({ tipo: 'progreso', hechos, total: lista.length, fallos, version: VERSION });
      }
    }
    await Promise.all([trabajador(), trabajador(), trabajador(), trabajador()]);
    if (!self.registration.active) self.skipWaiting();   // primera instalación: se activa de una vez
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('academia-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
    avisar({ tipo: 'activa', version: VERSION });
  })());
});
self.addEventListener('message', (e) => {
  if (e.data === 'ACTUALIZAR') self.skipWaiting();
  if (e.data === 'VERSION' && e.source) e.source.postMessage({ tipo: 'version', version: VERSION });
});
async function conRango(req, res) {
  const rango = req.headers.get('range');
  if (!rango) return res;
  const buf = await res.arrayBuffer(), total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rango) || [];
  let ini = m[1] ? parseInt(m[1], 10) : 0, fin = m[2] ? parseInt(m[2], 10) : total - 1;
  if (!m[1] && m[2]) { ini = total - parseInt(m[2], 10); fin = total - 1; }
  fin = Math.min(fin, total - 1);
  return new Response(buf.slice(ini, fin + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${ini}-${fin}/${total}`,
    'Content-Length': String(fin - ini + 1), 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Material de formularios (infografías en Drive y portadas de YouTube): se guarda al verlo para usar sin señal
  const h = new URL(req.url).hostname;
  if (h === 'lh3.googleusercontent.com' || h === 'i.ytimg.com') {
    e.respondWith((async () => {
      const c = await caches.open('material-academia');
      const r = await c.match(req.url);
      if (r) return r;
      try { const n = await fetch(req); if (n.ok || n.type === 'opaque') c.put(req.url, n.clone()); return n; }
      catch (err) { return new Response('', { status: 504 }); }
    })());
    return;
  }
  const p = rutaDe(req.url);
  if (!p) return;                                     // fuera de la Academia: red normal
  e.respondWith((async () => {
    const k = keyOf(p);
    let r = await caches.match(k);
    if (!r) {
      try {
        r = await fetch(BASE + p);
        if (r.ok) { const c = await caches.open(CACHE); c.put(k, r.clone()); }
      } catch (err) {
        return new Response('<h1 style="font-family:sans-serif">Sin señal</h1><p style="font-family:sans-serif">Esta página aún no está guardada en el equipo. Ábrela una vez con señal.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
    }
    return conRango(req, r);
  })());
});
// Envío en segundo plano (Android/Chrome): evaluaciones guardadas en IndexedDB
function idb() {
  return new Promise((ok, mal) => { const r = indexedDB.open('academia', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('cola', { keyPath: 'id' });
    r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
}
async function enviarCola() {
  const db = await idb();
  const items = await new Promise((ok) => { const t = db.transaction('cola').objectStore('cola').getAll(); t.onsuccess = () => ok(t.result || []); });
  for (const it of items) {
    try {
      const r = await fetch(it._url, { method: 'POST', body: JSON.stringify(it.datos) });
      const j = await r.json();
      if (j && j.ok) await new Promise((ok) => { const t = db.transaction('cola', 'readwrite'); t.objectStore('cola').delete(it.id); t.oncomplete = ok; });
    } catch (err) { throw err; }                      // sin señal: el sistema reintenta luego
  }
}
self.addEventListener('sync', (e) => { if (e.tag === 'envios-academia') e.waitUntil(enviarCola()); });
