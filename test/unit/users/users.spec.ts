import * as bcrypt from 'bcrypt';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { ROLES_KEY } from '../../../src/common/decorators/roles.decorator';
import { UsersService } from '../../../src/modules/users/application/users.service';
import { UpdateUserDto } from '../../../src/modules/users/infrastructure/http/dto/update-user.dto';
import { UsersController } from '../../../src/modules/users/infrastructure/http/users.controller';

describe('Usuarios', () => {
  it('cifra la contraseña al editarla', async () => {
    const repo = { update: jest.fn().mockResolvedValue({}) };
    await new UsersService(repo as never).update(1, { password: 'nueva1234' });
    const guardada = repo.update.mock.calls[0][1].password;
    expect(guardada).not.toBe('nueva1234');
    expect(await bcrypt.compare('nueva1234', guardada)).toBe(true);
  });

  it('no toca la contraseña si no se envía', async () => {
    const repo = { update: jest.fn().mockResolvedValue({}) };
    await new UsersService(repo as never).update(1, { correo: 'a@b.co' });
    expect(repo.update).toHaveBeenCalledWith(1, { correo: 'a@b.co' });
  });

  it('solo un administrador accede a la gestión de usuarios', () => {
    expect(Reflect.getMetadata(ROLES_KEY, UsersController)).toEqual([
      'ADMINISTRADOR',
    ]);
  });

  it('rechaza un rol inventado', () => {
    expect(
      validateSync(plainToInstance(UpdateUserDto, { rol: 'JEFE' })),
    ).toHaveLength(1);
  });
});
