import './App.css';

import Pokecard from './components/Pokecard';

function App() {
  return (
    <>
      <Pokecard id={4} name="Charmander" type="fire" exp={62} />
    </>
  );
}

export default App;
