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

export default Recipe;