import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const port = 3001;
  await app.listen(port);

  Logger.log(`QA Interview API running on http://localhost:${port}`, 'Bootstrap');
  Logger.log(`Endpoints:`, 'Bootstrap');
  Logger.log(`  GET    /health`, 'Bootstrap');
  Logger.log(`  POST   /users/seed         body: { email, password }`, 'Bootstrap');
  Logger.log(`  DELETE /users/cleanup/:id`, 'Bootstrap');
  Logger.log(`  GET    /users              (list all seeded users)`, 'Bootstrap');
}

bootstrap();
