// prisma-client-exception.filter.ts
import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { Prisma } from 'src/generated/prisma/client';
import { Response } from 'express';





@Catch(Prisma.PrismaClientKnownRequestError)
export class AllPrismaError implements ExceptionFilter 
{
    catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) 
    {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();


        let status: HttpStatus;
        let message: string;


        // Обработка различных кодов ошибок Prisma
        switch (exception.code) 
        {
            case 'P2002': // Unique constraint failed
                status = HttpStatus.CONFLICT;
                const fields = (exception.meta?.target as string[])?.join(', ') || 'поле';
                message = `Нарушение уникальности: запись с таким значением поля (${fields}) уже существует.`;
                break;

            case 'P2025': // Record not found
                status = HttpStatus.NOT_FOUND;
                message = 'Запись не найдена';
                break;

            case 'P2003': // Foreign key constraint failed
                status = HttpStatus.BAD_REQUEST;
                message = 'Нарушение внешнего ключа: связанная запись не существует';
                break;

            case 'P2000': // Value too long for column
                status = HttpStatus.BAD_REQUEST;
                message = 'Значение слишком длинное для указанного поля';
                break;

            case 'P2011': // Null constraint violation
                status = HttpStatus.BAD_REQUEST;
                message = 'Обязательное поле не может быть пустым';
                break;

            case 'P2021': // Table not found
                status = HttpStatus.INTERNAL_SERVER_ERROR;
                message = 'Ошибка базы данных: таблица не найдена';
                break;

            case 'P2022': // Column not found
                status = HttpStatus.INTERNAL_SERVER_ERROR;
                message = 'Ошибка базы данных: колонка не найдена';
                break;

            // Можно добавить другие коды ошибок по необходимости
            default:
                status = HttpStatus.INTERNAL_SERVER_ERROR;
                message = 'Внутренняя ошибка базы данных';
                break;
        }


        response.status(status).json(
            {
                statusCode: status,
                message,
                error: HttpStatus[status], // например "Conflict", "Not Found" (можно тоже перевести, если нужно)
            }
        )
    }
}