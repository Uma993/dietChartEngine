import styles from '../modules/homePageModules/homePage.module.css'

function HomePage(){
    return(
        <>
            <div className={styles.container}>
                <div className = {styles.card}>
                    <div className = {styles.content}>
                        <h1>WELCOME BACK USER</h1>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage;