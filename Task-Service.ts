import Task ,{createTaskInput,updateTaskInput} from "./models/task";
import {Repository} from "./Repository" ;

export class TaskService{
    static taskRepository=new Repository<Task>;



    public createTask(createTaskInput:createTaskInput):Task{
        const newTask:Task={
            id:Math.floor(Math.random()*10000),
            title:createTaskInput.title,
            description:createTaskInput.description,
            status:createTaskInput.status,
            dueDate:createTaskInput.dueDate
        };

        TaskService.taskRepository.add(newTask);

        return newTask;
    }

    public updateTask(id:number,updateTaskData:updateTaskInput):Task | null{

        const existingTask=TaskService.taskRepository.getById(id);
        if(!existingTask){
            return null;
        }else{
            const updatedTask:Task={
                ...existingTask,
                ...updateTaskData
            };
            TaskService.taskRepository.update(updatedTask);
            return updatedTask;
        }
    }

    public deleteTask(id:number):void{
        TaskService.taskRepository.delete(id);

    }

    public getById(id:number):Task | undefined{
        return TaskService.taskRepository.getById(id);
    }

}