import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    console.log('Starting NestJS application...');
    const app = await NestFactory.create(AppModule);
    console.log('AppModule created successfully');
    
    app.setGlobalPrefix('api');
    console.log('Global prefix set to "api"');
    
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: false,
        forbidNonWhitelisted: false,
        transformOptions: {
          enableImplicitConversion: true,
        },
      }),
    );
    console.log('ValidationPipe configured');
    
    const config = new DocumentBuilder()
      .setTitle('Network Traffic Blocker API')
      .setDescription('REST API for managing network devices and traffic blocking rules')
      .setVersion('1.0')
      .addTag('networks', 'Network management endpoints')
      .addTag('devices', 'Device management endpoints')
      .addTag('rules', 'Blocking rule management endpoints')
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
    console.log('Swagger documentation configured');
    
    app.enableCors({
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      credentials: true,
    });
    console.log('CORS enabled');

    const port = process.env.PORT || 3000;
    console.log(`Attempting to listen on port ${port}...`);
    await app.listen(port);
    console.log(`✓ Application is running on: http://localhost:${port}`);
    console.log(`✓ Swagger documentation: http://localhost:${port}/api/docs`);
  } catch (error) {
    console.error('❌ Error starting application:', error);
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    process.exit(1);
  }
}

bootstrap().catch((error) => {
  console.error('❌ Bootstrap failed:', error);
  if (error instanceof Error) {
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
  }
  process.exit(1);
});
