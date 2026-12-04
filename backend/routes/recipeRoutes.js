const express = require("express");
const { createRecipe } =  require("../controllers/recipeController");
const router = require("express").Router();

//Create route - POST
router.post("/",createRecipe);

module.exports = router;