import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { TodosService } from './todos.service.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';

@UseGuards(UserIdGuard)
@Controller('projects/:projectId/todos')
export class TodosController {
    constructor(private readonly todosService: TodosService) {}

    @Post()
    create(
        @Param('projectId') projectId: string,
        @Body() body: { title: string; description?: string, assigneeId: string; },
    ) {
        return this.todosService.create({projectId, ...body});
    }

    @Get()
    findByProject(
        @Param('projectId') projectId: string
    ) {
        return this.todosService.findByProject(projectId);
    }
}
