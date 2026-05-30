import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'

import { AppModule } from './app.module'

import { setupSwagger } from './config/swagger.config'

import { AllPrismaError } from './common/filters/all-prisma-error.filter';



async function bootstrap() 
{
    const app = await NestFactory.create(AppModule)


    setupSwagger(app)


    app.useGlobalPipes( new ValidationPipe() )

    app.useGlobalFilters( new AllPrismaError() )


    await app.listen(process.env.PORT ?? 3000)
}
bootstrap();


