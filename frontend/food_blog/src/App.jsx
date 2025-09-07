import React from 'react'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from './pages/home'
import './App.css'
import MainNavigation from './components/MainNavigation'
import axios from 'axios'
import { AddFoodRecipe } from './pages/AddFoodRecipe'
import { NavLink } from 'react-router-dom'
import EditRecipe from './pages/EditRecipe'
const getAllRecipes = async () => {
  let allRecipes=[]
  await axios.get("http://localhost:5000/recipe").then((res)=>{
    allRecipes=res.data
  })
  return allRecipes
};

const getMyRecipes = async () => {
  let user=JSON.parse(localStorage.getItem("user"))
  let allRecipes=await getAllRecipes()
  return allRecipes.filter(item=>item.createdBy==user.id)
}
const getFavRecipes = async () => {
  return JSON.parse(localStorage.getItem("fav"))
}
const router = createBrowserRouter([
  {path:"/", element:<MainNavigation/>, children:[
      {path:"/", element:<Home/>, loader:getAllRecipes},
      {path:"/myRecipe", element:<Home/>, loader:getMyRecipes},
      {path:"/favRecipe", element:<Home/>, loader:getFavRecipes},
      {path:"/addRecipe", element:<AddFoodRecipe/>},
      {path:"/editRecipe/:id", element:<EditRecipe/>},

  ]}
])  
function App() {
  
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
