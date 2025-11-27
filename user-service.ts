import User, { CreateUserInput, updateUserInput } from "./models/user";
import {Repository} from "./Repository";
export class UserService{
    static userRepository=new Repository<User>();


    createUser(input: CreateUserInput): User {
        const newUser: User = {
            id: Math.floor(Math.random() * 10000), // Simple random ID generation
            ...input,
            createdAt: new Date()
        };
        return newUser;
    }

    updateUser(id: number, input: updateUserInput): User {
        // In a real application, you would fetch the user from a database
        const existingUser: User = {
            id,
            name: "Existing User",
            email: "existing@example.com",
            age: 30,
            createdAt: new Date()
        };
        return { ...existingUser, ...input };
    }


}