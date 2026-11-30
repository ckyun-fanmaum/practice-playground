import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch } from '@nestjs/common';
import { TodosService } from './todos.service.js';

@Controller('todos')
export class TodoController {
    constructor(private readonly todosService: TodosService) {}

    @Get(':id')
    findOne(
        @Param('id') id: string,
    ) {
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
