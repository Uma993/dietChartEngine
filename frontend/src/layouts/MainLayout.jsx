import {Outlet} from 'react-router-dom'
import SideBar from '../components/mainLayout/SideBar'
import styles from '../modules/mainLayoutModules/mainLayout.module.css'

function MainLayout(){
    return(
        <>
            <SideBar></SideBar>
            <main className={styles.mainContent}>
                <Outlet></Outlet>
            </main>
        </>
    )
}

export default MainLayout;