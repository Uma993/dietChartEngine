import styles from '../../modules/recipeModules/newCardModal.module.css';
import CreateForm from './CreateForm';
function NewCardModal({onClose,submit,update,entireRecipe}){
    return(
        <div className = {styles.modal} onClick = {onClose}>
            <div className = {styles.modalContent} onClick ={(e)=>e.stopPropagation()}>
                <span className={styles.close} onClick={onClose}>&times;</span>
                <h6>Create new recipe</h6>
                <CreateForm newRecipe = {submit} updateRecipe = {update} entireRecipe = {entireRecipe}></CreateForm>
            </div>
        </div>
    );
}

export default NewCardModal;