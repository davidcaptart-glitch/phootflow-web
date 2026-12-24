import type { Text } from './trades';

/** Los módulos, por grupos. `available`: está en la versión publicada; si no, llega con la próxima. */
export interface Module {
  id: string;
  name: string;
  available: boolean;
  text: Text;
}

export interface ModuleGroup {
  title: Text;
  /** public/assets/web/<image>.webp y <image>-m.webp */
  image: string;
  size: [number, number];
  mobileSize: [number, number];
  alt: Text;
  modules: Module[];
}

export const MODULE_GROUPS: ModuleGroup[] = [
  {
    title: { es: 'Foto', en: 'Photo' },
    image: 'mod-foto',
    size: [1200, 717],
    mobileSize: [650, 400],
    alt: { es: 'Events con una sesión de ejemplo ya analizada', en: 'Events with a sample session already analysed' },
    modules: [
      { id: 'events', name: 'Events', available: true, text: { es: 'Edita sola una sesión entera: elige las buenas, las iguala y deja la entrega hecha.', en: 'Edits a whole session on its own: picks the good ones, matches them and leaves the delivery ready.' } },
      { id: 'studio', name: 'Studio', available: true, text: { es: 'Revela una foto con calma: luz, color, encuadre y estilo.', en: 'Develop a photo at your own pace: light, colour, framing and style.' } },
      { id: 'edits', name: 'Edits', available: true, text: { es: 'Retoque por capas: quita, pinta, recorta y mezcla.', en: 'Retouching in layers: remove, paint, crop and blend.' } },
    ],
  },
  {
    title: { es: 'Diseño y producción', en: 'Design and production' },
    image: 'mod-diseno',
    size: [1200, 645],
    mobileSize: [760, 543],
    alt: { es: 'Flow maquetando un catálogo de cosmética de ejemplo', en: 'Flow laying out a sample cosmetics catalogue' },
    modules: [
      { id: 'graphics', name: 'Graphics', available: true, text: { es: 'Invitaciones, carteles, posts y tarjetas, con plantillas.', en: 'Invitations, posters, posts and cards, with templates.' } },
      { id: 'vector', name: 'Vector', available: false, text: { es: 'Logos e ilustraciones nítidos a cualquier tamaño.', en: 'Logos and illustrations that stay sharp at any size.' } },
      { id: 'flow', name: 'Flow', available: false, text: { es: 'Álbumes, catálogos, revistas, lonas y rótulos para imprenta.', en: 'Albums, catalogues, magazines, banners and signs for print.' } },
      { id: 'fashion', name: 'Fashion', available: false, text: { es: 'Tu diseño en una prenda, vista en 3D antes de fabricarla.', en: 'Your design on a garment, seen in 3D before you make it.' } },
    ],
  },
  {
    title: { es: '3D', en: '3D' },
    image: 'mod-3d',
    size: [1200, 667],
    mobileSize: [760, 560],
    alt: { es: 'Sculpt modelando un pequeño duende verde', en: 'Sculpt modelling a small green goblin' },
    modules: [
      { id: 'forms', name: 'Forms', available: false, text: { es: 'Piezas con medidas exactas, para fabricar o imprimir.', en: 'Parts with exact measurements, to manufacture or print.' } },
      { id: 'sculpt', name: 'Sculpt', available: false, text: { es: 'De un dibujo a una figura, con pinceles.', en: 'From a drawing to a figure, with brushes.' } },
      { id: 'render', name: 'Render', available: false, text: { es: 'Imágenes realistas de un objeto 3D, con su luz y sus materiales.', en: 'Realistic images of a 3D object, with its own light and materials.' } },
    ],
  },
];
