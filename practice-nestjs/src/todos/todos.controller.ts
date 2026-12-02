import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { TodosService } from './todos.service.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';
import { NonEmptyStringPipe } from '../common/pipes/non-empty-string/non-empty-string.pipe.js';

@UseGuards(UserIdGuard)
@Controller('projects/:projectId/todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(
    @Param('projectId') projectId: string,
    @Body('title', NonEmptyStringPipe) title: string,
    @Body() body: { title: string; description?: string; assigneeId: string },
  ) {
    return this.todosService.create({
      projectId: projectId,
      title: title,
      description: body.description,
      assigneeId: body.assigneeId,
    });
  }

  @Get()
  findByProject(@Param('projectId') projectId: string) {
    return this.todosService.findByProject(projectId);
  }
}
