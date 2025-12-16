import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { client, type Todo } from '../../api/client';

interface TodoState {
    items: Todo[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

const initialState: TodoState = {
    items: [],
    status: 'idle',
    error: null,
};

// Async Thunks
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
    const response = await client.fetchTodos();
    return response;
});

export const addTodo = createAsyncThunk('todos/addTodo', async (text: string) => {
    const response = await client.createTodo(text);
    return response;
});

export const toggleTodo = createAsyncThunk('todos/toggleTodo', async (id: number) => {
    const response = await client.toggleTodo(id);
    return response;
});

export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id: number) => {
    await client.deleteTodo(id);
    return id;
});

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch Todos
            .addCase(fetchTodos.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchTodos.fulfilled, (state, action: PayloadAction<Todo[]>) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch todos';
            })
            // Add Todo
            .addCase(addTodo.fulfilled, (state, action: PayloadAction<Todo>) => {
                state.items.push(action.payload);
            })
            // Toggle Todo
            .addCase(toggleTodo.fulfilled, (state, action: PayloadAction<Todo>) => {
                const index = state.items.findIndex((todo) => todo.id === action.payload.id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
            })
            // Delete Todo
            .addCase(deleteTodo.fulfilled, (state, action: PayloadAction<number>) => {
                state.items = state.items.filter((todo) => todo.id !== action.payload);
            });
    },
});

export default todoSlice.reducer;
