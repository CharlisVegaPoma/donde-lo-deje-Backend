// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as path from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Prefijo global para todas las rutas
  app.setGlobalPrefix('api');

  // Habilitar CORS para Flutter
  app.enableCors();

  // Validación global de DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  // Servir archivos estáticos (fotos) desde la carpeta uploads
  app.useStaticAssets(path.join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // Aumentar límite de tamaño para recibir fotos en base64 temporalmente
  app.useBodyParser('json', { limit: '10mb' });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  // console.log(`🚀 Servidor corriendo en: http://localhost:${port}/api`);
}
bootstrap();