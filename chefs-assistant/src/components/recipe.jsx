function Recipe({name, ingredients, steps}) {
        return (
            <section>
                <h2>{name}</h2>
                <ul>
                    {ingredients.map((ingredient, index) => (
                        <li key={name + "-li-" + index}>{ingredient.name}</li>
                    ))}
                </ul>
                <section>
                    <h2>Cooking Instructions</h2>
                    {steps.map((step, index) => (
                        <p key={`${name}-p-${index}`}>{step}</p>
                    ))}
                </section>
            </section>
        );
}

export default Recipe;