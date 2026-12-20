import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const env = app.get(ConfigService);
  const isProduction = env.get<string>('NODE_ENV') === 'production';
  const port = Number(env.get<string>('PORT') ?? '3000');
  const host =
    env.get<string>('APP_HOST') ?? (isProduction ? '0.0.0.0' : '127.0.0.1');
  const frontendOrigin = env.get<string>('FRONTEND_ORIGIN')?.trim();

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT harus berupa bilangan bulat antara 1 dan 65535.');
  }
  if (isProduction && !frontendOrigin) {
    throw new Error('FRONTEND_ORIGIN wajib diisi pada production.');
  }

  const origin = frontendOrigin ? new URL(frontendOrigin) : null;
  if (
    origin &&
    (!['http:', 'https:'].includes(origin.protocol) ||
      (frontendOrigin !== origin.origin &&
        frontendOrigin !== origin.origin + '/'))
  ) {
    throw new Error('FRONTEND_ORIGIN harus berupa origin HTTP(S) tanpa path.');
  }

  app.enableShutdownHooks();
  app.use(helmet());
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: origin
      ? [origin.origin]
      : ['http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const config = new DocumentBuilder()
    .setTitle('AI SkillHub API')
    .setDescription(
      'CRUD Skill dengan PostgreSQL. Klik Try it out untuk menguji endpoint.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config), {
    swaggerOptions: { defaultModelsExpandDepth: -1 },
  });
  await app.listen(port, host);
}
void bootstrap();
