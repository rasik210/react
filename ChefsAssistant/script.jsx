const data = 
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
var pageTitle = React.createElement("h1", {key: "pageTitle"}, "Delicious Recipes");

// first recipe
var recipe1Title = React.createElement("h2", {key: "r1title"}, data[0].name);
var ingredientList = data[0].ingredients.map((ingredient,index) => React.createElement("li", {key:index}, ingredient.name))
var recipe1Ingredients = React.createElement("ul", {key:"r1ul"}, ingredientList);
var recipe1StepsTitle = React.createElement("h2", {key: "r1Instruction"}, cookingStepsTitle);
var recipe1Steps = data[0].steps.map((step,index) => React.createElement("p", {key:index}, step))

// second recipe
var recipe2Title = React.createElement("h2", {key: "r2title"}, data[1].name);
ingredientList = data[1].ingredients.map((ingredient,index) => React.createElement("li", {key:index}, ingredient.name))
var recipe2Ingredients = React.createElement("ul", {key:"r2ul"}, ingredientList);
var recipe2StepsTitle = React.createElement("h2", {key: "r2Instruction"}, cookingStepsTitle);
var recipe2Steps = data[1].steps.map((step,index) => React.createElement("p", {key:index}, step))

//update DOM
var targetDOMElement = document.getElementById("root");
ReactDOM.render([pageTitle, 
                recipe1Title, 
                recipe1Ingredients, 
                recipe1StepsTitle,
                ...recipe1Steps,
                recipe2Title,
                recipe2Ingredients,
                recipe2StepsTitle,
                ...recipe2Steps
                ], targetDOMElement);