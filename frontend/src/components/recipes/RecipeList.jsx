import styles from '../../modules/recipeModules/recipeList.module.css';
import RecipeCard from './RecipeCard';
import AddCard from './AddCard';
function RecipeList({recipes, onCreate, onDelete, onUpdate}){
    return(
    <div className = {styles.list}>
        {recipes.map((card)=>(
            <RecipeCard key = {card._id} recipe = {card} deleteRecipe = {onDelete} updateRecipe = {onUpdate}></RecipeCard>
        ))}
        <AddCard submitRecipe = {onCreate}></AddCard>
    </div>
    );
}

export default RecipeList;