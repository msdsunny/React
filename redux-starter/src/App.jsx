import React from 'react';
import { Counter } from './features/counter/Counter';
import LegacyCounter from './features/counter/LegacyCounter';
import { AsyncCounter } from './features/asyncCounter/AsyncCounter';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Redux Toolkit Starter</h1>
        <Counter />
        <LegacyCounter />
        <AsyncCounter />
        <p>
          Edit <code>src/App.jsx</code> and save to reload.
        </p>
        <span>
          <span>Learn </span>
          <a
            className="App-link"
            href="https://reactjs.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            React
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://redux.js.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Redux
          </a>
          <span>, and </span>
          <a
            className="App-link"
            href="https://redux-toolkit.js.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Redux Toolkit
          </a>
        </span>
      </header>
    </div>
  );
}

export default App;
