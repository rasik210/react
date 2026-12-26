const recipeDataSource = 
[
    {
        name: "Baked Salmon",
        ingredients: [
            { name: "Salmon", amount: 1, measurement: "l lb" },
            { name: "Pine Nuts", amount: 1, measurement: "cup" },
            { name: "Butter Lettuce", amount: 2, measurement: "cups" },
            { name: "Yellow Squash", amount: 1, measurement: "med" },
            { name: "Olive Oil", amount: 0.5, measurement: "cup" },
            { name: "Garlic", amount: 3, measurement: "cloves" }
        ],
        steps: [
            "Preheat the oven to 350 degrees.",
            "Spread the olive oil around a glass baking dish.",
            "Add the yellow squash and place in the oven for 30 mins.",
            "Add the salmon, garlic, and pine nuts to the dish.",
            "Bake for 15 minutes.",
            "Remove from oven. Add the lettuce and serve."
        ]
    },
    {
        name: "Fish Tacos",
        ingredients: [
            { name: "Whitefish", amount: 1, measurement: "l lb" },
            { name: "Cheese", amount: 1, measurement: "cup" },
            { name: "Iceberg Lettuce", amount: 2, measurement: "cups" },
            { name: "Tomatoes", amount: 2, measurement: "large" },
            { name: "Tortillas", amount: 3, measurement: "med" }
        ],
        steps: [
            "Cook the fish on the grill until cooked through.",
            "Place the fish on the 3 tortillas.",
            "Top them with lettuce, tomatoes, and cheese."
        ]
    }
];
const cookingStepsTitle = "Cooking Instructions";

let pageTitle = React.createElement("h1", {key: "pageTitle"}, "Delicious Recipes");
let recipes = [pageTitle];
// iterate the UI's data source array
recipeDataSource.forEach((element, index) => {
    recipes.push(React.createElement("h2", {key: "h2title" + index}, element.name));
    let ingredientList = element.ingredients.map((ingredient,indexLocal) => React.createElement("li", {key:indexLocal}, ingredient.name));
    recipes.push(React.createElement("ul", {key: "ul" + index}, ingredientList))
    recipes.push(React.createElement("h2", {key: "h2steps" + index}, cookingStepsTitle))
    let recipeSteps = element.steps.map((step,indexLocal) => React.createElement("p", {key:`${index}-${indexLocal}`}, step))
    recipes.push(...recipeSteps);
})

//update DOM
let targetDOMElement = document.getElementById("root");
ReactDOM.render(recipes, targetDOMElement);