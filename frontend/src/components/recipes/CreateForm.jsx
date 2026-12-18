import styles from '../../modules/recipeModules/createForm.module.css';
import {useState,Fragment} from 'react';

function CreateForm({newRecipe,entireRecipe,updateRecipe}){

    const [recipe,setRecipe] = useState(entireRecipe||{
        title:"",
        Ingredients:[{
            title: "",
            quantity:  0,
            Nutrition:{
                calories: 0,
                protein: 0,
                fat: 0,
                carbs: 0,
            }
    }]
    });

    function updateIngredient(index,field,value){
        const newList = recipe.Ingredients.map((ing,i)=>{
            if(i===index){
                if(["calories","protein","fat","carbs"].includes(field)){
                    return{
                        ...ing,
                        Nutrition:{
                            ...ing.Nutrition,
                            [field]:Number(value)
                        }
                    };
                }

                if (field === "quantity") {
                    return { ...ing, quantity: Number(value) };
                }   

                return {...ing,[field]:value};
            }

            return ing;
        });
        setRecipe({...recipe,Ingredients:newList});
    }


    return(
        <>
            <form className = {styles.form}>
                <label htmlFor = "recipeTitle">Enter Title</label><br></br>
                <input type="text" id="recipeTitle" name="recipeTitle" value = {recipe.title} onChange={(e)=>setRecipe({...recipe, title: e.target.value})}></input><br></br>


                {recipe.Ingredients.map((ing,index)=>(
                    <Fragment key={index}>
                    <label htmlFor = "recipeTitle">Enter Ingredient</label><br></br>
                    <input type="text" id={`ingredientTitle${index}`} value = {ing.title} onChange={(e)=>updateIngredient(index,"title",e.target.value)}></input><br></br>

                    <label htmlFor = "quantity">Enter Quantity</label><br></br>
                    <input type="number" id={`quantity${index}`} value = {ing.quantity} onChange={(e)=>updateIngredient(index,"quantity",e.target.value)}></input><br></br>

                    <label htmlFor = "calories">Enter calories</label><br></br>
                    <input type="number" step="any" id={`calories${index}`} value = {ing.Nutrition.calories} onChange={(e)=>updateIngredient(index,"calories",e.target.value)}></input><br></br>

                    <label htmlFor = "protein">Enter Protein</label><br></br>
                    <input type="number" step="any" id={`protein${index}`} value = {ing.Nutrition.protein} onChange={(e)=>updateIngredient(index,"protein",e.target.value)}></input><br></br>

                    <label htmlFor = "fat">Enter Fat</label><br></br>
                    <input type="number" step="any" id={`fat${index}`} value = {ing.Nutrition.fat} onChange={(e)=>updateIngredient(index,"fat",e.target.value)}></input><br></br>

                    <label htmlFor = "carbs">Enter Carbs</label><br></br>
                    <input type="number" step="any" id={`carbs${index}`} value = {ing.Nutrition.carbs} onChange={(e)=>updateIngredient(index,"carbs",e.target.value)}></input><br></br>
                    </Fragment>
                ))}

                <div className={styles.h6} onClick={()=>setRecipe(
                    prev => ({
                        ...prev,
                        Ingredients:[
                            ...prev.Ingredients,
                            {
                                title: "",
                                quantity:  0,
                                Nutrition:{
                                    calories: 0,
                                    protein: 0,
                                    fat: 0,
                                    carbs: 0,
                                }
                            }
                        ]
                    })
                )} >&#43;</div>
                


                

                <button type="button" className = {styles.b} onClick = {()=>{
                    if(entireRecipe){
                        updateRecipe(entireRecipe._id,recipe);
                    }
                    else{
                        newRecipe(recipe)}
                    }}>save recipe</button>


            </form>
        </>
    )
}

export default CreateForm;