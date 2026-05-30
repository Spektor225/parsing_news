import { ImagesEntity } from './images.entity';
import { MetadataEntity } from './metadata.entity';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';



export class NewsEntity 
{
    @ApiProperty({ description: 'UUID версии 7', example: '0194f3a2-8f3a-7a2a-8f3a-2a8f3a7a2a8f' })
    uuid: string;

    @ApiProperty({ description: 'URL статьи', example: 'https://example.com/article' })
    url: string;

    @ApiPropertyOptional({ description: 'Заголовок', example: 'Заголовок статьи' })
    title?: string;

    @ApiPropertyOptional({ description: 'Анонс', example: 'Краткое описание...' })
    announce?: string;

    @ApiPropertyOptional({ description: 'Полный текст', example: 'Полный текст статьи...' })

    full_text?: string;

    @ApiPropertyOptional({ description: 'Автор', example: 'Иван Иванов' })
    author?: string;

    @ApiPropertyOptional({ description: 'Краткое содержание (summary)', example: 'Краткое содержание...' })
    summary?: string;

    @ApiPropertyOptional({ description: 'Комментарии (если есть)', example: 'Комментарии к статье...' })
    comments?: string;

    @ApiPropertyOptional({ description: 'Категории', example: ['технологии', 'финансы'], type: [String] })
    categories?: string[];

    @ApiPropertyOptional({ description: 'Теги', example: ['важное', 'эксклюзив'], type: [String] })
    tags?: string[];

    @ApiPropertyOptional({ description: 'Дата публикации', example: '2026-05-30T12:00:00Z' })
    date_publication?: Date;

    // связи (опционально, для вложенных ответов)
    @ApiPropertyOptional({ description: 'Изображения', type: () => [ImagesEntity] })
    images?: ImagesEntity[];

    @ApiPropertyOptional({ description: 'Метаданные', type: () => MetadataEntity })
    metadata?: MetadataEntity;
}

