# Pleny — NestJS API (small assessment project)

A lightweight NestJS app with endpoints for users and restaurants. This README gives quick, friendly steps to get the project running and to view the Swagger API docs.

## Quick start (English)

Requirements:
- Node.js 16+ (Node 18 recommended)
- npm

Install dependencies:

```powershell
npm install
```

If Swagger packages are not installed (you may already have them), run:

```powershell
npm install @nestjs/swagger swagger-ui-express --save
```

Run the app (dev):

```powershell
npm run start:dev
```

Run the app (production):

```powershell
npm run build; npm run start:prod
```

Swagger UI (after server starts):

```
http://localhost:3000/api/docs
```

Change the port with the `PORT` environment variable if needed.

## What I added for you
- Swagger setup in `src/main.ts` (DocumentBuilder + SwaggerModule.setup)
- Swagger decorators on controllers (`@ApiTags`, `@ApiOperation`, `@ApiResponse`, `@ApiQuery`, `@ApiBody`)
- `@ApiProperty` on DTOs so the models are documented in Swagger

## Troubleshooting
- "Cannot find module '@nestjs/swagger'": run the install command above.
- After changing `package.json` run `npm install`.

## Short list of useful commands

```powershell
# install
npm install

# dev
npm run start:dev

# build + run prod
npm run build; npm run start:prod

# run tests
npm run test
```

---

## تشغيل سريع (بالعربية)

متطلبات:
- Node.js إصدار 16 أو أحدث (يوصى 18)
- npm

تثبيت الحزم:

```powershell
npm install
```

إذا لم تكن حزم Swagger مثبتة، نفّذ:

```powershell
npm install @nestjs/swagger swagger-ui-express --save
```

تشغيل التطبيق في وضع التطوير:

```powershell
npm run start:dev
```

فتح وثائق Swagger بعد التشغيل:

```
http://localhost:3000/api/docs
```

لتغيير المنفذ استخدم المتغير البيئي `PORT`.

### ملفات مهمة تم تعديلها
- `src/main.ts` — إعداد Swagger
- `src/users/users.controller.ts` — تزيين endpoints بتعليقات Swagger
- `src/restaurant/restaurant.controller.ts` — تزيين endpoints بتعليقات Swagger
- DTOs (`src/users/dto/*`, `src/restaurant/dto/*`) — `@ApiProperty`

إذا ترغب، أستطيع الآن تثبيت الحزم المفقودة وتشغيل فحص TypeScript للتأكد من أن كل شيء نظيف.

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

## تشغيل المشروع وبيئة العمل (ملاحظة بالعربية)

فيما يلي خطوات تشغيل المشروع على جهازك (Windows PowerShell):

1. تثبيت التبعيات:

```powershell
npm install
```

2. إذا ظهرت أخطاء من TypeScript حول `@nestjs/swagger` أو إذا رغبت بواجهة Swagger، ثبت الحزم التالية:

```powershell
npm install @nestjs/swagger swagger-ui-express --save
```

3. تشغيل السيرفر في وضع التطوير (مع المراقبة):

```powershell
npm run start:dev
```

أو تشغيل عادي:

```powershell
npm run start
```

4. بعد التشغيل افتح واجهة التوثيق في المتصفح:

```
http://localhost:3000/api/docs
```

ملاحظة: إذا كان التطبيق يعمل على منفذ مختلف، غيّر 3000 إلى قيمة `PORT` المستخدمة.

مشاكل شائعة:
- خطأ "Cannot find module '@nestjs/swagger'": نفّذ أمر التثبيت أعلاه.
- تأكد من تشغيل `npm install` بعد أي تعديل في `package.json`.

إذا تريد، أستطيع الآن تثبيت الحزم المفقودة تلقائيًا وتشغيل فحص الأخطاء (TypeScript) ثم إعادة التوثيق.
