/** CARRUSEL: el carrusel grande del inicio. FRANJA: las franjas promocionales a pantalla completa. */
export const BANNER_UBICACIONES = ['CARRUSEL', 'FRANJA'] as const;
export type BannerUbicacion = (typeof BANNER_UBICACIONES)[number];
