/* DATOS QUE CAMBIAN: este es el único archivo a editar para la Unidad Tarifaria y las fechas.
   Lo leen la portada, "Valores y tasas" y "Vencimientos".

   - ut: una línea por trimestre. Mientras no haya valor oficial, dejar valor: null
     (el sitio avisa que está en revisión en vez de mostrar un valor viejo).
   - fechas: el sitio las ordena, cuenta los días y pasa solas las vencidas a "Fechas ya cumplidas".
   - Fechas en formato AAAA-MM-DD. Los importes van con punto decimal y sin separador de miles. */
window.CUNDARI_DATOS = {
  revisado: '2026-12-24',

  ut: [
    { nombre: '1.er trimestre 2026 (ene-mar)', desde: '2026-01-01', hasta: '2026-03-31', valor: 807.23, norma: 'Resolución 4/SSHA/2025', fuente: 'https://boletinoficial.buenosaires.gob.ar/normativaba/norma/832052' },
    { nombre: '2.º trimestre 2026 (abr-jun)', desde: '2026-04-01', hasta: '2026-06-30', valor: 858.32, norma: 'Resolución 1/SSHA/2026', fuente: 'https://boletinoficial.buenosaires.gob.ar/normativaba/norma/846224' },
    { nombre: '3.er trimestre 2026 (jul-sep)', desde: '2026-07-01', hasta: '2026-09-30', valor: 906.12, norma: 'Resolución 2/SSHA/2026', fuente: 'https://boletinoficial.buenosaires.gob.ar/normativaba/norma/862241' },
    { nombre: '4.º trimestre 2026 (oct-dic)', desde: '2026-10-01', hasta: '2026-12-31', valor: 984.77, norma: 'Resolución 3/SSHA/2026', fuente: 'https://boletinoficial.buenosaires.gob.ar/normativaba/norma/878618' },
    { nombre: '1.er trimestre 2027 (ene-mar)', desde: '2027-01-01', hasta: '2027-03-31', valor: null, norma: 'Página de la Unidad Tarifaria', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria' }
  ],

  fechas: [
    { dia: '2026-09-15', organismo: 'PBA', titulo: 'Acreditar seguro y depósito en garantía', detalle: 'Fecha límite para acreditar el seguro de responsabilidad civil y el depósito en garantía vigentes.', fuente: 'https://www.mseg.gba.gov.ar/areas/dirprovsegpriv/index.html', fuenteNombre: 'Aviso de la Dirección Provincial' },
    { dia: '2026-12-10', organismo: 'PBA', titulo: 'Presentaciones solo en pendrive', detalle: 'La Provincia dejó de recibir papel: la documentación se entrega en PDF, en un pendrive.', fuente: 'https://www.mseg.gba.gov.ar/areas/dirprovsegpriv/index.html', fuenteNombre: 'Aviso de la Dirección Provincial' },
    { dia: '2027-01-01', organismo: 'CABA', titulo: 'Nueva Ley Arancelaria y nuevo valor de la UT', detalle: 'Empieza a regir la Ley 7021. También cambia la base anual para calcular el seguro de responsabilidad civil.', fuente: 'https://boletinoficial.buenosaires.gob.ar/normativaba/norma/891840', fuenteNombre: 'Ley 7021' },
    { dia: '2027-04-01', organismo: 'CABA', titulo: 'Cambia el valor de la UT', detalle: 'Las tasas de la Ciudad se calculan con el valor del segundo trimestre.', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria', fuenteNombre: 'Página de la Unidad Tarifaria' },
    { dia: '2027-07-01', organismo: 'CABA', titulo: 'Cambia el valor de la UT', detalle: 'Las tasas de la Ciudad se calculan con el valor del tercer trimestre.', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria', fuenteNombre: 'Página de la Unidad Tarifaria' },
    { dia: '2027-10-01', organismo: 'CABA', titulo: 'Cambia el valor de la UT', detalle: 'Las tasas de la Ciudad se calculan con el valor del cuarto trimestre.', fuente: 'https://buenosaires.gob.ar/haciendayfinanzas/unidad-tarifaria', fuenteNombre: 'Página de la Unidad Tarifaria' }
  ]
};
