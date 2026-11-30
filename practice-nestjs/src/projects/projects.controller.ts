import { Body, Controller, Delete, Get, Headers, HttpCode, HttpStatus, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';

@UseGuards(UserIdGuard)
@Controller('projects')
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) {}

    @Post()
    create(
        @Body() body: { name: string; description?: string; },
        @Headers('x-user-id') ownerId: string,
    ) {
        return this.projectsService.create({ ...body, ownerId});
    }

    @Get()
    findAll() {
        return this.projectsService.findAll();
    }

    @Get(':id')
    findOne(
        @Param('id') id: string,
    ) {
        return this.projectsService.findOne(id);
    }

    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body() body: { name?: string; description?: string },
    ) {
        return this.projectsService.update(id, body);
    }

    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    remove(
        @Param('id') id: string,
    ) {
        this.projectsService.remove(id);
    }
}
