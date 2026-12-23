import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET!,
    });
  }

  /** El rol se comprueba en la base: si cambió o la cuenta ya no existe, la sesión deja de valer. */
  async validate(payload: { sub: number; rol: string }) {
    const user = await this.prisma.usuario.findUnique({
      where: { id: payload.sub },
      select: {
        id: true,
        correo: true,
        rol: true,
        cliente: { select: { id: true } },
      },
    });
    if (!user || user.rol !== payload.rol) {
      throw new UnauthorizedException(
        'Tu sesión ya no es válida. Vuelve a iniciar sesión.',
      );
    }
    return {
      userId: user.id,
      correo: user.correo,
      rol: user.rol,
      clienteId: user.cliente?.id ?? null,
    };
  }
}
