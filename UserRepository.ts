import User from "./models/user.ts";

interface UserRepository {
  findById(id: number): Promise<User | null>;
  create(user: Omit<User, "id" | "createdAt">): Promise<User>;
  update(id: number, user: Partial<User>): Promise<User>;
  delete(id: number): Promise<void>;
}


class UserRepositoryImpl implements UserRepository {
    private users: User[] = [];

    async findById(id: number): Promise<User | null> {
        const user = this.users.find(user => user.id === id);
        return user || null;
    }

    async create(userData: Omit<User, "id" | "createdAt">): Promise<User> {
        const newUser: User = {
            id: this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1,
            createdAt: new Date(),
            ...userData
        };
        this.users.push(newUser);
        return newUser;
    }
    async update(id: number, userData: Partial<User>): Promise<User> {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new Error(`User with id ${id} not found.`);
        }
        const updatedUser = { ...this.users[userIndex], ...userData };
        this.users[userIndex] = updatedUser;
        return updatedUser;
    }
    async delete(id: number): Promise<void> {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new Error(`User with id ${id} not found.`);
        }
        this.users.splice(userIndex, 1);
    }


}