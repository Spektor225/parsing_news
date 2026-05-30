import { IsOptional, IsUUID, IsString, IsArray, IsUrl, ArrayUnique } from "class-validator";
import { Transform } from "class-transformer";
import { ApiPropertyOptional } from "@nestjs/swagger";



export class GetNewsDto 
{
    @IsOptional()
    @IsUUID('7', { message: 'Не корректный UUID версии 7 новости' })
    @ApiPropertyOptional(
        {
            description: 'UUID новости',
            example: 'UUID'
        }
    )
    uuid?: string



    @IsOptional()
    @IsUrl({}, { message: 'Некорректный формат URL' })
    @ApiPropertyOptional(
        {
            description: 'URL сайта',
            example: 'https://realty.ria.ru/20260528/mvideo-2095288990.html',
        }
    )
    url?: string;



    @IsOptional()
    @Transform(
        ({ value }) => 
        {
            if (!value) return undefined;
            if (Array.isArray(value)) return value;
            return [value];
        }
    )
    @IsArray({ message: 'Категории должны быть массивом строк' })
    @IsString({ each: true, message: 'Каждая категория должна быть строкой' })
    @ArrayUnique({ message: 'Категории не должны повторяться' })
    @ApiPropertyOptional({
        description: 'Список категорий новости',
        example: ['технологии', 'финансы'],
        type: [String],
    })
    categories?: string[];



    @IsOptional()
    @Transform(
        ({ value }) => 
        {
            if (!value) return undefined;
            if (Array.isArray(value)) return value;
            return [value];
        }
    )
    @IsArray({ message: 'Теги должны быть массивом строк' })
    @IsString({ each: true, message: 'Каждый тег должен быть строкой' })
    @ArrayUnique({ message: 'Теги не должны повторяться' })
    @ApiPropertyOptional({
        description: 'Список тегов новости',
        example: ['важное', 'эксклюзив'],
        type: [String],
    })
    tags?: string[];
}


