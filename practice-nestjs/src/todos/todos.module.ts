import { Module } from '@nestjs/common';
import { TodosController } from './todos.controller.js';
import { TodosService } from './todos.service.js';
import { ProjectsModule } from '../projects/projects.module.js';
import { TodoController } from './todo.controller.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';

@Module({
  imports: [ProjectsModule],
  controllers: [TodosController, TodoController],
  providers: [TodosService, UserIdGuard]
})
export class TodosModule {}
