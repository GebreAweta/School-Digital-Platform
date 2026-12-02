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
  const allowedOrigins = process.env.ALLOWED_ORIGINS || process.env.CORS_ALLOWED_ORIGINS;
  app.enableCors({
    origin: allowedOrigins ? allowedOrigins.split(',') : '*',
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
    .addTag('Students', 'Student admission, profile management, and confidential PII masking')
    .addTag('Parents', 'Parent profiles, student custody links, and parent portal')
    .addTag('Teachers', 'Faculty management, subject allocations, and homeroom assignments')
    .addTag('Academics', 'Grade levels (9-12), sections, subjects, and student enrollments')
    .addTag('Attendance', 'Daily homeroom and period roll-call with absence analytics')
    .addTag('Timetable', 'Weekly period scheduling matrix with collision prevention')
    .addTag('Assessments & Homework', 'Quizzes, homework, mid and final exams with mark locking')
    .addTag('Finance & Payments', 'Tuition schedules, invoices, cash receipts, and Telebirr gateway')
    .addTag('Library Management', 'Book catalog, ISBN indexing, physical copies, and borrowing circulation')
    .addTag('Announcements & Notifications', 'School-wide and targeted role announcements, in-app notifications')
    .addTag('Transport Management', 'Bus fleet, driver records, routes, and student passenger assignments')
    .addTag('Documents & Certificates', 'Tamper-evident student IDs, completion certificates, and verification')
    .addTag('AI Educational Assistant', 'Socratic Ethiopian curriculum tutor, MoE lesson plans, and parent summaries')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);
  logger.log(`EduNexus Ethiopia Backend API running on port ${port} with base path /api/v1`);
  logger.log(`Swagger documentation available at http://localhost:${port}/docs`);
}

bootstrap();
