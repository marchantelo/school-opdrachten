import { useState, useEffect } from "react";
import "./App.css";

function Dish({ meal }) {
  return (
    <article>
      <h2>{meal.strMeal}</h2>
      <p><strong>Category:</strong> {meal.strCategory}</p>
      <p><strong>Area:</strong> {meal.strArea}</p>
      <p><strong>Instructions:</strong> {meal.strInstructions}</p>
      <img src={meal.strMealThumb} alt={meal.strMeal} width="200" />
    </article>
  );
}

function Meals() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Loading meals...</p>;
  }

  if (meals.length === 0) {
    return <p>No meals found.</p>;
  }

  return (
    <section>
      <h1>Meal List</h1>
      {meals.map((meal) => (
        <Dish key={meal.idMeal} meal={meal} />
      ))}
    </section>
  );
}

export default Meals;
