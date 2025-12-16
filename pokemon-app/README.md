# Pokemon API App (Redux Thunk + TypeScript)

This project demonstrates how to fetch and display data from a real public API (**PokeAPI**) using Redux Thunk.

## Project Structure

-   `src/features/pokemon/pokemonSlice.ts`:
    -   **Thunk**: `fetchPokemon` fetches a list of 20 pokemon, then fetches details for *each* one in parallel (using `Promise.all`) to get images and types.
    -   **State**: Manages the list of pokemon, loading status, and pagination offset.
-   `src/components/PokemonList.tsx`: Displays the grid of cards and a "Load More" button.
-   `src/components/PokemonCard.tsx`: A reusable component for displaying a single Pokemon.

## How to Run

1.  Navigate to the project directory:
    ```bash
    cd pokemon-app
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the app:
    ```bash
    npm run dev
    ```

## Key Learnings

1.  **Real API Integration**: We use `axios` to make HTTP requests.
2.  **Data Transformation**: The API returns a simple list of names/URLs. We transform this into a rich dataset by making follow-up requests for details.
3.  **Pagination**: We track `nextOffset` in the Redux state to know which page to fetch next.
4.  **Deduplication**: We ensure we don't add the same Pokemon twice when loading more.
