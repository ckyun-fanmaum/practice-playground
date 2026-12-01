import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, UseGuards } from '@nestjs/common';
import { TodosService } from './todos.service.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';
import { RequestScopeProbe } from '../common/providers/request-scope-probe.service.js';

@UseGuards(UserIdGuard)
@Controller('todos')
export class TodoController {
    constructor(
        private readonly todosService: TodosService,
        private readonly requestScopeProbe: RequestScopeProbe,
    ) {}

    @Get(':id')
    findOne(
        @Param('id') id: string,
    ) {
        console.log(`${this.requestScopeProbe.instanceId}`);
        return this.todosService.findOne(id);
    }

    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body() body: { title?: string; description?: string | null; assigneeId?: string, completed?: boolean},
    ) {
        return this.todosService.update(id, body);
    }

    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    remove(
        @Param('id') id: string,
    ) {
        this.todosService.remove(id);
    }
}
