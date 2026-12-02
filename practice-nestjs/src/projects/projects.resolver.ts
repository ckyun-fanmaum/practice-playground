import { Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { ProjectModel } from './projects.model.js';
import { ProjectsService } from './projects.service.js';
import { TodoModel } from '../todos/todos.model.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Resolver(() => ProjectModel)
export class ProjectResolver {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly prisma: PrismaService,
  ) {}

  @Query(() => [ProjectModel], { name: 'projects' })
  findAll() {
    return this.projectsService.findAll();
  }

  @ResolveField(() => [TodoModel])
  todos(@Parent() project: ProjectModel) {
    return this.prisma.todo.findMany({
      where: { projectId: project.id },
    });
  }
}
