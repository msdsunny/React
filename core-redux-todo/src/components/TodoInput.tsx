import React, { useState, FormEvent } from 'react';
import { connect, ConnectedProps } from 'react-redux';
import { addTodo } from '../redux/actions';

// Define mapDispatchToProps object
const mapDispatch = {
    addTodo,
};

// Create connector
const connector = connect(null, mapDispatch);

// Extract Props type from connector
type PropsFromRedux = ConnectedProps<typeof connector>;

function TodoInput({ addTodo }: PropsFromRedux) {
    const [text, setText] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            addTodo(text);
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
            />
            <button type="submit">Add</button>
        </form>
    );
}

export default connector(TodoInput);
