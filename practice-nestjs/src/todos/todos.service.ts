import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todos.type.js';
import { ProjectsService } from '../projects/projects.service.js';
import { TODOS_STORE } from './todos.tokens.js';

type Ref<T> = T;

@Injectable()
export class TodosService {
    constructor(
        @Inject(TODOS_STORE) 
        private readonly todos: Map<string, Todo>,
        @Inject(forwardRef(() => ProjectsService)) 
        private readonly projectsService: Ref<ProjectsService>
    ) {}
    private nextId = 1;

    create(input: {projectId: string; title: string; description?: string; assigneeId: string;}): Todo {
        this.projectsService.findOne(input.projectId);
        
        const todo: Todo = {
            id: String(this.nextId++),
            projectId: input.projectId,
            title: input.title,
            description: input.description ?? null,
            assigneeId: input.assigneeId,
            completed: false,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        this.todos.set(todo.id, todo);

        return todo;
    }

    findByProject(projectId: string): Todo[] {
        this.projectsService.findOne(projectId); 

        return [...this.todos.values()].filter((todo) => todo.projectId === projectId);
    }

    findOne(id: string): Todo {
        const todo: Todo | undefined = this.todos.get(id);

        if (todo === undefined) {
            throw new NotFoundException("todo not found");
        }

        return todo;
    }


    update(id: string, input: { title?: string; description?: string | null; assigneeId?: string; completed?: boolean }): Todo {
        const todo = this.findOne(id);

        if (input.title !== undefined) {
            todo.title = input.title;
        }

        if (input.description !== undefined) {
            todo.description = input.description;
        }

        if (input.assigneeId !== undefined) {
            todo.assigneeId = input.assigneeId;
        }

        if (input.completed !== undefined) {
            todo.completed = input.completed;
        }

        todo.updatedAt = new Date();

        return todo;
    }

    remove(id: string): void {
        this.findOne(id);

        this.todos.delete(id);
    }
}