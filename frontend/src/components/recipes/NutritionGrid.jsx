import styles from '../../modules/recipeModules/nutritionGrid.module.css';

function NutritionGrid({nutrition,title}){

    const totals = nutrition.reduce((acc,item)=>({
        calories: acc.calories + item.Nutrition.calories,
        protein: acc.protein + item.Nutrition.protein,
        fat: acc.fat + item.Nutrition.fat,
        carbs: acc.carbs + item.Nutrition.carbs
    }),{calories:0,protein:0,fat:0,carbs:0});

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
                <tfoot>
                    <tr>
                        <td colSpan="2">Total</td>
                        <td>{totals.calories.toFixed(0)}</td>
                        <td>{totals.protein.toFixed(0)}</td>
                        <td>{totals.fat.toFixed(0)}</td>
                        <td>{totals.carbs.toFixed(0)}</td>
                    </tr>
                </tfoot>
            </table>
        </>
    )
}

export default NutritionGrid;