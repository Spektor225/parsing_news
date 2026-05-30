import { IsString, IsOptional, IsUrl, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'



export class CreateNewsDto 
{
    @ApiProperty({ description: 'URL статьи (уникальный)', example: 'https://realty.ria.ru/20260528/mvideo-2095288990.html' })
    @IsUrl({}, { message: 'Некорректный URL' })
    url: string;

    @ApiPropertyOptional({ description: 'Заголовок', example: 'Заголовок статьи' })
    @IsOptional()
    @IsString()
    title?: string;

    @ApiPropertyOptional({ description: 'Анонс', example: 'Краткое описание...' })
    @IsOptional()
    @IsString()
    announce?: string;

    @ApiPropertyOptional({ description: 'Дата публикации (ISO 8601)', example: '2026-05-30T12:00:00Z' })
    @IsOptional()
    @IsDateString()
    date_publication?: string;
}