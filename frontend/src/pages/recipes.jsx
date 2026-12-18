import {useState,useEffect} from 'react';
import styles from '../modules/recipeModules/loadScreen.module.css';
import RecipeList from '../components/recipes/RecipeList';

function Recipes(){
    const [items,setItems] = useState([]);
    const [dataIsLoaded,setLoaded] = useState(false);
    const API_URL = "http://localhost:5001/api/recipe";


    useEffect(()=>{
        fetch(API_URL).then((res)=>res.json()).then((json)=>{setItems(json.recipe);setLoaded(true)})},[]);
    
    
    if(!dataIsLoaded){
        return(
            <div className={styles.card}>
                <div className={styles.loader}>
                    <p>loading</p>
                    <div className={styles.words}>
                        <span className={styles.word}>recipes</span>
                        <span className={styles.word}>recipe cards</span>
                        <span className={styles.word}>recipe lists</span>
                        <span className={styles.word}>nutrition</span>
                        <span className={styles.word}>ingredients</span>
                    </div>
                </div>
            </div>
        )
    }

    async function createRecipe(items){
        const res = await fetch(API_URL,{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(items),
        });

        const result = await res.json();
        if(res.ok){
            setItems(prev=>[...prev,result.data]);
        }
        else{
            console.log(result.error);
        }
    }

    async function deleteRecipe(id){
        const res = await fetch(`${API_URL}/${id}`,{
            method:"DELETE",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(items),
        });

        const result = await res.json();

        if(res.ok){
            setItems(items.filter(result => result._id !== id));
        }
        else{
            console.log(result.error);
        }
    }

    async function updateRecipe(id,updatedItem){
        const res = await fetch(`${API_URL}/${id}`,{
            method: "PUT",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(updatedItem),
        });

        const result = await res.json();
        if(res.ok){
            setItems(prev => 
                prev.map(recipe => 
                    recipe._id === id ? result.recipe : recipe
                )
            );
        }
        else{
            console.log(result.error);
        }
    }
    console.log("items:", items);
    return(
        <RecipeList recipes={items} onCreate = {createRecipe} onDelete = {deleteRecipe} onUpdate = {updateRecipe}></RecipeList>
    );
}


export default Recipes;