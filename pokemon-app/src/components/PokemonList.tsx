import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { fetchPokemon } from '../features/pokemon/pokemonSlice';
import { PokemonCard } from './PokemonCard';

export function PokemonList() {
    const { items, status, error, nextOffset } = useAppSelector((state) => state.pokemon);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPokemon(0));
        }
    }, [status, dispatch]);

    const handleLoadMore = () => {
        dispatch(fetchPokemon(nextOffset));
    };

    if (status === 'failed') {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="pokemon-container">
            <div className="pokemon-grid">
                {items.map((pokemon) => (
                    <PokemonCard key={pokemon.id} pokemon={pokemon} />
                ))}
            </div>
            {status === 'loading' && <div className="loading">Loading Pokemon...</div>}
            {status === 'succeeded' && (
                <button className="load-more" onClick={handleLoadMore}>
                    Load More
                </button>
            )}
        </div>
    );
}
