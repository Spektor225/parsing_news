``` 
----- Выбранная архитектура и ключевые решения -----

Я решил выбрать Nest.js потому что считаю его более удобным и понятным

В проетк испльзоваласть:
1. бибилотека axios для получения старниц
2. биилоитека trafilatura для вытягивания данных и станиц, эта билиотека максимально универсальна и хорошо рабоатет на разных сайтах, брагодаря этому выполняться устойчивость парсинга страниц
3. интерграфия c prisma, потому что дает самый одобный и гибких метод проектирвоания и миграции базы данных





----- Плюсы и особенности проета -----

1. Система двойных идентификаторов. 
В проекте в базе используеться 2 ключа id и uuid.
id - имееет тип данных BigInt что позволяет ему иметь огромный запас на будущее, так же id спользуеться только внутри самой базы данных, пользователь н имеет к ней боступа, это опестецивает безопасность, инкапсуляцию снутреннего строенния базы данных и защиту от отаки перебором
uuid - версия uuid выбрана не случайна, 7 версия сечетает в себе временную метку unix и случайных кеш, что позволяет ей быть уникальной и при этом индексироваться, благодаря индексированию поикс будет просиходить быстрее, а благодаря уникальности uuid можно отадавать пользователю в качестве идентификатора

P.S. Конечто в таком тестовом задании такой метод ибыточен, но он очень приходиться для работы с пользователями или другими критическими данными



2. Масштабируемость.
АПИ было спроиектирвоанно таким обзазом что бы не нужно было использвоать хардкод или зараннее заготовленные данные. Эндпоинты позволяют забить абсолютно любые данные

Так же сам код позволяет легко поддерживаемый 
все ошибки описаны в одном файле (src/common/filters/all-prisma-error.filter.ts) и подклбчены в виде гламального фильтра в src/main.ts
DTO и сущности описаны в своих классках



3. Документирвоание.
У каждого эндпоинта есть все необходимое для его описания: все ошибки и все ответы которые может вернуть эндпоинт
Так же у каждого эндпонита есть примеры реализации, которые уже забиты в поля (можно сразу протестировать)
Так же имеет документация в формалье json и yaml по путям /swagger_json и /swagger_yaml





----- Инструкция по запуску -----

1. выполнить в консоли: npm i
2. выполнить в консоли: touch .env
3. написать в файле .env строчку для подключения к базе данных (PostreQGL):  DATABASE_URL="postgresql://{пользователь}:{парль}@{хост}:{порт}/{название_бд}?schema=public"
4. выполнить в консоли: prisma migrate dev
5. выполнить в консоли: npm run start
6. запуск выполнен, если есть вопросы напишите!!!

```





<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
