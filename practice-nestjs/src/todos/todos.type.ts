export type Todo = {
    id: string;
    projectId: string;
    title: string;
    description: string | null;
    assigneeId: string;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
};