import { applyDecorators } from '@nestjs/common';
import { ApiProperty, ApiInternalServerErrorResponse } from '@nestjs/swagger';





export function Error500() 
{
    return applyDecorators(


        ApiInternalServerErrorResponse(
            {
                description: 'Непредвиденная ошибка сервера',
                type: InternalServerErrorResponse
            }
        )


    )
}





class InternalServerErrorResponse
{
        @ApiProperty(
            {
                description: 'Код ошибки',
                example: 500
            }
        )
        statusCode: number


        @ApiProperty(
            {
                description: 'Описание ошибки',
                example: "Произошла непредвиденная ошибка сервера, попробуйте ещё раз"
            }
        )
        message: string
}


