import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { fetchTodos, toggleTodo, deleteTodo } from '../features/todos/todoSlice';

export function TodoList() {
    const { items, status, error } = useAppSelector((state) => state.todos);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchTodos());
        }
    }, [status, dispatch]);

    if (status === 'loading') {
        return <div className="loading">Loading todos from server...</div>;
    }

    if (status === 'failed') {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <ul className="todo-list">
            {items.map((todo) => (
                <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                    <span onClick={() => dispatch(toggleTodo(todo.id))}>{todo.text}</span>
                    <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
                </li>
            ))}
        </ul>
    );
}
