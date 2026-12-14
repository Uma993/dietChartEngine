import styles from '../modules/addCard.module.css';

function AddCard(){
    return(
        <section className={styles.container}>
            <div className={styles.card}>
                <div className={styles.content}>
                    <div className={styles.h6}>&#43;</div>
                </div>
            </div>       
        </section>
    );
}

export default AddCard;