import { Module } from '@nestjs/common';
import { TodosController } from './todos.controller.js';
import { TodosService } from './todos.service.js';
import { ProjectsModule } from '../projects/projects.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { TodoController } from './todo.controller.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';
import { TODOS_STORE } from './todos.tokens.js';
import { Todo } from './todos.type.js';
import { RequestScopeProbe } from '../common/providers/request-scope-probe.service.js';

@Module({
  imports: [ProjectsModule, PrismaModule],
  controllers: [TodosController, TodoController],
  providers: [
    TodosService,
    UserIdGuard,
    {
      provide: TODOS_STORE,
      useValue: new Map<string, Todo>(),
    },
    RequestScopeProbe,
  ],
  exports: [TodosService],
})
export class TodosModule {}
