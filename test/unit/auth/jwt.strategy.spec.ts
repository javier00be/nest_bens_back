import { JwtStrategy } from '../../../src/modules/auth/infrastructure/strategies/jwt.strategy';

const setup = (usuario: object | null) => {
  process.env.JWT_SECRET ??= 'solo-tests';
  return new JwtStrategy({
    usuario: { findUnique: jest.fn().mockResolvedValue(usuario) },
  } as never);
};
const vendedor = {
  id: 2,
  correo: 'v@b.co',
  rol: 'VENDEDOR',
  cliente: { id: 9 },
};

describe('JwtStrategy.validate()', () => {
  it('acepta la sesión si el rol no cambió', async () => {
    await expect(
      setup(vendedor).validate({ sub: 2, rol: 'VENDEDOR' }),
    ).resolves.toEqual({
      userId: 2,
      correo: 'v@b.co',
      rol: 'VENDEDOR',
      clienteId: 9,
    });
  });

  it('rechaza la sesión si al usuario le cambiaron el rol', async () => {
    await expect(
      setup(vendedor).validate({ sub: 2, rol: 'ADMINISTRADOR' }),
    ).rejects.toThrow('ya no es válida');
  });

  it('rechaza la sesión de una cuenta eliminada', async () => {
    await expect(
      setup(null).validate({ sub: 2, rol: 'VENDEDOR' }),
    ).rejects.toThrow('ya no es válida');
  });
});
