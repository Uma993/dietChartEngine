const Recipe = require("../models/recipes");

//CREATE - POST HTTP Method

const createRecipe = async(req,res)=>{
    try{
        const recipe = new Recipe(req.body);
        const savedRecipe = await recipe.save();
        res.status(201).json({
            success:true,
            message:"Recipe created",
            data:recipe
        });
    }
    catch(err){
        res.status(400).json({
            success:false,
            error:err.message
        });
    }
};

//ALL RECIPES - GET

const getAllRecipes = async(req,res)=>{
    try{
        const recipe =  await Recipe.find();
        res.json({recipe});
    }
    catch(err){
        res.status(400).json({
            success:false,
            error:err.message
        });
    }
}

//RECIPE BY ID - GET

const getRecipeByID = async(req,res)=>{
    try{
        const {id} = req.params;
        const recipe = await Recipe.findById(id);

        if(!recipe){
            res.status(404).json({
                success:false,
                message:"Recipe not found"
            });
        }

        res.json({recipe});
    }
    catch(err){
        res.status(400).json({
            success:false,
            error:err.message
        });
    }
}

module.exports = {
    createRecipe,
    getAllRecipes,
    getRecipeByID
};