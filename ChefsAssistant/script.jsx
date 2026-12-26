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

var targetDOMElement = document.getElementById("root");
var pageTitle = React.createElement("h1", {key: "pageTitle"}, "Delicious Recipes");

// first recipe
var recipe1Title = React.createElement("h2", {key: "r1title"}, data[0].name);
var recipe1Ingredient1 = React.createElement("li", {key:0}, data[0].ingredients[0].name);
var recipe1Ingredient2 = React.createElement("li", {key:1}, data[0].ingredients[1].name);
var recipe1Ingredient3 = React.createElement("li", {key:2}, data[0].ingredients[2].name);
var recipe1Ingredient4 = React.createElement("li", {key:3}, data[0].ingredients[3].name);
var recipe1Ingredient5 = React.createElement("li", {key:4}, data[0].ingredients[4].name);
var recipe1Ingredient6 = React.createElement("li", {key:5}, data[0].ingredients[5].name);

var recipe1Ingredients = React.createElement("ul", {key:"r1ul"}, [recipe1Ingredient1,
                                                            recipe1Ingredient2,
                                                            recipe1Ingredient3,
                                                            recipe1Ingredient4,
                                                            recipe1Ingredient5,
                                                            recipe1Ingredient6]);
var recipe1InstructionsTitle = React.createElement("h2", {key: "r1Instruction"}, "Cooking Instructions");
var recipe1Instruction1 = React.createElement("p", {key:0}, data[0].steps[0]);
var recipe1Instruction2 = React.createElement("p", {key:1}, data[0].steps[1]);
var recipe1Instruction3 = React.createElement("p", {key:2}, data[0].steps[2]);
var recipe1Instruction4 = React.createElement("p", {key:3}, data[0].steps[3]);
var recipe1Instruction5 = React.createElement("p", {key:4}, data[0].steps[4]);
var recipe1Instruction6 = React.createElement("p", {key:5}, data[0].steps[5]);

// second recipe
var recipe2Title = React.createElement("h2", {key: "r2title"}, "Fish Tacos");
var recipe2Ingredient1 = React.createElement("li", {key:0}, data[1].ingredients[0].name);
var recipe2Ingredient2 = React.createElement("li", {key:1}, data[1].ingredients[1].name);
var recipe2Ingredient3 = React.createElement("li", {key:2}, data[1].ingredients[2].name);
var recipe2Ingredient4 = React.createElement("li", {key:3}, data[1].ingredients[3].name);
var recipe2Ingredient5 = React.createElement("li", {key:4}, data[1].ingredients[4].name);

var recipe2Ingredients = React.createElement("ul", {key:"r2ul"}, [recipe2Ingredient1,
                                                            recipe2Ingredient2,
                                                            recipe2Ingredient3,
                                                            recipe2Ingredient4,
                                                            recipe2Ingredient5]);
var recipe2InstructionsTitle = React.createElement("h2", {key: "r2Instruction"}, "Cooking Instructions");
var recipe2Instruction1 = React.createElement("p", {key:"r20"}, data[1].steps[0]);
var recipe2Instruction2 = React.createElement("p", {key:"r21"}, data[1].steps[1]);
var recipe2Instruction3 = React.createElement("p", {key:"r22"}, data[1].steps[2]);


ReactDOM.render([pageTitle, 
                recipe1Title, 
                recipe1Ingredients, 
                recipe1InstructionsTitle,
                recipe1Instruction1,
                recipe1Instruction2,
                recipe1Instruction3,
                recipe1Instruction4,
                recipe1Instruction5,
                recipe1Instruction6,
                recipe2Title,
                recipe2Ingredients,
                recipe2InstructionsTitle,
                recipe2Instruction1,
                recipe2Instruction2,
                recipe2Instruction3
                ], targetDOMElement);