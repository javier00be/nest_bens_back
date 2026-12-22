export interface Review {
  id?: number;
  productoId: number;
  clienteId: number;
  calificacion: number;
  comentario: string;
  cliente?: {
    id: number;
    nombre: string;
    apellido: string;
  };
  createdAt?: Date;
  updatedAt?: Date;
}
