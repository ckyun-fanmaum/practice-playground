import { Body, Controller, Get, Headers, Param, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';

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
}
