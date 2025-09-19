import { useState, useEffect } from "react";

function LetterButtons({ setLetter }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={() => setLetter("a")}>A</button>
      <button onClick={() => setLetter("b")}>B</button>
      <button onClick={() => setLetter("c")}>C</button>
    </div>
  );
}
function Dish({ meal }) {
  return (
    <article style={{ marginBottom: "20px" }}>
      <h2>{meal.strMeal}</h2>
      <p><strong>Category:</strong> {meal.strCategory}</p>
      <p><strong>Area:</strong> {meal.strArea}</p>
      <img src={meal.strMealThumb} alt={meal.strMeal} width="200" />
    </article>
  );
}

function App() {
  const [letter, setLetter] = useState("a");  
  const [meals, setMeals] = useState([]);     
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [letter]); 

  return (
    <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Menukaart</h1>
    
      <LetterButtons setLetter={setLetter} />

      {loading && <p>Bezig met laden...</p>}
      {!loading && meals.length === 0 && <p>Geen gerechten gevonden.</p>}


      {meals.map((meal) => (
        <Dish key={meal.idMeal} meal={meal} />
      ))}
    </main>
  );
}

export default App;
