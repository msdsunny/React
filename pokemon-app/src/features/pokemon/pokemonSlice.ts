import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// --- Types ---
export interface Pokemon {
    name: string;
    url: string;
    id: number;
    imageUrl: string;
    types: string[];
}

interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: { name: string; url: string }[];
}

interface PokemonDetailResponse {
    id: number;
    sprites: {
        front_default: string;
    };
    types: {
        type: {
            name: string;
        };
    }[];
}

interface PokemonState {
    items: Pokemon[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
    nextOffset: number;
}

const initialState: PokemonState = {
    items: [],
    status: 'idle',
    error: null,
    nextOffset: 0,
};

// --- Thunks ---
export const fetchPokemon = createAsyncThunk(
    'pokemon/fetchPokemon',
    async (offset: number) => {
        // 1. Fetch the list of pokemon
        const listResponse = await axios.get<PokemonListResponse>(
            `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`
        );

        // 2. Fetch details for each pokemon to get the image and type
        const detailPromises = listResponse.data.results.map(async (item) => {
            const detailResponse = await axios.get<PokemonDetailResponse>(item.url);
            return {
                name: item.name,
                url: item.url,
                id: detailResponse.data.id,
                imageUrl: detailResponse.data.sprites.front_default,
                types: detailResponse.data.types.map((t) => t.type.name),
            };
        });

        const detailedPokemon = await Promise.all(detailPromises);
        return detailedPokemon;
    }
);

// --- Slice ---
export const pokemonSlice = createSlice({
    name: 'pokemon',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPokemon.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPokemon.fulfilled, (state, action: PayloadAction<Pokemon[]>) => {
                state.status = 'succeeded';
                // Append new pokemon, but avoid duplicates just in case
                const newItems = action.payload.filter(
                    (newP) => !state.items.some((existingP) => existingP.id === newP.id)
                );
                state.items = [...state.items, ...newItems];
                state.nextOffset += 20;
            })
            .addCase(fetchPokemon.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch pokemon';
            });
    },
});

export default pokemonSlice.reducer;
