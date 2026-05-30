import { type TypeError400 } from './errors/error-400.decorator';
import { type TypeError404 } from './errors/error-404.decorator';

import { Type, applyDecorators } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';

import { Error400 } from './errors/error-400.decorator';
import { Error404 } from './errors/error-404.decorator';
import { Error500 } from './errors/error-500.decorator';





export type TypeUpdate = TypeError400 & TypeError404 &
{
    description_code_200?: string
    type_code_200?: Type<unknown> | Function | [Function] | string

    api_operation_summary?: string
    api_operation_description?: string
}





export function Update( { description_code_200, type_code_200, api_operation_summary, api_operation_description, description_error_400, description_error_404 }:TypeUpdate = {} ) 
{
    return applyDecorators(


        ApiOkResponse(
            { 
                description: description_code_200 ?? 'Запись обновленна',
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
                summary: api_operation_summary ?? "Обновить запись",
                description: api_operation_description ?? "Обновить запись в базе данных"
            }
        )
        ,


    )
}


