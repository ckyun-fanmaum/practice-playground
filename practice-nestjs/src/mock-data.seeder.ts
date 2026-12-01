import { Injectable, OnApplicationBootstrap } from "@nestjs/common";
import { ProjectsService } from "./projects/projects.service.js";
import { TodosService } from "./todos/todos.service.js";

@Injectable()
export class MockDataSeeder implements OnApplicationBootstrap {
    constructor(
        private readonly projectsService: ProjectsService,
        private readonly todosService: TodosService
    ) {}

    onApplicationBootstrap() {
        if (this.projectsService.findAll().length > 0) {
            return;
        }

        const projectA = this.projectsService.create({
            name: 'A',
            description: 'desc A',
            ownerId: 'user-1',
        });
        
        const projectB = this.projectsService.create({
            name: 'B',
            description: 'desc B',
            ownerId: 'user-2',
        });

        const projectC = this.projectsService.create({
            name: 'C',
            description: 'desc C',
            ownerId: 'user-3',
        });

        this.todosService.create({
            projectId: projectA.id,
            title: 'todo a',
            description: 'desc a',
            assigneeId: 'some-1',
        });

        this.todosService.create({
            projectId: projectA.id,
            title: 'todo a2',
            description: 'desc a2',
            assigneeId: 'some-1',
        });

                this.todosService.create({
            projectId: projectA.id,
            title: 'todo a3',
            description: 'desc a3',
            assigneeId: 'some-1',
        });

        this.todosService.create({
            projectId: projectB.id,
            title: 'todo b',
            description: 'desc b',
            assigneeId: 'some-2',
        });

        this.todosService.create({
            projectId: projectB.id,
            title: 'todo b2',
            description: 'desc b',
            assigneeId: 'some-2',
        });

        this.todosService.create({
            projectId: projectC.id,
            title: 'todo c',
            description: 'desc c',
            assigneeId: 'some-1',
        });
    }
}