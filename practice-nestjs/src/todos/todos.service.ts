import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todos.type.js';
import { ProjectsService } from '../projects/projects.service.js';
import { TODOS_STORE } from './todos.tokens.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class TodosService {
  constructor(private readonly prisma: PrismaService) {}
  private nextId = 1;

  async create(input: {
    projectId: string;
    title: string;
    description?: string;
    assigneeId: string;
  }): Promise<Todo> {
    try {
      return await this.prisma.todo.create({
        data: {
          projectId: input.projectId,
          title: input.title,
          description: input.description ?? null,
          assigneeId: input.assigneeId,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException('project not found');
      }

      throw error;
    }
  }

  async findByProject(projectId: string): Promise<Todo[]> {
    // 기존 계약과 달리 가도 되면 인덱스 설정도 있어서 아래와 같이 작성도 가능하다.
    // return this.prisma.todo.findMany({ where: { projectId: projectId } });
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { todos: true },
    });

    if (!project) {
      throw new NotFoundException('project not found');
    }

    return project.todos;
  }

  async findOne(id: string): Promise<Todo> {
    const todo = await this.prisma.todo.findUnique({ where: { id: id } });

    if (!todo) {
      throw new NotFoundException('todo not found');
    }

    return todo;
  }

  async update(
    id: string,
    input: {
      title?: string;
      description?: string | null;
      assigneeId?: string;
      completed?: boolean;
    },
  ): Promise<Todo> {
    const [todo] = await this.prisma.todo.updateManyAndReturn({
      where: { id: id },
      data: {
        title: input.title,
        description: input.description,
        assigneeId: input.assigneeId,
        completed: input.completed,
      },
    });

    if (!todo) {
      throw new NotFoundException('todo not found');
    }

    return todo;
  }

  async remove(id: string) {
    const { count } = await this.prisma.todo.deleteMany({
      where: { id: id },
    });

    if (count === 0) {
      throw new NotFoundException('todo not found');
    }
  }
}
