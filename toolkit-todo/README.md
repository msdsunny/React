# Redux Toolkit Todo App (TypeScript)

This project demonstrates how to build a React application using **Redux Toolkit** and **TypeScript**. It serves as a modern comparison to the Core Redux approach.

## Project Structure

-   `src/features/todos/todoSlice.ts`: Contains the Redux logic (actions + reducer) in one file using `createSlice`.
-   `src/app/store.ts`: Configures the store using `configureStore`.
-   `src/app/hooks.ts`: Custom typed hooks (`useAppDispatch`, `useAppSelector`).
-   `src/components/TodoInput.tsx`: Component to add todos using hooks.
-   `src/components/TodoList.tsx`: Component to list todos using hooks.

## How to Run

1.  Navigate to the project directory:
    ```bash
    cd toolkit-todo
    ```
2.  Install dependencies (if not already done):
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Key Differences from Core Redux

1.  **`createSlice`**: Automatically generates action creators and action types. No more manual string constants! based on the reducers name
2.  **Immer**: You can write "mutating" logic (e.g., `state.push(...)`) inside reducers, and Immer handles the immutability for you.
3.  **`configureStore`**: Automatically sets up the store with good defaults (Redux DevTools, Thunk, etc.).
4.  **Hooks**: We use `useAppSelector` and `useAppDispatch` instead of `connect`.
