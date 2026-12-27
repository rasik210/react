// Menu component
function Menu({title, recipeData}) {
    const pageTitle = React.createElement("h1", {key: "pageTitle"}, title);
    let recipes = [pageTitle];
    // iterate the UI's data source array
    recipeData.forEach((element, index) => {
        recipes.push(<Recipe key= {"recipe-" + index} name={element.name} ingredients={element.ingredients} steps={element.steps} />);
    })
    return recipes;
}

// Recipe component
function Recipe({name, ingredients, steps}) {
        const cookingStepsTitle = "Cooking Instructions";
        let recipeInstance = [];
        recipeInstance.push(React.createElement("h2", {key: name + "-h2-title"}, name));
        const ingredientList = ingredients.map((ingredient,index) => React.createElement("li", {key: name + "-li-" + index}, ingredient.name));
        recipeInstance.push(React.createElement("ul", {key: name + "-ul"}, ingredientList));
        recipeInstance.push(React.createElement("h2", {key: name + "-h2-steps"}, cookingStepsTitle));
        const recipeSteps = steps.map((step, index) => React.createElement("p", {key:`${name}-p-${index}`}, step));
        recipeInstance.push(...recipeSteps);
        return recipeInstance;
}


// integration with HTML DOM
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

// update DOM
let targetDOMElement = document.getElementById("root");
ReactDOM.render(
    <Menu  title="Delicious Recipes" recipeData={recipeDataSource} />
    , targetDOMElement);