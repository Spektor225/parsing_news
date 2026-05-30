import { type TypeCreate } from './documentations/create.decorator'

import { applyDecorators, HttpStatus, HttpCode, Post } from '@nestjs/common'

import { Create } from './documentations/create.decorator';







export function ApiCreate( url: string | undefined, option:TypeCreate ) 
{
    return applyDecorators(


        Post( url )
        ,
        HttpCode(HttpStatus.CREATED)
        ,
        Create( option )


    )
}


