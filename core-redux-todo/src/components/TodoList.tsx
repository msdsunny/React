import React from 'react';
import { connect, ConnectedProps } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/actions';
import { RootState } from '../redux/store';

// Define mapStateToProps
const mapState = (state: RootState) => ({
    todos: state.todos,
});

// Define mapDispatchToProps
const mapDispatch = {
    toggleTodo,
    deleteTodo,
};

// Create connector
const connector = connect(mapState, mapDispatch);

// Extract Props type from connector
type PropsFromRedux = ConnectedProps<typeof connector>;

function TodoList({ todos, toggleTodo, deleteTodo }: PropsFromRedux) {
    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                    <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
}

export default connector(TodoList);
