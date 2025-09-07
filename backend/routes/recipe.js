const express=require("express")
const {getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe, upload}=require("../controller/recipe")
const verifyToken = require("../middleware/auth")
const router=express.Router()

router.get("/",getRecipes)  //Get all the recipes
router.get("/:id",getRecipe)  //Get recipe by id
router.post("/", upload.single('imageUrl'),verifyToken, addRecipe) //Add a new recipe
router.put("/:id", upload.single('imageUrl'), editRecipe) //Update a recipe by id
router.delete("/:id", deleteRecipe) //Delete a recipe by id

module.exports=router