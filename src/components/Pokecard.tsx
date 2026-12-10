import '../styles/Pokecard.css';

interface Pokemon {
  id: number;
  name: string;
  type: string;
  exp: number;
}

const POKE_API =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

export default function Pokecard({ id, name, type, exp }: Pokemon) {
  const imgSrc = `${POKE_API}${id}.png`;
  return (
    <div className="Pokecard">
      <h1>{name}</h1>
      <img src={imgSrc} alt={name} />
      <div>Type: {type}</div>
      <div>EXP: {exp}</div>
    </div>
  );
}
