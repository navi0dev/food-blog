import { Link, useLoaderData } from "react-router-dom";
import image from '../assets/image.png'
import { MdWatchLater } from 'react-icons/md';
import { FaHeart } from 'react-icons/fa';
import { FaEdit } from 'react-icons/fa';
import {useEffect, useState} from 'react'
import { AiFillDelete } from 'react-icons/ai';
import axios from "axios";

export default function RecipeItems({children}) {
    const allRecipes=useLoaderData()
    const [recipes, setRecipes]=useState()
    const [isFavRecipe, setIsFavRecipe]=useState(false)
    let path=window.location.pathname==="/myRecipe"?true:false
    let favItems=JSON.parse(localStorage.getItem("fav"))||[]
    console.log(allRecipes)

    useEffect(()=>{
        setRecipes(allRecipes)
    },[allRecipes])

    const onDelete=async(id)=>{
        await axios.delete(`http://localhost:5000/recipe/${id}`)
            .then((res)=>console.log(res))
        setRecipes(allRecipes=> allRecipes.filter(item=>item._id!==id))
        let filterItem=favItems.filter(recipe=>recipe._id!==id)
        localStorage.setItem("fav", JSON.stringify(filterItem))

    }
    const favRecipe=(item)=>{
        let filterItem=favItems.filter(recipe=>recipe._id!==item._id)
        favItems=favItems.filter(recipe=>recipe._id === item._id).length==0? [...favItems, item]:filterItem
        localStorage.setItem("fav", JSON.stringify(favItems))
        setIsFavRecipe(!isFavRecipe)
    }
    return(
        <>
            <div className="card-container">
                {
                    allRecipes?.map((item, index)=>{
                        return(
                            <div key={index} className="card">
                                <img src={`http://localhost:5000/images/${item.imageUrl}`} width="120px" height="100px" alt="" />
                                <div className="card-body">
                                    <div className="title">{item.title}</div>
                                    <div className="icons">
                                        <div className="time"><MdWatchLater></MdWatchLater>{item.time}</div>
                                        {
                                            (!path) ? <FaHeart onClick={()=>favRecipe(item)}
                                            style={{color:(favItems.some(res=>res._id===item._id))?"red":""}} />:
                                                <div className="action">
                                                    <Link to={`/editRecipe/${item._id}`}>
                                                        <FaEdit></FaEdit>
                                                    </Link>
                                                    <AiFillDelete onClick={()=>onDelete(item._id)} className="deleteIcon"></AiFillDelete>
                                                </div>
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    }
                )}            
            </div>
        </>
    )
}