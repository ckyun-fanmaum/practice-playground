import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Project } from './projects.type.js';
import { PROJECTS_STORE } from './projects.tokens.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}
  private nextId = 1;

  create(input: {
    name: string;
    description?: string;
    ownerId: string;
  }): Promise<Project> {
    return this.prisma.project.create({
      data: {
        name: input.name,
        description: input.description ?? null,
        ownerId: input.ownerId,
      },
    });
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.prisma.project.findUnique({ where: { id: id } });

    if (!project) {
      throw new NotFoundException('project not found');
    }

    return project;
  }

  findAll(): Promise<Project[]> {
    return this.prisma.project.findMany();
  }

  async update(
    id: string,
    input: { name?: string; description?: string | null },
  ): Promise<Project> {
    const [project] = await this.prisma.project.updateManyAndReturn({
      where: { id: id },
      data: input,
    });

    if (!project) {
      throw new NotFoundException('project not found');
    }

    return project;
  }

  async remove(id: string) {
    const { count } = await this.prisma.project.deleteMany({
      where: { id: id },
    });

    if (count === 0) {
      throw new NotFoundException('project not found');
    }
  }
}
