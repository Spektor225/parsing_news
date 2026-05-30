import { ApiProperty } from "@nestjs/swagger";



export class SuccessCreateNewsEntity
{
    @ApiProperty({description: 'UUID новости', example: 'UUID'})
    uuid: string;

    @ApiProperty({description: 'URL сайта', example: 'https://realty.ria.ru/20260528/mvideo-2095288990.html'})
    url: string;
}



export class SuccessUpdateNewsEntity
{
    @ApiProperty({ description: 'Статус', example: 'OK' })
    success: string;

    @ApiProperty({ description: 'Текст ошибки', example: 'Новости обогащены' })
    error_text: string;
}


