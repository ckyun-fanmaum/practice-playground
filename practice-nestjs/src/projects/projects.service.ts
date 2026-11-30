import { Injectable } from '@nestjs/common';
import { Project } from './projects.type.js';

@Injectable()
export class ProjectsService {
    private readonly projects = new Map<string, Project>();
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
}
