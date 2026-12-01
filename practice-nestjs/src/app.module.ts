import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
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

@Module({
  imports: [ProjectsModule, TodosModule],
  controllers: [AppController],
  providers: [
    AppService, 
    {
      provide: APP_INTERCEPTOR,
      useClass: RequestTimingInterceptor
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter
    }
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(LoggerMiddleware)
    .forRoutes(ProjectsController, TodosController, TodoController)
  }
}
