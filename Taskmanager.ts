import Task from "./models/task.ts";
import User from "./models/user.ts";
import * as readline from 'readline';
import { UserService } from "./User-Service.ts";
import { TaskService } from "./Task-Service.ts";


console.log("taskmanager running");

const taskService=new TaskService();
const loggedInUser: User | null = null;



const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(query: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(query, resolve);
    });
}


async function main() {
    let exit = false;
    while (!exit) {
        const choice = await showMenu();
        switch (choice) {
            case '1':
                await login();
                break;
            case '2':
                await addTask();
                break;
            case '3':
                showAllTasks();
                break;
            case '4':
                await updateTaskStatus();
                break;
            case '5':
                await deleteTask();
                break;
            case '6':
                exit = true;
                break;
            default:
                console.log('Invalid choice. Please try again.');
        }
    }
    rl.close();
}

async function showMenu() {
    console.log('\n--- Task Manager ---');
    console.log('1. Login');
    console.log('2. Add Task');
    console.log('3. View Tasks');
    console.log('4. Update Task Status');
    console.log('5. Delete Task');
    console.log('6. Exit');
    
    const choice = await question('Choose an option: ');
    return choice;
}


async function login(){
    const email = await question('Enter email: ');
    const user = UserService.userRepository.getAll().find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (user) {
        console.log(`Welcome back, ${user.name}!`);
        return user;
    } else {
        console.log('User not found.');
        return null;
    }
}

function addTask():void{
    console.log(`Add an task to the database`);
    const taskname=question("enter the task title : ");
    const dueDate=question(" \nex:2000/10/10\nenter the dueDate:");
}

const createTask=(title:string,description:string,status:boolean,dueDate:Date):Task=>{
    //get the latest id
    const tasks=TaskService.taskRepository.getAll();
    const latestId=tasks.length>0?Math.max(...tasks.map(task=>task.id)):0;
    
    return {id:(latestId+1),title,description,status,dueDate}
};

const updateTaskStatus=():void=>{
    showAllTasks();
    const taskId=question("Enter the task id which you want to update the status of :");
    viewTaskInfo(taskId);
    const updatedTask = taskService.updateTask(taskId,{status:status});
    if(updatedTask){
        updatedTask.status=status;
    }else{
        console.log(`Task with id ${taskId} not found.`);
    }
}

const viewTaskInfo=(taskId: number):void=>{
    const selectedTask= taskService.getById(taskId);
}

async function deleteTask(){
    showAllTasks();
    const taskIdInput=await question('Enter the task id to delete: ');
    const taskId=Number(taskIdInput);
    taskService.deleteTask(taskId);
}   


function showAllTasks():void{
    const tasks=TaskService.taskRepository.getAll();
    if(tasks.length===0){
        console.log('No tasks found.');
        return;
    }
    console.log('\n----------------------------------\n');
    console.log('|ID: \tTitle: \tDescription: \tStatus: \tDue Date: |');
    tasks.forEach(task => {
        console.log(` ${task.id} \t ${task.title}\t  ${task.description}\t ${task.status}\t ${task.dueDate}`);
    });
}