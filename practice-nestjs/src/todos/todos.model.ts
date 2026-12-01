import { Field, ID, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class TodoModel {
    @Field(() => ID)
    id: string;

    @Field()
    projectId: string;

    @Field()
    title: string;

    @Field({ nullable: true})
    description?: string;

    @Field()
    assigneeId: string;

    @Field()
    completed: boolean;

    @Field()
    createdAt: Date;

    @Field()
    updatedAt: Date;
}