import { Controller, Query, Body } from '@nestjs/common';
import { NewsService } from './news.service';

import { ApiCreate } from 'src/common/decorators/api-create.decorator';
import { ApiUpdate } from 'src/common/decorators/api-update.decorator';
import { ApiGetAll } from 'src/common/decorators/api-get-all.decorator';

import { CreateNewsDto } from './dto/CreateNewsDto'
import { UpdateNewsDto } from './dto/UpdateNewsDto'
import { GetNewsDto } from './dto/GetNewsDto'

import { NewsEntity } from './entities/news.entity';
import { SuccessCreateNewsEntity, SuccessUpdateNewsEntity } from './entities/success.entity';



@Controller('news')
export class NewsController 
{
    constructor(private readonly newsService: NewsService) {}



    @ApiCreate( 'add_news',
        {
            description_code_201: 'Новость добавленна',
            type_code_201: SuccessCreateNewsEntity,
            api_operation_summary: "Добавление новой не обогащенной новости",
            api_operation_description: "Добавляет новую не обогащенную новость"
        }
    )
    async create_news( @Query() dto: CreateNewsDto ) 
    {
        return await this.newsService.create_news(dto)
    }



    @ApiUpdate( undefined,
        {
            description_code_200: 'Новости обогощены',
            type_code_200: SuccessUpdateNewsEntity,
            api_operation_summary: "Обогащение новостей",
            api_operation_description: "Обогащает новость или массив новостей, работает уже с существующими в базе ссылками на новости"
        }
    )
    async update_news( @Body() dto: UpdateNewsDto ) 
    {
        return await this.newsService.update_news(dto)
    }



    @ApiGetAll( undefined,
        {
            description_code_200: 'Новость найдена',
            type_code_200: NewsEntity,
            api_operation_summary: "Найти новость",
            api_operation_description: "Ищет новость по указанным параметрам, возвращает только обогащенные новости"
        }
    )
    async find_news( @Query() dto: GetNewsDto )
    {
        return await this.newsService.find_news(dto)
    }
}


