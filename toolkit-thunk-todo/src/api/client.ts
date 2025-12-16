// A mock client to simulate async server operations

export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

let todos: Todo[] = [];
let nextId = 1;

// Helper to simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to simulate random errors (10% chance)
const simulateError = () => {
    if (Math.random() < 0.1) {
        throw new Error('Network Error: Failed to connect to server');
    }
};

export const client = {
    async fetchTodos(): Promise<Todo[]> {
        await delay(1000); // 1 second delay
        simulateError();
        return [...todos];
    },

    async createTodo(text: string): Promise<Todo> {
        await delay(500);
        simulateError();
        const newTodo: Todo = { id: nextId++, text, completed: false };
        todos.push(newTodo);
        return newTodo;
    },

    async toggleTodo(id: number): Promise<Todo> {
        await delay(300);
        simulateError();
        const todo = todos.find((t) => t.id === id);
        if (!todo) throw new Error('Todo not found');
        todo.completed = !todo.completed;
        return { ...todo };
    },

    async deleteTodo(id: number): Promise<number> {
        await delay(300);
        simulateError();
        todos = todos.filter((t) => t.id !== id);
        return id;
    },
};
