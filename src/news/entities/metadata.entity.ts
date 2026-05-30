// metadata.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';



export class MetadataEntity
{
    @ApiProperty({ description: 'UUID версии 7', example: '0194f3a2-8f3a-7a2a-8f3a-2a8f3a7a2a8f' })
    uuid: string;

    @ApiPropertyOptional({ description: 'Название сайта', example: 'Пример сайта' })
    site_name?: string;

    @ApiPropertyOptional({ description: 'Язык', example: 'ru' })
    language?: string;

    @ApiPropertyOptional({ description: 'Тип страницы', example: 'article' })
    page_type?: string;

    @ApiProperty({ description: 'Качество извлечения (0..1)', example: 0.95 })
    extraction_quality: number;
}


