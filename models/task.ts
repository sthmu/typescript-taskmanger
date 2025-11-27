export default interface Task{
    id: number;
    title: string;
    description: string;
    status: boolean;
    dueDate: Date;
}

export type createTaskInput=Omit<Task,'id'>;

export type updateTaskInput=Partial<Omit<Task,'id'>>;

