import styles from '../../modules/mainLayoutModules/sideBar.module.css';
import {NavLink} from 'react-router-dom';

function SideBar(){
    return(
        <div className={styles.sideBar}>
            <NavLink to="/homePage" className={
                ({isActive})=>
                    isActive? `${styles.homePage} ${styles.active}` : styles.homePage
            }>Home Page</NavLink>
            <NavLink to="/recipes" className={
                ({isActive})=>
                    isActive? `${styles.recipeLink} ${styles.active}` : styles.recipeLink
            }>Recipes</NavLink>
        </div>
    );
}

export default SideBar;