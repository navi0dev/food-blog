const Recipes=require("../models/recipe")   
const multer  = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './public/images')
    },
    filename: function (req, file, cb) {
      const filename = Date.now() + '-' + file.fieldname
      cb(null, filename)
    }
  })
  
const upload = multer({ storage: storage })

const getRecipes=async(req,res)=>{
    const recipes=await Recipes.find()
    return res.json(recipes)
}
const getRecipe=async(req,res)=>{
    const recipe=await Recipes.findById(req.params.id)
    return res.json(recipe)
}
const addRecipe=async(req,res)=>{
    console.log(req.user)
    const {title, ingredients, instructions, time}=req.body

    if(!title || !ingredients || !instructions){
        res.json({error:"Please fill all the fields"})
    }
    const newRecipe=await Recipes.create({
        title, ingredients, instructions, time, imageUrl: req.file ? req.file.filename : null, 
        createdBy:req.user.id
    })
    return res.json(newRecipe)
}
const editRecipe=async(req,res)=>{
    const {title, ingredients, instructions, time}=req.body
    if(typeof ingredients === 'string'){
        req.body.ingredients = ingredients.split(',');
    }
    let recipe=await Recipes.findById(req.params.id)
    try{
        if(recipe){
            const imageUrl = req.file?.filename ? req.file.filename : recipe.imageUrl;
            await Recipes.findByIdAndUpdate(req.params.id, {...req.body,imageUrl}, {new:true})
            res.json({title, ingredients, instructions, time})
        }
    }catch(err){
        return res.status(404).json({error:"Recipe not found"})
    }
}
const deleteRecipe=async(req,res)=>{
    try{
        const recipe=await Recipes.findByIdAndDelete(req.params.id)
        if (!recipe) {
            return res.status(404).json({ error: "Recipe not found" });
        }
        return res.json({ message: "Recipe deleted successfully" });
    } catch (err) {
        return res.status(500).json({ error: "Server error" });
    }
}

module.exports={getRecipes, getRecipe, editRecipe, addRecipe, deleteRecipe, upload}