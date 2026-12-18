import {useState} from 'react';
import styles from '../../modules/recipeModules/recipeCard.module.css';
import NutritionModal from './NutritionModal';
function RecipeCard({recipe,deleteRecipe,updateRecipe}){

    const [modalLoaded,setLoaded] = useState(false);
    
    return(
        <>
            <section className={styles.container}>
                <div className={styles.card} onClick={()=>setLoaded(true)}  >
                    <div className={styles.content}>
                        <div className={styles.h6}> {recipe.title}</div>
                    </div>
                </div>       
            </section>

            {modalLoaded &&(
                <NutritionModal onClose = {()=>setLoaded(false)} entireRecipe = {recipe} deleteButton = {deleteRecipe} updateButton = {updateRecipe}></NutritionModal>
            )}


        </>
    )
}

export default RecipeCard;