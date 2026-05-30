import { type TypeError400 } from './errors/error-400.decorator';

import { Type, applyDecorators } from '@nestjs/common';
import { ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';

import { Error400 } from './errors/error-400.decorator';
import { Error500 } from './errors/error-500.decorator';





export type TypeCreate = TypeError400 &
{
    description_code_201?: string
    type_code_201?: Type<unknown> | Function | [Function] | string

    api_operation_summary?: string
    api_operation_description?: string
}





export function Create( { description_code_201, type_code_201, api_operation_summary, api_operation_description, description_error_400 }:TypeCreate = {} ) 
{
    return applyDecorators(


        ApiCreatedResponse(
            { 
                description: description_code_201 ?? 'Запись создана',
                type: type_code_201
            }
        )
        ,
        Error400(
            {
                description_error_400
            }
        )
        ,
        Error500()
        ,
        ApiOperation(
            {
                summary: api_operation_summary ?? "Создание записи",
                description: api_operation_description ?? "Создаёт новую запись в базе данных"
            }
        )


    )
}


