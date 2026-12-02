import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Project } from './projects.type.js';
import { PROJECTS_STORE } from './projects.tokens.js';
import { TodosService } from '../todos/todos.service.js';
import { Todo } from '../todos/todos.type.js';
import { PrismaService } from '../prisma/prisma.service.js';

type Ref<T> = T;

@Injectable()
export class ProjectsService {
    constructor(
        @Inject(PROJECTS_STORE) 
        private readonly projects: Map<string, Project>,
        private readonly prisma: PrismaService,
        @Inject(forwardRef(() => TodosService)) 
        private readonly todosService: Ref<TodosService>
    ) {}
    private nextId = 1;

    create(input: { name: string; description?: string; ownerId: string }): Project {
        const project: Project = {
            id: String(this.nextId++),
            name: input.name,
            description: input.description ?? null,
            ownerId: input.ownerId,
            createdAt: new Date(),
        };

        this.projects.set(project.id, project);

        return project;
    }

    findOne(id: string): Project {
        const project: Project | undefined = this.projects.get(id);

        if (project === undefined) {
            throw new NotFoundException("project not found");
        }

        return project;
    }

    findAll(): Promise<Project[]> {
        return this.prisma.project.findMany();
    }

    update(id: string, input: { name?: string; description?: string | null }): Project {
        const project: Project = this.findOne(id);

        if (input.name !== undefined) {
            project.name = input.name;
        }

        if (input.description !== undefined) {
            project.description = input.description;
        }

        return project;
    }

    remove(id: string) {
        const todos: Todo[] = this.todosService.findByProject(id);

        todos.forEach((todo) => {
            this.todosService.remove(todo.id);
        });

        this.projects.delete(id);
    }
}
