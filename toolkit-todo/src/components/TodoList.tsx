import { useAppSelector, useAppDispatch } from '../app/hooks';
import { toggleTodo, deleteTodo } from '../features/todos/todoSlice';

export function TodoList() {
    const todos = useAppSelector((state) => state.todos.items);
    const dispatch = useAppDispatch();

    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                    <span onClick={() => dispatch(toggleTodo(todo.id))}>{todo.text}</span>
                    <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
                </li>
            ))}
        </ul>
    );
}
