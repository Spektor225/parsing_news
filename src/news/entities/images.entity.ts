// images.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';



export class ImagesEntity
{
    @ApiProperty({ description: 'UUID версии 7', example: '0194f3a2-8f3a-7a2a-8f3a-2a8f3a7a2a8f' })
    uuid: string;

    @ApiProperty({ description: 'ID новости', example: 42 })
    news_id: bigint;

    @ApiProperty({ description: 'URL изображения', example: 'https://example.com/image.jpg' })
    url: string;

    @ApiPropertyOptional({ description: 'ALT-текст', example: 'Описание изображения' })

    alt?: string;

    @ApiPropertyOptional({ description: 'Имя файла', example: 'image.jpg' })
    filename?: string;

    @ApiPropertyOptional({ description: 'Главное изображение?', default: false })
    is_main?: boolean;
}


