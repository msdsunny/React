# Core Redux Todo App (TypeScript)

This project demonstrates how to build a React application using **Core Redux** (without Redux Toolkit) and **TypeScript**. It serves as an educational example of the foundational Redux patterns with type safety.

## Project Structure

-   `src/redux/actionTypes.js`: Constants for action types (e.g., `ADD_TODO`).
-   `src/redux/actions.js`: Action creators that return action objects.
-   `src/redux/reducers.js`: The reducer function using a `switch` statement.
-   `src/redux/store.js`: The Redux store created with `createStore`.
-   `src/components/TodoInput.jsx`: Component to add todos.
-   `src/components/TodoList.jsx`: Component to list and manage todos.

## How to Run

1.  Navigate to the project directory:
    ```bash
    cd core-redux-todo
    ```
2.  Install dependencies (if not already done):
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Key Concepts (Legacy Redux)

1.  **Action Types**: We manually define string constants to avoid typos.
2.  **Action Creators**: Functions that return the action object `{ type: ..., payload: ... }`.
3.  **Switch Statement**: The reducer uses a switch statement to handle different action types.
4.  **Immutable Updates**: We manually copy state using the spread operator (`...state`) to ensure immutability.
5.  **connect**: We use the `connect` HOC to inject Redux state and actions into components.
