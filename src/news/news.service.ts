import { Injectable } from '@nestjs/common'

import axios from 'axios'
import { type ExtractResultNapi, extract } from 'trafilatura'

import { PrismaService } from '../prisma/prisma.service'

import { CreateNewsDto } from './dto/CreateNewsDto'
import { UpdateNewsDto } from './dto/UpdateNewsDto'
import { GetNewsDto } from './dto/GetNewsDto'

import { NewsWhereInput } from 'src/generated/prisma/models'





@Injectable()
export class NewsService 
{
    constructor( private readonly prismaService: PrismaService ) {}





    async create_news( dto: CreateNewsDto ) 
    {
        return await this.prismaService.news.create(
                {
                    data: 
                    {
                        url: dto.url,
                        title: dto.title ?? null,
                        announce: dto.announce ?? null,

                        date_publication: dto.date_publication ?? null,
                    },
                    select:
                    {
                        uuid: true,
                        url: true
                    }
                }
            )
    }





    async update_news( dto: UpdateNewsDto ) 
    {
        const success_parsed_url: ExtractResultNapi[] = []



        for( const url of dto.arr_url )
        {
            const string_html: string = await axios.get<string>(url)
            .then( (res) => res.data )
            .catch( 
                () => 
                { 
                    throw new Error('Не удалось получить статью по url: ' + url) 
                } 
            )


            const result: ExtractResultNapi = extract(
                string_html
                , 
                {
                    includeComments: true,
                    includeImages: true,
                    includeLinks: true,
                    includeFormatting: true,
                    // outputMarkdown: true,

                    favorRecall: true,
                    deduplicate: true,

                    url: url,
                    pageType: 'article',
                    useFallbackExtraction: true
                }
            ) as ExtractResultNapi


            success_parsed_url.push( result )
        }



        for( const item of success_parsed_url )
        {
            await this.prismaService.news.update(
                {
                    where: 
                    { 
                        url: item.metadata.url ?? '',
                        is_full: false,
                    }
                    ,
                    data: 
                    {
                        url: item.metadata.url ?? '',
                        title: item.metadata.title ?? null,
                        announce: item.metadata.description ?? null,

                        full_text: item.contentText ?? null,
                        author: item.metadata.author ?? null,

                        summary: item.metadata.description ?? null,
                        comments: item.commentsText ?? null,
                        categories: item.metadata.categories ?? [],
                        tags: item.metadata.tags ?? [],

                        date_publication: item.metadata.date ?? null,

                        is_full: true,


                        images:
                        {
                            createMany:
                            {
                                data: item.images.map(
                                    (image) =>
                                    (
                                        {
                                            url: image.src,
                                            alt: image.alt,
                                            filename: image.filename,
                                            is_main: image.isHero
                                        }
                                    )
                                )
                            }
                        },


                        metadata:
                        {
                            create:
                            {
                                site_name: item.metadata.siteName ?? null,
                                language: item.metadata.language ?? null,
                                page_type: item.metadata.pageType ?? null,
                                extraction_quality: item.extractionQuality,
                            }
                        }
                    }
                }
            )
        }



        return {
            success: "OK",
            error_text: 'Новости обогащены'
        }
    }





    async find_news(dto: GetNewsDto) 
    {
        const where: NewsWhereInput = {};


        if (dto.uuid) 
        {
            where.uuid = dto.uuid;
        }
        if (dto.url) 
        {
            where.url = dto.url;
        }
        if (dto.categories) 
        {
            const categoriesArray = Array.isArray(dto.categories) ? dto.categories : [dto.categories];
            if (categoriesArray.length) 
            {
                where.categories = { hasSome: categoriesArray };
            }
        }
        if (dto.tags) 
        {
            const tagsArray = Array.isArray(dto.tags) ? dto.tags : [dto.tags];
            if (tagsArray.length) 
            {
                where.tags = { hasEvery: tagsArray };
            }
        }


        return this.prismaService.news.findMany(
            {
                where:
                {
                    ...where
                    ,
                    is_full: true
                }
                ,
                omit:
                {
                    id: true,
                    is_full: true,
                    is_block: true,
                    block_description: true,
                    date_create: true,
                    date_update: true
                }
                ,
                include:
                {
                    images:
                    {
                        omit:
                        {
                            id: true,
                            news_id: true,
                            date_create: true,
                            date_update: true
                        }
                    }
                    ,
                    metadata:
                    {
                        omit:
                        {
                            id: true,
                            news_id: true,
                            date_create: true,
                            date_update: true
                        }
                    }
                }
            }
        )
    }
}


