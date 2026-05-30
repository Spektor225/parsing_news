import { type TypeUpdate } from './documentations/update.decorator';

import { applyDecorators, HttpStatus, HttpCode, Patch } from '@nestjs/common';

import { Update } from './documentations/update.decorator';





export function ApiUpdate( url: string | undefined, options:TypeUpdate ) 
{
    return applyDecorators(


        Patch( url )
        ,
        HttpCode(HttpStatus.OK)
        ,
        Update( options )


    )
}


