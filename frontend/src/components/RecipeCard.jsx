import styles from '../modules/recipeCard.module.css';
function RecipeCard({recipe}){
    return(
        <section className={styles.container}>
            <div className={styles.card}>
                <div className={styles.content}>
                    <p className={styles.logo}>{recipe._id}</p>
                    <div className={styles.h6}> {recipe.title}</div>
                    <div className={styles.hover_content}>
                        {recipe.Ingredients.map((ingredient, index) => (
                            <div key={index}>
                                <p>{ingredient.title}</p>
                                <p>Quantity: {ingredient.quantity}</p>
                                {ingredient.Nutrition && (
                                    <div>
                                        <p>Calories: {ingredient.Nutrition.calories}</p>
                                        <p>Protein: {ingredient.Nutrition.protein}</p>
                                        <p>Fat: {ingredient.Nutrition.fat}</p>
                                        <p>Carbs: {ingredient.Nutrition.carbs}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>       
        </section>
    )
}

export default RecipeCard;