import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProjectsModule } from './projects/projects.module.js';
import { TodosModule } from './todos/todos.module.js';

@Module({
  imports: [ProjectsModule, TodosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
