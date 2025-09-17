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

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
      .then((res) => res.json())
      .then((data) => setMeals(data.meals || []));
  }, []);

  const mealArticles = meals.map((meal) => (
    <Dish key={meal.idMeal} meal={meal} />
  ));

  return (
    <section>
      <h1>Meal List</h1>
      {meals.length === 0 ? <p>No meals found.</p> : mealArticles}
    </section>
  );
}

export default Meals;
