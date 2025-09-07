import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const AddFoodRecipe = () => {

    const [recipeData, setRecipeData]=useState({})
    const navigate=useNavigate()
    const onHandleChange=(e)=>{
        console.log(e.target.files)
        let val=(e.target.name=="ingredients")?e.target.value.split(","):(e.target.type==="file")?e.target.files[0]:e.target.value
        setRecipeData(pre=>({...pre, [e.target.name]:val}))
    }
//     const onHandleSubmit = async (e) => {
//   e.preventDefault();

//   const formData = new FormData();
//   formData.append("title", recipeData.title);
//   formData.append("time", recipeData.time);
//   formData.append("instructions", recipeData.instructions);
//   formData.append("ingredients", recipeData.ingredients);
//   formData.append("imageUrl", recipeData.imageUrl); // must match backend field name

//   await axios.post("http://localhost:5000/recipe", formData, {
//     headers: { 
//         "Content-Type": "multipart/form-data",
//         'authorization':'bearer '+localStorage.getItem("token")
//      }
//   });

//   navigate("/");
// };

    const onHandleSubmit=async(e)=>{
        e.preventDefault()
        console.log(recipeData)
        await axios.post("http://localhost:5000/recipe", recipeData,{
            headers: {
                'Content-Type': 'multipart/form-data',
                'authorization':'bearer '+localStorage.getItem("token")
            }
        })
        .then(()=>navigate("/"))
    }
    return (    
         <>
            <div className='container'>
                <form className='form' onSubmit={onHandleSubmit}>
                    <div className='form-control'>
                        <label>Title</label>
                        <input type="text" className='input' name="title" onChange={onHandleChange}></input>
                    </div>
                    <div className='form-control'>
                        <label>Time</label>
                        <input type="text" className='input' name="time" onChange={onHandleChange}></input>
                    </div>
                    <div className='form-control'>
                        <label>Ingredients</label>
                        <textarea type="text" className='input-textarea' name="ingredients" rows="5" onChange={onHandleChange}></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Instructions</label>
                        <textarea type="text" className='input-textarea' name="instructions" rows="5" onChange={onHandleChange}></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Recipe Image</label>
                        <input type="file" className='input' name="imageUrl" onChange={onHandleChange}></input>
                    </div>
                    <button type="submit">Add Recipe</button>
                </form>
            </div>
        </>
    )       
}