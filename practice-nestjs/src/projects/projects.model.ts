import { Field, ID, ObjectType } from "@nestjs/graphql";
import { TodoModel } from "../todos/todos.model.js";

@ObjectType()
export class ProjectModel {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field({ nullable: true })
    description?: string;

    @Field()
    ownerId: string;

    @Field()
    createdAt: Date;

    @Field(() => [TodoModel])
    todos: TodoModel[];
}