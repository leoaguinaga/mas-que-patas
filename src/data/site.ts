// Datos de Más que Patas para la propuesta de FoxCode.
// REAL = tomado de Google Maps (17/12/2026).
// EJEMPLO = inventado para presentar la idea. Confirmar con la veterinaria antes de publicar.

export const site = {
  name: 'Más que Patas',
  legalName: 'Clínica Veterinaria Más que Patas', // REAL (Google Maps)
  address: 'Los Cerezos 110, Chiclayo', // REAL
  reference: 'La casa de la puerta roja', // REAL (fotos de Google Maps)
  phone: '993 553 969', // REAL
  phoneHref: 'tel:+51993553969',
  // Es el número publicado en Google Maps. Confirmar que también es su WhatsApp.
  whatsapp: '51993553969',
  rating: 4.7, // REAL
  reviews: 70, // REAL
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Veterinaria+Mas+que+patas+Los+Cerezos+110+Chiclayo',
  mapsEmbed: 'https://maps.google.com/maps?q=Los%20Cerezos%20110%20Chiclayo&z=16&output=embed',
  facebook: 'https://www.facebook.com/', // EJEMPLO: poner la URL real
  instagram: 'https://www.instagram.com/', // EJEMPLO
};

// EJEMPLO. En Google Maps tiene horario partido y abre la tarde a las 4:30 p. m.
export const hours = {
  lines: [
    { days: 'Lunes a sábado', time: '9:00 a. m. – 1:00 p. m. y 4:30 – 8:30 p. m.' },
    { days: 'Domingo', time: '9:00 a. m. – 1:00 p. m.' },
  ],
  // Para la línea del día (hora de Lima). Minutos desde medianoche. day: 0 = domingo.
  shifts: {
    0: [[540, 780]],
    1: [[540, 780], [990, 1230]],
    2: [[540, 780], [990, 1230]],
    3: [[540, 780], [990, 1230]],
    4: [[540, 780], [990, 1230]],
    5: [[540, 780], [990, 1230]],
    6: [[540, 780], [990, 1230]],
  } as Record<number, [number, number][]>,
};

export const services = [
  { icon: 'heart', color: 'cobalt', title: 'Consulta', text: 'Revisamos a tu mascota con calma y te explicamos todo.' },
  { icon: 'syringe', color: 'red', title: 'Vacunas y desparasitación', text: 'Su calendario al día, con recordatorio por WhatsApp.' },
  { icon: 'scissors', color: 'yellow', title: 'Grooming canino', text: 'Baño, corte y uñas con productos suaves para su piel.' },
  { icon: 'flask', color: 'cobalt', title: 'Baño medicado', text: 'Para alergias, hongos o piel sensible, según indicación.' },
];

// EJEMPLO: pasos del servicio de grooming canino.
export const groomingDay = [
  { time: 'Llegada', text: 'Lo recibimos, revisamos su piel y te preguntamos cómo lo quieres.' },
  { time: 'Baño', text: 'Agua tibia y champú según su tipo de pelo.' },
  { time: 'Secado y corte', text: 'Secado sin apuro y corte a tu gusto o según su raza.' },
  { time: 'Detalles', text: 'Uñas, oídos y su pañuelito del día.' },
  { time: 'Te avisamos', text: 'Te escribimos por WhatsApp con una foto cuando está listo.' },
];

// EJEMPLO: precios de grooming canino por tamaño, en soles.
export const plans = [
  { name: 'Baño', note: 'Baño, secado, uñas y oídos', prices: { Pequeño: 35, Mediano: 45, Grande: 60 } },
  { name: 'Baño y corte', note: 'Todo lo del baño más corte a tu gusto', prices: { Pequeño: 50, Mediano: 65, Grande: 85 }, featured: true },
  { name: 'Baño medicado', note: 'Con champú indicado por el veterinario', prices: { Pequeño: 45, Mediano: 55, Grande: 70 } },
];

// EJEMPLO: precios de clínica.
export const clinicPrices = [
  { item: 'Consulta', price: 'S/ 40' },
  { item: 'Vacunas (según tipo)', price: 'desde S/ 40' },
  { item: 'Desparasitación', price: 'desde S/ 20' },
];

// EJEMPLO: nombres de mascotas que aparecen en publicaciones públicas del negocio.
// Las fotos de la propuesta son generadas; con el cliente se usan sus fotos reales, con permiso de los dueños.
export const pets = [
  { name: 'Toto', img: '/images/consentido-toto.webp', rot: '-rotate-3' },
  { name: 'Dulce', img: '/images/consentido-dulce.webp', rot: 'rotate-2' },
  { name: 'Peter', img: '/images/consentido-peter.webp', rot: '-rotate-1' },
  { name: 'Berlyn', img: '/images/consentido-berlyn.webp', rot: 'rotate-3' },
  { name: 'Punki', img: '/images/consentido-punki.webp', rot: '-rotate-2' },
];

// EJEMPLO: textos de muestra. No son reseñas reales.
export const reviews = [
  { text: 'Lo llevo desde cachorro y siempre lo tratan con cariño. Sale feliz del baño.', author: 'Cliente de ejemplo' },
  { text: 'Me explicaron todo con paciencia y me escribieron para recordarme su vacuna.', author: 'Cliente de ejemplo' },
  { text: 'Queda cerca de casa y la atención es de confianza. Muy recomendado.', author: 'Cliente de ejemplo' },
];

export const faqs = [
  { q: '¿Necesito cita para el grooming canino?', a: 'Sí, te recomendamos reservar por WhatsApp para que no esperes. Las consultas se atienden por orden de llegada.' },
  { q: '¿A qué hora atienden?', a: 'De lunes a sábado en la mañana y en la tarde, con un descanso al mediodía. Los domingos solo en la mañana. Revisa la línea del horario antes de venir.' },
  { q: '¿Atienden gatos?', a: 'Sí, atendemos perros y gatos en consulta y vacunas.' },
  { q: '¿Cómo los encuentro?', a: 'Estamos en Los Cerezos 110. Busca la casa de la puerta roja.' },
];

export function waLink(text: string) {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : site.phoneHref;
}
