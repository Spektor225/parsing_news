import { type TypeGetOne } from './documentations/get-one.decorator';

import { applyDecorators, HttpStatus, HttpCode, Get } from '@nestjs/common';

import { GetOne } from './documentations/get-one.decorator';





export function ApiGetOne( url: string | undefined, options: TypeGetOne ) 
{
    return applyDecorators(


        Get( url )
        ,
        HttpCode( HttpStatus.OK )
        ,
        GetOne( options )


    )
}


