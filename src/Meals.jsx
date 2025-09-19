import { useState, useEffect } from "react";

function Dish({ meal }) {
  const [title, setTitle] = useState(meal.strMeal);

  const handleEdit = () => {
    const newTitle = prompt("Voer een nieuwe titel in:", title);
    if (newTitle && newTitle.trim() !== "") {
      setTitle(newTitle);
    }
  };

  return (
    <article style={{ position: "relative", marginBottom: "20px" }}>
      <h2>{title}</h2>
      <img
        src="https://cdn.webshopapp.com/shops/338907/files/417643009/roller.jpg"
        alt="Edit title"
        width="20"
        style={{ cursor: "pointer", marginLeft: "10px" }}
        onClick={handleEdit}
      />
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
