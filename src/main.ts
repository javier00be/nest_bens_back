import 'dotenv/config'; // <--- ESTA LÍNEA DEBE SER LA PRIMERA
import { ValidationPipe } from '@nestjs/common';
import { json, urlencoded } from 'express';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  // Sin JWT_SECRET el login firma tokens con un secreto vacío: mejor no arrancar.
  const required = ['DATABASE_URL', 'JWT_SECRET'];
  const missing = required.filter((k) => !process.env[k]);
  if (missing.length) {
    throw new Error(`Faltan variables de entorno: ${missing.join(', ')}`);
  }

  // Desactivar bodyParser por defecto para poder configurarlo manualmente con límites mayores
  const app = await NestFactory.create(AppModule, {
    bodyParser: false,
  });

  // Configurar límites de tamaño para JSON y URLEncoded manualmente
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ limit: '50mb', extended: true }));

  // Prefijo global para todas las rutas (/api)
  app.setGlobalPrefix('api');

  // Habilitar CORS para permitir peticiones del frontend (ej. localhost:5173)
  // CORS_ORIGINS: dominios del front separados por coma (ej. https://bens.pages.dev).
  // Sin la variable se acepta cualquier origen, como en desarrollo.
  const origins = (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  app.enableCors(origins.length ? { origin: origins } : undefined);

  // Habilitar ValidationPipe de manera global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remueve campos no definidos en el DTO
      forbidNonWhitelisted: true, // Lanza error si envían campos que no corresponden
      transform: true, // Transforma los payloads a las instancias de los DTO
    }),
  );

  // Configuración de Swagger (OpenAPI)
  const config = new DocumentBuilder()
    .setTitle('ERP & Ecommerce API')
    .setDescription(
      'Documentación de los endpoints del backend para el ERP y Ecommerce',
    )
    .setVersion('1.0')
    .addBearerAuth() // Soporte para Autenticación con Token (JWT)
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // Mantiene el token después de recargar la página
    },
  });

  // ... resto de tu configuración
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
