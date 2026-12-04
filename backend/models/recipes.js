const mongoose = require('mongoose');
const {Schema} = mongoose;

const nutritionSchema = new Schema({
    calories: {
        type: Number,
        required:true
    },
    protein: {
        type: Number,
        required:true
    },
    fat: {
        type: Number,
        required:true
    },
    carbs: {
        type: Number,
        required:true
    },
    _id:false
});

const ingredientSchema = new Schema({
    title: {
        type:String,
        required:true
    },
    quantity: {
        type:Number,
        required:true
    },
    Nutrition: {
        type:nutritionSchema
    },
    _id:false
});


const recipeSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    Ingredients:{
        type:[ingredientSchema],
        required:true
    }
});

const recipe = mongoose.model('recipe',recipeSchema);
module.exports = recipe;
