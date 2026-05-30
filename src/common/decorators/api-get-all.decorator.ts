import { type TypeGetAll } from './documentations/get-all.decorator';

import { applyDecorators, HttpStatus, HttpCode, Get } from '@nestjs/common';

import { GetAll } from './documentations/get-all.decorator';





export function ApiGetAll( url: string | undefined, option: TypeGetAll = {} ) 
{
    return applyDecorators(


        Get( url )
        ,
        HttpCode(HttpStatus.OK)
        ,
        GetAll( option )


    )
}


