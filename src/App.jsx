import { useState, useEffect } from 'react';
import './App.css';

function Dish() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
      .then((response) => response.json())
      .then((data) =>
        data.meals.forEach(() => {
        setMeals(data.meals); 
        console.log(data.meals);
        }));

  }, []);

  return (

    <article className="App">
 
      <h1>Meal List</h1>

      {meals.map((meal) => (
        <div key={meal.idMeal} className="meal-card">
          <h2>{meal.strMeal}</h2>
          <ul>
            <li><strong>Category:</strong> {meal.strCategory}</li>
            <li><strong>Area:</strong> {meal.strArea}</li>
            <li><strong>Instructions:</strong> {meal.strInstructions}</li>
            <img src={meal.strMealThumb} alt={meal.strMeal} width="200" />
          </ul>
        </div>
      ))}




    </article>
  );
}

export default Dish;
