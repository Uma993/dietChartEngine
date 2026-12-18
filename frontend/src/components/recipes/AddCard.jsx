import styles from '../../modules/recipeModules/addCard.module.css';
import NewCardModal from './NewCardModal';
import {useState} from 'react';

function AddCard({submitRecipe}){

    const [newModalLoaded,setLoaded] = useState(false);

    return(
        <>
            <section className={styles.container}>
                <div className={styles.card} onClick = {()=>setLoaded(true)}>
                    <div className={styles.content}>
                        <div className={styles.h6} onClick={()=>setLoaded(false)} >&#43;</div>
                    </div>
                </div>       
            </section>

            {newModalLoaded && (
                <NewCardModal onClose = {()=>setLoaded(false)} submit = {submitRecipe}></NewCardModal>
            )}
        </>
    );
}

export default AddCard;