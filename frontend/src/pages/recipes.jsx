import {useState,useEffect} from 'react';
import styles from '../modules/loadScreen.module.css';
import RecipeList from '../components/RecipeList';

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

    return(
        <RecipeList recipes={items} onCreate = {createRecipe}></RecipeList>
    );
}


export default Recipes;