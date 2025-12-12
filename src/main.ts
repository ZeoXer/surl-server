import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.enableCors({
    origin: 'https://surl.home.zeoxer.com',
    methods: 'GET,POST,OPTIONS',
  });
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap()
  .then(() => {
    console.log('Application is running on port', process.env.PORT ?? 3000);
  })
  .catch((err) => {
    console.error('Error starting application:', err);
  });
