const express = require("express");
const { createRecipe,
        getAllRecipes,
        getRecipeByID,
        updateRecipeByID
} =  require("../controllers/recipeController");
const router = require("express").Router();

//Create route = POST
router.post("/",createRecipe);

//Read route = GET
router.get("/",getAllRecipes);

//Read recipe by id = GET
router.get("/:id",getRecipeByID);

//Update recipe by id = PUT
router.put("/:id",updateRecipeByID);
module.exports = router;