import { ADD_TODO, TOGGLE_TODO, DELETE_TODO } from './actionTypes';

let nextTodoId = 0;

export interface AddTodoAction {
    type: typeof ADD_TODO;
    payload: {
        id: number;
        text: string;
    };
}

export interface ToggleTodoAction {
    type: typeof TOGGLE_TODO;
    payload: {
        id: number;
    };
}

export interface DeleteTodoAction {
    type: typeof DELETE_TODO;
    payload: {
        id: number;
    };
}

export type TodoAction = AddTodoAction | ToggleTodoAction | DeleteTodoAction;

export const addTodo = (text: string): AddTodoAction => ({
    type: ADD_TODO,
    payload: {
        id: ++nextTodoId,
        text,
    },
});

export const toggleTodo = (id: number): ToggleTodoAction => ({
    type: TOGGLE_TODO,
    payload: { id },
});

export const deleteTodo = (id: number): DeleteTodoAction => ({
    type: DELETE_TODO,
    payload: { id },
});
