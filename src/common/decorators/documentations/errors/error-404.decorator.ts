import { applyDecorators } from '@nestjs/common';
import { ApiProperty, ApiNotFoundResponse } from '@nestjs/swagger';





export type TypeError404 =
{
    description_error_404?: string | null
}





export function Error404( { description_error_404=null }:TypeError404 = {} ) 
{
    return applyDecorators(


        ApiNotFoundResponse(
            {
                description: description_error_404 ?? 'Нет записи',
                type: NotFoundResponseDto
            }
        )


    )
}





class NotFoundResponseDto
{
        @ApiProperty(
            {
                description: 'Подробное описание ошибки',
                example: "Запись не найдена"
            }
        )
        message: string[]


        @ApiProperty(
            {
                description: 'Краткое название ошибки',
                example: 'Not Found'
            }
        )
        error: string


        @ApiProperty(
            {
                description: 'Код ошибки',
                example: 404
            }
        )
        statusCode: number
}


