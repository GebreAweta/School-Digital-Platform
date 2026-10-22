import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('EduNexusBootstrap');
  const app = await NestFactory.create(AppModule);

  // Global API route prefix
  app.setGlobalPrefix('api/v1');

  // Strict request validation and sanitization (Mass assignment protection)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Enable CORS with secure defaults
  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
    credentials: true,
  });

  // Swagger OpenAPI documentation
  const config = new DocumentBuilder()
    .setTitle('EduNexus Ethiopia API')
    .setDescription(
      'Secondary & Preparatory School Digital Management Platform API (Grades 9–12)',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Schools', 'Multi-tenant school, campus, and academic calendar management')
    .addTag('Users', 'Staff, student, and role administration with tenant isolation')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);
  logger.log(`EduNexus Ethiopia Backend API running on port ${port} with base path /api/v1`);
  logger.log(`Swagger documentation available at http://localhost:${port}/docs`);
}

bootstrap();
