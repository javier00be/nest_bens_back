import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Controller, Get, Patch, Param, ParseIntPipe, Request } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@ApiTags('Notifications')
@ApiBearerAuth()
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @ApiOperation({ summary: 'Listar notificaciones del usuario autenticado' })
  @Get()
  findMine(@Request() req) {
    return this.notificationsService.findMine(req.user.userId);
  }

  @ApiOperation({ summary: 'Marcar notificación como leída' })
  @Patch(':id/read')
  markAsRead(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.notificationsService.markAsRead(id, req.user.userId);
  }

  @ApiOperation({ summary: 'Marcar todas las notificaciones como leídas' })
  @Patch('read-all')
  markAllAsRead(@Request() req) {
    return this.notificationsService.markAllAsRead(req.user.userId);
  }
}
