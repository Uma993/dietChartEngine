import styles from '../../modules/recipeModules/nutritionModal.module.css';
import NutritionGrid from './NutritionGrid';
import NewCardModal from './NewCardModal';
import {useState} from 'react';

function NutritionModal({ entireRecipe,onClose,deleteButton,updateButton }){
    const [editModal,setLoaded] = useState(false);    
    return(
        <>
            <div className = {styles.modal} onClick = {onClose}>
                <div className = {styles.modalContent} onClick ={(e)=>e.stopPropagation()}>
                    <span className={styles.close} onClick={onClose}>&times;</span>
                    <span onClick = {()=>deleteButton(entireRecipe._id)} className = {styles.deleteButton}>&#128465;</span>
                    <span onClick={()=>setLoaded(true)} className = {styles.updateButton}>&#9998;</span>
                    <NutritionGrid nutrition = {entireRecipe.Ingredients} title = {entireRecipe.title}></NutritionGrid>
                </div>
            </div>

            {editModal && (
                <NewCardModal onClose = {()=>setLoaded(false)}  update = {updateButton} entireRecipe = {entireRecipe}></NewCardModal>
            )}
        </>
    );
}

export default NutritionModal;