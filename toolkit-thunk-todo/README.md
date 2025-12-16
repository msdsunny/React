# Redux Thunk Todo App (TypeScript)

This project demonstrates a **realistic use case** for Redux Thunk: interacting with a simulated backend API.

## Project Structure

-   `src/api/client.ts`: A mock API client that simulates network delays (500ms-1000ms) and random errors (10% chance).
-   `src/features/todos/todoSlice.ts`: Uses `createAsyncThunk` to handle async logic. It manages `items`, `status` ('idle' | 'loading' | 'failed'), and `error`.
-   `src/components/TodoList.tsx`: Displays a loading spinner while fetching and handles error messages.
-   `src/components/TodoInput.tsx`: Disables the input while a new todo is being "saved" to the server.

## How to Run

1.  Navigate to the project directory:
    ```bash
    cd toolkit-thunk-todo
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the app:
    ```bash
    npm run dev
    ```

## What to Observe

1.  **Loading State**: When you first load the page, you'll see "Loading todos from server..." for 1 second.
2.  **Async Adds**: When you add a todo, the button says "Adding..." and is disabled for 0.5s.
3.  **Error Handling**: There is a 10% chance any operation will fail. If it does, you'll see an error message in red. This demonstrates how Thunks allow us to handle `rejected` promises gracefully.
