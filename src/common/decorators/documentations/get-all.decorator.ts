import { Type, applyDecorators } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';

import { Error500 } from './errors/error-500.decorator';





export type TypeGetAll = 
{
    description_code_200?: string
    type_code_200?: Type<unknown> | Function | [Function] | string

    api_operation_summary?: string
    api_operation_description?: string
}





export function GetAll( { description_code_200, type_code_200, api_operation_summary, api_operation_description }:TypeGetAll = {} ) 
{
    return applyDecorators(


        ApiOkResponse(
            { 
                description: description_code_200 ?? 'Все записи получены',
                type: type_code_200
            }
        )
        ,
        Error500()
        ,
        ApiOperation(
            {
                summary: api_operation_summary ?? "Получить все записи",
                description: api_operation_description ?? "Получить все записи из базы данных"
            }
        )


    )
}


