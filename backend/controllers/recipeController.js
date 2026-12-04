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

module.exports = {
    createRecipe
};