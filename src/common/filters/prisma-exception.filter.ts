import { ArgumentsHost, Catch, HttpStatus } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from '@prisma/client';
import type { Response } from 'express';

const RESPUESTAS: Record<string, { status: HttpStatus; message: string }> = {
  P2002: {
    status: HttpStatus.CONFLICT,
    message: 'Ya existe un registro con esos datos.',
  },
  P2003: {
    status: HttpStatus.CONFLICT,
    message:
      'La operación no es posible: hay registros relacionados o un dato indicado no existe.',
  },
  P2025: {
    status: HttpStatus.NOT_FOUND,
    message: 'El registro no existe.',
  },
  P2034: {
    status: HttpStatus.CONFLICT,
    message:
      'Otra operación modificó estos datos a la vez. Inténtalo de nuevo.',
  },
};

/** Convierte los errores conocidos de Prisma en respuestas claras en vez de un 500. */
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter extends BaseExceptionFilter {
  catch(error: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const respuesta = RESPUESTAS[error.code];
    if (!respuesta) return super.catch(error, host);

    host
      .switchToHttp()
      .getResponse<Response>()
      .status(respuesta.status)
      .json({ statusCode: respuesta.status, message: respuesta.message });
  }
}
