import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('Xpense CRUD API')
    .setDescription('Documentação interativa da API de despesas')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      tagsSorter: (a: string, b: string) => {
        const order = ['Healthcheck', 'Usuário', 'Autenticação', 'Despesas'];
        return order.indexOf(a) - order.indexOf(b);
      },
    },
  });

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
