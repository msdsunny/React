import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../app/hooks';
import { addTodo } from '../features/todos/todoSlice';

export function TodoInput() {
    const [text, setText] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const dispatch = useAppDispatch();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            setIsAdding(true);
            await dispatch(addTodo(text)); // Wait for thunk to complete
            setIsAdding(false);
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="todo-input">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new todo..."
                disabled={isAdding}
            />
            <button type="submit" disabled={isAdding}>
                {isAdding ? 'Adding...' : 'Add'}
            </button>
        </form>
    );
}
