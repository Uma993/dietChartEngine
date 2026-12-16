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
            return res.status(404).json({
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

//Find recipe by id and update - PUT

const updateRecipeByID = async(req,res)=>{
    try{
        const {id} = req.params;
        const recipe = await Recipe.findByIdAndUpdate(id,{$set: req.body},{
            new:true,
            runValidators : true
        });

        if(!recipe){
            return res.status(404).json({
                success:false,
                message:"recipe not found"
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

//Find Recipe by ID and Delete - DELETE

const deleteRecipeByID = async(req,res)=>{
    try{
        const {id} = req.params;
        const recipe = await Recipe.findByIdAndDelete(id);

        if(!recipe){
            return res.status(404).json({
                sucess:false,
                message:"recipe not found"
            });
        }

        res.json({
            success:true,
            message:"recipe deleted successfully",
            data:{
                recipe_id:id,
                title:recipe.title
            }
        });
    }
    catch(err){
        res.status(400).json({
            sucess:false,
            error:err.message
        });
    }
}

module.exports = {
    createRecipe,
    getAllRecipes,
    getRecipeByID,
    updateRecipeByID,
    deleteRecipeByID
};