import styles from '../modules/RecipeList.module.css';
import RecipeCard from './RecipeCard';
function RecipeList({recipes}){
    return(
    <div className = {styles.list}>
        {recipes.map((card)=>(
            <RecipeCard key = {card._id} recipe = {card}></RecipeCard>
        ))}
    </div>
    );
}

export default RecipeList;