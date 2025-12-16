import type { Pokemon } from '../features/pokemon/pokemonSlice';

interface PokemonCardProps {
    pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
    return (
        <div className="pokemon-card">
            <img src={pokemon.imageUrl} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
            <div className="types">
                {pokemon.types.map((type) => (
                    <span key={type} className={`type ${type}`}>
                        {type}
                    </span>
                ))}
            </div>
        </div>
    );
}
