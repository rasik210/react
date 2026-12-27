import Recipe from './recipe.js'

function Menu({title, recipeData}) {
    const pageTitle = React.createElement("h1", {key: "pageTitle"}, title);
    let recipes = [pageTitle];
    // iterate the UI's data source array
    recipeData.forEach((element, index) => {
        recipes.push(<Recipe key= {"recipe-" + index} name={element.name} ingredients={element.ingredients} steps={element.steps} />);
    })
    return recipes;
}

export default Menu;