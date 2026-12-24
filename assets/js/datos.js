/* DATOS QUE CAMBIAN: este es el único archivo a editar para la Unidad Tarifaria y las fechas.
   Lo leen la portada, "Valores y tasas" (con la calculadora) y "Vencimientos".

   - ut: una línea por trimestre. El sitio muestra solo la vigente. Mientras no haya valor oficial, dejar valor: null
     (el sitio avisa que está en revisión en vez de mostrar un valor viejo).
   - fechas: el sitio las ordena, cuenta los días y pasa solas las vencidas a "Fechas ya cumplidas".
   - Fechas en formato AAAA-MM-DD. Los importes van con punto decimal y sin separador de miles. */
window.CUNDARI_DATOS = {
  revisado: '2026-12-24',

  ut: [
    { nombre: '4.º trimestre 2026 (oct-dic)', desde: '2026-10-01', hasta: '2026-12-31', valor: 984.77, norma: 'Resolución 3/SSHA/2026', fuente: 'https://static.buenosaires.gob.ar/sites/default/files/2026-10/RS-2026-42479525-GCABA-SSHA.pdf' },
    { nombre: '1.er trimestre 2027 (ene-mar)', desde: '2027-01-01', hasta: '2027-03-31', valor: null, norma: 'Página de la Unidad Tarifaria', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria' }
  ],

  fechas: [
    { dia: '2026-09-15', organismo: 'PBA', titulo: 'Acreditar seguro y depósito en garantía', detalle: 'Fecha límite para acreditar el seguro de responsabilidad civil y el depósito en garantía vigentes.', fuente: 'https://www.mseg.gba.gov.ar/areas/dirprovsegpriv/index.html', fuenteNombre: 'Aviso de la Dirección Provincial' },
    { dia: '2026-12-10', organismo: 'PBA', titulo: 'Presentaciones solo en pendrive', detalle: 'La Provincia dejó de recibir papel: se entrega un pendrive con los PDF y los listados en Excel.', fuente: 'https://www.mseg.gba.gov.ar/areas/dirprovsegpriv/index.html', fuenteNombre: 'Aviso de la Dirección Provincial' },
    { dia: '2027-01-01', organismo: 'CABA', titulo: 'Nueva Ley Arancelaria y nuevo valor de la UT', detalle: 'Empieza a regir la Ley 7021. También cambia la base anual para calcular el seguro de responsabilidad civil.', fuente: 'https://boletinoficial.buenosaires.gob.ar/normativaba/norma/891840', fuenteNombre: 'Ley 7021' },
    { dia: '2027-04-01', organismo: 'CABA', titulo: 'Cambia el valor de la UT', detalle: 'Las tasas de la Ciudad se calculan con el valor del segundo trimestre.', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria', fuenteNombre: 'Página de la Unidad Tarifaria' },
    { dia: '2027-07-01', organismo: 'CABA', titulo: 'Cambia el valor de la UT', detalle: 'Las tasas de la Ciudad se calculan con el valor del tercer trimestre.', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria', fuenteNombre: 'Página de la Unidad Tarifaria' },
    { dia: '2027-10-01', organismo: 'CABA', titulo: 'Cambia el valor de la UT', detalle: 'Las tasas de la Ciudad se calculan con el valor del cuarto trimestre.', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria', fuenteNombre: 'Página de la Unidad Tarifaria' }
  ]
};
