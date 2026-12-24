/**
 * Los oficios de la portada. ÚNICO sitio que hay que tocar para poner, quitar u ordenar uno:
 * borra su bloque y desaparece de la página; no hay que cambiar nada más.
 *
 * - `available`: true = se puede hacer hoy con la versión publicada; false = llega con la próxima (NEXT_VERSION).
 * - `modules`: los módulos con los que se trabaja (se enseñan debajo del texto).
 * - Imágenes: public/assets/web/<id>.webp (ordenador, 1,86:1) y <id>-m.webp (móvil, 1,45:1).
 * - Icono: public/assets/web/icons/<id>.svg.
 */
export type Text = { es: string; en: string };

export interface Trade {
  id: string;
  available: boolean;
  color: string;
  name: Text;
  text: Text;
  modules: string[];
  /** Qué se ve en la captura, para quien no la ve. */
  alt: Text;
}

export const TRADES: Trade[] = [
  {
    id: 'celebration',
    available: true,
    color: '#FF8FC4',
    name: { es: 'Bodas y celebraciones', en: 'Weddings and celebrations' },
    text: {
      es: 'Abre la carpeta de la sesión: elige las buenas, las iguala y prepara la entrega. Tú retocas las que quieras. Con la 1.01.0, además, su espacio propio con cronología y álbum.',
      en: 'Open the session folder: it picks the good ones, matches them and gets the delivery ready. You retouch the ones you want. With 1.01.0, it also gets its own space with a timeline and album.',
    },
    modules: ['Events', 'Studio', 'Edits'],
    alt: { es: 'Studio revelando una foto de unas alianzas sobre una flor blanca', en: 'Studio developing a photo of wedding rings on a white flower' },
  },
  {
    id: 'portrait',
    available: true,
    color: '#FFC2A1',
    name: { es: 'Retrato', en: 'Portrait' },
    text: {
      es: 'Limpia la piel, da luz a los ojos y cuida el fondo, por capas y sin tocar tu foto original. Con la 1.01.0, además, su espacio propio con selección y niveles de retoque.',
      en: 'Clean up skin, brighten eyes and take care of the background, in layers and without touching your original. With 1.01.0, it also gets its own space with photo selection and retouching levels.',
    },
    modules: ['Events', 'Studio', 'Edits'],
    alt: { es: 'Edits con el retoque de retrato abierto sobre un busto de escayola', en: 'Edits with portrait retouching open on a plaster bust' },
  },
  {
    id: 'sports',
    available: true,
    color: '#FFA64D',
    name: { es: 'Deporte', en: 'Sports' },
    text: {
      es: 'Aparta las movidas y las repetidas de cada ráfaga y encuadra la jugada. Con la 1.01.0, además, su espacio propio con clubes, equipos y deportistas.',
      en: 'It sets aside blurry and repeated shots from each burst and frames the action. With 1.01.0, it also gets its own space with clubs, teams and athletes.',
    },
    modules: ['Events', 'Studio', 'Edits'],
    alt: { es: 'Studio revelando la foto de un balón de baloncesto sobre el parqué', en: 'Studio developing a photo of a basketball on a wooden court' },
  },
  {
    id: 'nightlife',
    available: true,
    color: '#C9A2FF',
    name: { es: 'Noche y conciertos', en: 'Nightlife and concerts' },
    text: {
      es: 'Iguala una noche entera de luces difíciles y dale el mismo estilo a todas las fotos. Con la 1.01.0, además, su espacio propio con eventos y artistas.',
      en: 'Match a whole night of difficult lighting and give every photo the same style. With 1.01.0, it also gets its own space with events and artists.',
    },
    modules: ['Events', 'Studio', 'Edits'],
    alt: { es: 'Studio revelando la foto de un escenario vacío con focos de colores', en: 'Studio developing a photo of an empty stage with coloured spotlights' },
  },
  {
    id: 'product',
    available: false,
    color: '#8FB8FF',
    name: { es: 'Producto', en: 'Product' },
    text: {
      es: 'Recorta el producto, ponlo en una escena con su sombra y saca las fotos a la medida de cada tienda.',
      en: 'Cut out the product, place it in a scene with its own shadow and export photos sized for each store.',
    },
    modules: ['Studio', 'Edits', 'Flow'],
    alt: { es: 'Un frasco de sérum recortado sobre un fondo de estudio gris', en: 'A serum bottle cut out on a grey studio background' },
  },
  {
    id: 'real-estate',
    available: false,
    color: '#7FE3B0',
    name: { es: 'Inmobiliaria', en: 'Real estate' },
    text: {
      es: 'Endereza las paredes, equilibra la luz de las ventanas y monta la ficha del piso con datos comprobados.',
      en: 'Straighten walls, balance the light from the windows and build the property sheet with verified facts.',
    },
    modules: ['Studio', 'Edits', 'Flow'],
    alt: { es: 'La ficha de un piso de ejemplo, con sus datos y su hoja para imprimir', en: 'A sample property sheet with its facts and a printable page' },
  },
  {
    id: 'brand',
    available: false,
    color: '#B7A0FF',
    name: { es: 'Marca y diseño gráfico', en: 'Branding and graphic design' },
    text: {
      es: 'Guarda logotipos, colores y letras una sola vez y úsalos en tarjetas, carteles y redes. El manual de marca sale solo.',
      en: 'Save logos, colours and fonts once and use them on cards, posters and social media. The brand manual builds itself.',
    },
    modules: ['Graphics', 'Vector', 'Flow'],
    alt: { es: 'Los logotipos de una cafetería inventada, con sus versiones', en: 'The logos of a made-up café, with their variations' },
  },
  {
    id: 'illustration',
    available: false,
    color: '#FFD36B',
    name: { es: 'Ilustración', en: 'Illustration' },
    text: {
      es: 'Empieza por un personaje ya montado o por la hoja en blanco, cámbialo a tu gusto y llévalo a 3D si lo necesitas.',
      en: 'Start from a ready-made character or a blank page, change it your way and take it to 3D if you need to.',
    },
    modules: ['Vector', 'Sculpt'],
    alt: { es: 'Personajes dibujados entre los que elegir para empezar', en: 'Drawn characters to choose from as a starting point' },
  },
  {
    id: 'tattoo',
    available: false,
    color: '#FF9C9C',
    name: { es: 'Tatuaje', en: 'Tattoo' },
    text: {
      es: 'Prueba el diseño sobre un cuerpo en 3D, a su tamaño real, y prepara la hoja para el stencil.',
      en: 'Try the design on a 3D body at its real size, and prepare the stencil sheet.',
    },
    modules: ['Vector', 'Graphics'],
    alt: { es: 'Una flor de loto probada sobre un brazo en 3D', en: 'A lotus flower tried on a 3D arm' },
  },
  {
    id: 'dtf',
    available: false,
    color: '#FF9F7A',
    name: { es: 'Estampación textil', en: 'Garment printing' },
    text: {
      es: 'Coloca los diseños en la plancha a su tamaño, con la tinta blanca preparada, y mira cuánto film vas a gastar.',
      en: 'Lay out designs on the sheet at real size, with the white ink ready, and see how much film you will use.',
    },
    modules: ['Fashion', 'Graphics'],
    alt: { es: 'Una plancha con estampados repartidos para ahorrar film', en: 'A sheet with prints arranged to save film' },
  },
  {
    id: 'signage',
    available: false,
    color: '#7FE0E6',
    name: { es: 'Rotulación', en: 'Signage' },
    text: {
      es: 'Diseña la furgoneta cara a cara, enséñala en 3D a tu cliente y prepara los paños para el taller.',
      en: 'Design the van side by side, show it to your client in 3D and prepare the panels for the workshop.',
    },
    modules: ['Graphics', 'Vector', 'Flow'],
    alt: { es: 'Una furgoneta rotulada de una empresa inventada, vista en 3D', en: 'A van with the graphics of a made-up company, seen in 3D' },
  },
  {
    id: 'engraving',
    available: false,
    color: '#E8C08A',
    name: { es: 'Grabado láser', en: 'Laser engraving' },
    text: {
      es: 'Prepara el dibujo a la medida de la pieza y mira cómo quedará y cuánto tardará antes de encender el láser.',
      en: 'Fit the drawing to the piece and see how it will look and how long it will take before turning on the laser.',
    },
    modules: ['Vector'],
    alt: { es: 'Vista previa de un logotipo grabado en una tabla de madera', en: 'Preview of a logo engraved on a wooden board' },
  },
  {
    id: 'print3d',
    available: false,
    color: '#B8E86B',
    name: { es: 'Impresión 3D', en: '3D printing' },
    text: {
      es: 'Revisa las piezas, repártelas en la bandeja y mira el material, el coste y el tiempo calculados.',
      en: 'Check your parts, arrange them on the build plate and see the estimated material, cost and time.',
    },
    modules: ['Forms', 'Sculpt'],
    alt: { es: 'Una bandeja con un robot, dos torres de ajedrez y varios anillos', en: 'A build plate with a robot, two chess rooks and several rings' },
  },
  {
    id: 'jewelry',
    available: false,
    color: '#8FEFFF',
    name: { es: 'Joyería', en: 'Jewelry' },
    text: {
      es: 'Diseña el anillo, comprueba que se puede fundir, mira el peso y el coste y dale al taller todo lo que necesita.',
      en: 'Design the ring, check it can be cast, see weight and cost, and hand your workshop everything it needs.',
    },
    modules: ['Forms', 'Sculpt', 'Render'],
    alt: { es: 'El mismo anillo en varios metales y piedras, en 3D', en: 'The same ring in several metals and stones, in 3D' },
  },
];
