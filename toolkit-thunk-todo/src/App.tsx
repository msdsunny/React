import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Redux Thunk Todo App</h1>
      <p className="subtitle">Simulated Backend API (Delays & Errors)</p>
      <TodoInput />
      <TodoList />
    </div>
  );
}

export default App;
