import Recipe from './recipe.js'

function Menu({title, recipeData}) {
    return (
        <>
            <h1>{title}</h1>
            {recipeData.map((element, index) => (
                <Recipe 
                    key={"recipe-" + index} 
                    name={element.name} 
                    ingredients={element.ingredients} 
                    steps={element.steps} />
            ))}
        </>
    );
}

export default Menu;