import React, { use } from 'react'
import image from '../assets/image.png'
import RecipeItems from '../components/RecipeItems'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import InputForm from '../components/InputForm'

export default function Home() {
  const addRecipe=()=>{
    let token=localStorage.getItem("token")
    if(token){
      navigate("/addRecipe")
    }else{
      setIsOpen(true)
    }
  }
  const [isOpen, setIsOpen]=React.useState(false) 
  const navigate=useNavigate()

  return (
    <>
        <section className="home">
            <div className="left">
                <h1>Food Recipe</h1>
                <h5>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus, incidunt dolores tempora facilis neque enim quae sequi fugit repellendus at?</h5>
                <button onClick={addRecipe}>Share your recipe</button>
            </div>
            <div className="right">
                <img src={image} width="320px" height="300px" alt="food" />
            </div> 
        </section>
        <div className='bg'>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#d4f6e8" fillOpacity="1" d="M0,160L30,149.3C60,139,120,117,180,128C240,139,300,181,360,213.3C420,245,480,267,540,266.7C600,267,660,245,720,240C780,235,840,245,900,250.7C960,256,1020,256,1080,213.3C1140,171,1200,85,1260,85.3C1320,85,1380,171,1410,213.3L1440,256L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320L0,320Z"></path></svg>        
        </div>
        {(isOpen) &&<Modal onClose={()=>setIsOpen(false)}><InputForm setIsOpen={()=>setIsOpen(false)}/></Modal>}
        <div className="recipe">
          <RecipeItems></RecipeItems>
        </div>
    </>
  )
}