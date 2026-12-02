import { Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { ProjectModel } from './projects.model.js';
import { ProjectsService } from './projects.service.js';
import { TodoModel } from '../todos/todos.model.js';
import { PrismaService } from '../prisma/prisma.service.js';
import DataLoader from 'dataloader';
import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST })
@Resolver(() => ProjectModel)
export class ProjectResolver {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly prisma: PrismaService,
  ) {}

  private readonly todosByProject = new DataLoader(
    async (projectIds: readonly string[]) => {
      const todos = await this.prisma.todo.findMany({
        where: { projectId: { in: [...projectIds] } },
      });

      return projectIds.map((id) =>
        todos.filter((todo) => todo.projectId === id),
      );
    },
  );

  @Query(() => [ProjectModel], { name: 'projects' })
  findAll() {
    return this.projectsService.findAll();
  }

  @ResolveField(() => [TodoModel])
  todos(@Parent() project: ProjectModel) {
    return this.todosByProject.load(project.id);
    // Prisma 자동 배치를 통한 N + 1 최적화
    // return this.prisma.project.findUnique({ where: { id: project.id }}).todos();
  }
}
