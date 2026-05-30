import { IsNotEmpty, IsArray, ArrayNotEmpty, IsUrl } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";



export class UpdateNewsDto 
{
    @IsNotEmpty({ message: "Поле arr_url обязательно" }) 
    @IsArray({ message: "arr_url должен быть массивом" })
    @ArrayNotEmpty({ message: "Массив arr_url не может быть пустым" })
    @IsUrl({}, { each: true, message: "Каждый элемент массива должен быть валидным URL" })
    @ApiProperty(
        {
            description: 'Массив URL для массового обогащения',
            example: 
            [
                "https://realty.ria.ru/20260528/mvideo-2095288990.html",
                "https://realty.ria.ru/20260529/zhile-2095267274.html"
            ],
            type: [String],
        }
    )
    arr_url: string[];
}


