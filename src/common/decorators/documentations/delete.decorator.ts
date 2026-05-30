import { type TypeError400 } from './errors/error-400.decorator';
import { type TypeError404 } from './errors/error-404.decorator';

import { Type, applyDecorators } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';

import { Error400 } from './errors/error-400.decorator';
import { Error404 } from './errors/error-404.decorator';
import { Error500 } from './errors/error-500.decorator';





export type TypeDelete = TypeError400 & TypeError404 &
{
    description_code_200?: string
    type_code_200?: Type<unknown> | Function | [Function] | string

    api_operation_summary?: string
    api_operation_description?: string
}





export function Delete( { description_code_200, type_code_200, api_operation_summary, api_operation_description, description_error_400, description_error_404 }:TypeDelete = {} ) 
{
    return applyDecorators(


        ApiOkResponse(
            { 
                description: description_code_200 ?? 'Запись удалена',
                type: type_code_200
            }
        )
        ,
        Error400(
            {
                description_error_400
            }
        )
        ,
        Error404(
            {
                description_error_404
            }
        )
        ,
        Error500()
        ,
        ApiOperation(
            {
                summary: api_operation_summary ?? "Удалить запись",
                description: api_operation_description ?? "Удалить запись из базы данных"
            }
        )
        ,


    )
}


