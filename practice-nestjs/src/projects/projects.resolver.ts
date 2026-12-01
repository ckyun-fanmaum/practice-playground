import { Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { ProjectModel } from "./projects.model.js";
import { ProjectsService } from "./projects.service.js";
import { TodosService } from "../todos/todos.service.js";
import { TodoModel } from "../todos/todos.model.js";

@Resolver(() => ProjectModel)
export class ProjectResolver {
    constructor(
        private readonly projectsService: ProjectsService,
        private readonly todosService: TodosService
    ) {}

    @Query(() => [ProjectModel], { name: 'projects' })
    findAll() {
        return this.projectsService.findAll();
    }

    @ResolveField(() => [TodoModel])
    todos(@Parent() project: ProjectModel) {
        return this.todosService.findByProject(project.id);
    }
}