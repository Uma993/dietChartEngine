import styles from '../modules/recipeList.module.css';
import RecipeCard from './RecipeCard';
import AddCard from './AddCard';
function RecipeList({recipes, onCreate}){
    return(
    <div className = {styles.list}>
        {recipes.map((card)=>(
            <RecipeCard key = {card._id} recipe = {card}></RecipeCard>
        ))}
        <AddCard submitRecipe = {onCreate}></AddCard>
    </div>
    );
}

export default RecipeList;