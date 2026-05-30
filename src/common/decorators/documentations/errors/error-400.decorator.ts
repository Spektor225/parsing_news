import { applyDecorators } from '@nestjs/common';
import { ApiProperty, ApiBadRequestResponse } from '@nestjs/swagger';





export type TypeError400 =
{
    description_error_400?: string | null
}





export function Error400( { description_error_400=null }:TypeError400 = {} ) 
{
    return applyDecorators(


        ApiBadRequestResponse(
            {
                description: description_error_400 ?? 'Некорректные входные данные',
                type: BadRequestResponseDto
            }
        )


    )
}





class BadRequestResponseDto
{
        @ApiProperty(
            {
                description: 'Массив ошибок валидации',
                example: 
                [
                    "Описание ошибки валидации",
                    "Описание ошибки валидации"
                ]
            }
        )
        message: string[]


        @ApiProperty(
            {
                description: 'Краткое название ошибки',
                example: 'Bad Request'
            }
        )
        error: string


        @ApiProperty(
            {
                description: 'Код ошибки',
                example: 400
            }
        )
        statusCode: number
}


