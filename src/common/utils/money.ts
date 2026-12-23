/** Redondea a céntimos, evitando errores como 1.005 -> 1.00. */
export const round2 = (n: number): number =>
  Math.round((n + Number.EPSILON) * 100) / 100;
