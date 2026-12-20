export interface VideoItem {
  src?: string; // p. ej. "/videos/session-01.mp4" cuando exista el asset real
  webm?: string;
  poster?: string;
  title: string;
  label: string; // texto del placeholder mientras no hay src
}

export const heroVideo: VideoItem = {
  src: '/hero.mp4',
  poster: '/hero-poster.webp',
  title: 'Profe andando en skatepark',
  label: '[ video loop: profe andando\nen skatepark ]',
};

export interface GaleriaVideo extends VideoItem {
  youtube: string;
  cat: string;
  ratio: string; // aspect-ratio CSS, ej. "4/3"
  orden: number; // posición en la grilla combinada con las fotos
  ocultoEnMovil?: boolean;
}

// Se ocultan en móvil para que la grilla de 2 columnas no quede tan larga.
const ocultosEnMovil = ['IKEEv-lLFi8', '6NSYXm5-09g'];

// Títulos tomados de YouTube; se usan como texto alternativo de las miniaturas.
const videosProfe = [
  { id: 'o1U5XIiSXaE', title: 'Pola y Pedal: Sebastián Gómez, raw' },
  { id: 'K1RGNhwFgf4', title: 'BMX freestyle en la Terminal del Sur, Medellín, con Sebastián Gómez y Omar Calderón' },
  { id: 'mdAZXiEeAIU', title: 'Sebastián Gómez en Campo Loco' },
  { id: 'mGFWu0u-0wM', title: 'Mutanty Bike Co: Sebastián, welcome to the family' },
  { id: 'ONQVXhG8tU0', title: 'Mutanty: skatepark de Itagüí y Clap' },
  { id: '-6PGoqZUJko', title: 'Guatapé secret spot' },
  { id: 'WzawR0SY2k0', title: 'Sebastián Gómez: CommunityBmx x ProperBikeco' },
  { id: 'zh8Lnew8sfs', title: 'Sesión de BMX en Marinilla' },
  { id: 'IKEEv-lLFi8', title: 'Edit de BMX en el skatepark del Estadio, Medellín' },
  { id: '6NSYXm5-09g', title: 'Mutanty Bike Co: Bogotá trip 2022' },
];

export const galeriaVideos: GaleriaVideo[] = videosProfe.map(({ id, title }, index) => ({
  orden: [1, 4, 5, 7, 10, 11, 12, 13, 14, 15][index],
  cat: 'PROFE',
  ratio: '4/3',
  title,
  label: `Video: ${title}`,
  youtube: `https://www.youtube.com/watch?v=${id}`,
  poster: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  ocultoEnMovil: ocultosEnMovil.includes(id),
}));
