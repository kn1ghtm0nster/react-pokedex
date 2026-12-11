import '../styles/Pokedex.css';

import type { Pokemon } from '../interfaces/pokemon.interfaces';
import Pokecard from './Pokecard';

interface PokedexProps {
  pokemon: Pokemon[];
  exp: number;
  isWinner: boolean;
}

export default function Pokedex({ pokemon, exp, isWinner }: PokedexProps) {
  let title;
  if (isWinner) {
    title = <h1 className="Pokedex-winner">Winning Hand</h1>;
  } else {
    title = <h1 className="Pokedex-loser">Losing Hand</h1>;
  }
  return (
    <div className="Pokedex">
      <div className="Pokedex-header">
        {title}
        <h4>Total Experience: {exp}</h4>
      </div>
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
  );
}
