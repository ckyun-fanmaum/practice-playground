import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';
import { ProjectsController } from './projects.controller.js';
import { UserIdGuard } from '../common/guards/user-id/user-id.guard.js';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService, UserIdGuard],
  exports: [ProjectsService],
})
export class ProjectsModule {}
