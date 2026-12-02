import { forwardRef, Module } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';
import { ProjectsController } from './projects.controller.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';
import { PROJECTS_STORE } from './projects.tokens.js';
import { Project } from './projects.type.js';
import { TodosModule } from '../todos/todos.module.js';
import { RolesGuard } from '../common/guards/roles/roles.guard.js';
import { ProjectResolver } from './projects.resolver.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [forwardRef(() => TodosModule), PrismaModule],
  controllers: [ProjectsController],
  providers: [
    ProjectsService, 
    ProjectResolver,
    UserIdGuard,
    {
      provide: PROJECTS_STORE,
      useValue: new Map<string, Project>(),
    },
    RolesGuard,
  ],
  exports: [ProjectsService],
})
export class ProjectsModule {}
