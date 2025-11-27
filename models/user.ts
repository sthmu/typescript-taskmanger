
export default interface User {
    id: number;
    name: string;
    email: string;
    age: number;
    createdAt: Date;
}

export type CreateUserInput = Omit<User, 'id' | 'createdAt '>;

export type updateUserInput = Partial<Omit<User, 'id' | 'createdAt'>>;
