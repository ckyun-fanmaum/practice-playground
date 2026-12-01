import { Query, Resolver } from "@nestjs/graphql";
import { ProjectModel } from "./projects.model.js";
import { ProjectsService } from "./projects.service.js";

@Resolver(() => ProjectModel)
export class ProjectResolver {
    constructor(private readonly projectsService: ProjectsService) {}

    @Query(() => [ProjectModel], { name: 'projects' })
    findAll() {
        return this.projectsService.findAll();
    }
}