import '../styles/Pokecard.css';

import type { Pokemon } from '../interfaces/pokemon.interfaces';

const POKE_API =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

export default function Pokecard({ id, name, type, base_experience }: Pokemon) {
  const imgSrc = `${POKE_API}${id}.png`;
  return (
    <div className="Pokecard">
      <h1>{name}</h1>
      <img src={imgSrc} alt={name} />
      <div>Type: {type}</div>
      <div>EXP: {base_experience}</div>
    </div>
  );
}
