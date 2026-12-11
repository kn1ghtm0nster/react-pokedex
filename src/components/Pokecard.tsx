import '../styles/Pokecard.css';

import type { Pokemon } from '../interfaces/pokemon.interfaces';

// const POKE_API =
//   'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

const POKE_API = 'https://assets.pokemon.com/assets/cms2/img/pokedex/detail/';

const padToThree = (num: number) => (num <= 999 ? `00${num}`.slice(-3) : num);

export default function Pokecard({ id, name, type, base_experience }: Pokemon) {
  const imgSrc = `${POKE_API}${padToThree(id)}.png`;
  return (
    <div className="Pokecard">
      <h1 className="Pokecard-title">{name}</h1>
      <img src={imgSrc} alt={name} />
      <div className="Pokecard-data">Type: {type}</div>
      <div className="Pokecard-data">EXP: {base_experience}</div>
    </div>
  );
}
