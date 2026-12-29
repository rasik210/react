import Recipe from './recipe.js'

function Menu({title, recipeData}) {
    return (
        <article>
            <header>
                <h1>{title}</h1>
            </header>
            {recipeData.map((element, index) => (
                <Recipe 
                    key={"recipe-" + index} 
                    name={element.name} 
                    ingredients={element.ingredients} 
                    steps={element.steps} />
            ))}
        </article>
    );
}

export default Menu;