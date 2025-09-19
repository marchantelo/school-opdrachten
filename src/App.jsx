import { useState } from "react";
import Meals from "./Dish";
import "./App.css";

function LetterButtons({ setLetter }) {
  return (
    <div>
      <button onClick={() => setLetter("a")}>A</button>
      <button onClick={() => setLetter("b")}>B</button>
      <button onClick={() => setLetter("c")}>C</button>
    </div>
  );
}

function App() {

  const [letter, setLetter] = useState("a");

  return (
    <div className="App">
      <h1>Welkom bij de Maaltijden App</h1>
      <LetterButtons setLetter={setLetter} />
   
      <Meals letter={letter} />
    </div>
  );
}

export default App;
