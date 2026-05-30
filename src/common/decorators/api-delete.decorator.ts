import { type TypeDelete } from './documentations/delete.decorator';

import { applyDecorators, HttpStatus, HttpCode, Delete } from '@nestjs/common';

import { Delete as DocDelete } from './documentations/delete.decorator';






export function ApiDelete( url: string | undefined, options:TypeDelete ) 
{
    return applyDecorators(


        Delete( url )
        ,
        HttpCode(HttpStatus.OK)
        ,
        DocDelete( options )


    )
}


