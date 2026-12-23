/** Petición ya autenticada: `user` es lo que devuelve JwtStrategy.validate(). */
export interface AuthRequest {
  user: {
    userId: number;
    correo: string;
    rol: string;
    clienteId: number | null;
  };
}
