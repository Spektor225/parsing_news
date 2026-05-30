import { type INestApplication } from '@nestjs/common'

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'





export const setupSwagger = (app: INestApplication) => 
{
    // Настройка Swagger
    const config = new DocumentBuilder()
    .setTitle('PARSING NEWS')
    .setDescription('Апи для парсинга новостей')
    .setVersion('1.0.0')
    .setContact("Spektor225", 'https://github.com/Spektor225', 'vadim.job@list.ru')
    .build()



    const document = SwaggerModule.createDocument(app, config)



    SwaggerModule.setup('docs', app, document,
        {
            customSiteTitle: 'API PARSING NEWS',
            
            jsonDocumentUrl: '/swagger_json',
            yamlDocumentUrl: '/swagger_yaml',
        }
    )   // 'api' - путь к документации
}
