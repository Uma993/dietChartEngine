import styles from '../modules/nutritionModal.module.css';
import NutritionGrid from './NutritionGrid';

function NutritionModal({ entireRecipe,onClose,deleteButton }){    
    return(
        <div className = {styles.modal} onClick = {onClose}>
            <div className = {styles.modalContent} onClick ={(e)=>e.stopPropagation()}>
                <span className={styles.close} onClick={onClose}>&times;</span>
                <span onClick = {()=>deleteButton(entireRecipe._id)} className = {styles.deleteButton}>&#128465;</span>
                <NutritionGrid nutrition = {entireRecipe.Ingredients} title = {entireRecipe.title}></NutritionGrid>
            </div>
        </div>
    );
}

export default NutritionModal;