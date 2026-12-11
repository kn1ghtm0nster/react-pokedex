import '../styles/Pokedex.css';

import type { Pokemon } from '../interfaces/pokemon.interfaces';
import Pokecard from './Pokecard';

interface PokedexProps {
  pokemon: Pokemon[];
  exp: number;
  isWinner: boolean;
}

export default function Pokedex({ pokemon, exp, isWinner }: PokedexProps) {
  return (
    <>
      <h1>Pokedex!</h1>
      <p>Total Experience: {exp}</p>
      <p>{isWinner ? 'WINNER!' : 'LOSER!'}</p>
      <div className="Pokedex">
        {pokemon.map((p) => (
          <Pokecard
            key={p.id}
            id={p.id}
            name={p.name}
            type={p.type}
            base_experience={p.base_experience}
          />
        ))}
      </div>
    </>
  );
}
