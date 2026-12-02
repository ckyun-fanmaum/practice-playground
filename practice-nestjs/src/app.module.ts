import {
  MiddlewareConsumer,
  Module,
  NestModule,
  Request,
} from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProjectsModule } from './projects/projects.module.js';
import { TodosModule } from './todos/todos.module.js';
import { LoggerMiddleware } from './common/middlewares/logger/logger.middleware.js';
import { ProjectsController } from './projects/projects.controller.js';
import { TodosController } from './todos/todos.controller.js';
import { TodoController } from './todos/todo.controller.js';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { RequestTimingInterceptor } from './common/interceptors/request-timing/request-timing.interceptor.js';
import { HttpExceptionFilter } from './common/filters/http-exception/http-exception.filter.js';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { AppResolver } from './app.resolver.js';
import { MockDataSeeder } from './mock-data.seeder.js';
import { PrismaService } from './prisma/prisma.service.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [
    ProjectsModule,
    TodosModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      context: ({ req, res }: { req: Request; res: Response }) => ({
        req,
        res,
      }),
    }),
    PrismaModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: RequestTimingInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    AppResolver,
    MockDataSeeder,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes(ProjectsController, TodosController, TodoController);
  }
}
