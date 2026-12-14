import styles from '../modules/nutritionGrid.module.css';

function NutritionGrid({nutrition,title}){
    return(
        <>
            <h6>{title}</h6>
            <table className = {styles.grid}>
                <thead>
                    <tr className = {styles.titles}>
                    <th>Title</th>
                    <th>quantity</th>
                    <th>calories</th>
                    <th>protein</th>
                    <th>fat</th>
                    <th>carbs</th>
                    </tr>
                </thead>
                <tbody>
                        {
                            nutrition.map((values)=>(
                            <tr key = {values.title}>
                                <td>{values.title}</td>
                                <td>{values.quantity}</td>
                                <td>{values.Nutrition.calories}</td>
                                <td>{values.Nutrition.protein}</td>
                                <td>{values.Nutrition.fat}</td>
                                <td>{values.Nutrition.carbs}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}

export default NutritionGrid;