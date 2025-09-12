fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
.then((response) => response.json())
.then((data) =>(data.meals.forEach(Element=>{
    console.log(Element.strMeal)
    console.log(Element.strCategory)
    console.log(Element.strArea)
    console.log(Element.strInstructions)
})));