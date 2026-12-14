import '../modules/newCardModal.module.css';

function newCardModal(){
    return(
        <div className = {styles.modal} onClick = {onClose}>
            <div className = {styles.modalContent} onClick ={(e)=>e.stopPropagation()}>
                <span className={styles.close} onClick={onClose}>&times;</span>
            </div>
        </div>
    );
}

export default newCardModal;