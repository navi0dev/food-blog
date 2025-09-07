import React from 'react';
import Modal from './Modal';
import InputForm from './InputForm';
import { NavLink } from 'react-router-dom';
import { useEffect } from 'react';

export default function Navbar(){
    const [isOpen, setIsOpen]=React.useState(false)
    let token=localStorage.getItem("token")
    const [isLogin, setIsLogin]=React.useState(token?false:true)
    const [user, setUser] = React.useState(null)

    useEffect(()=>{
        setIsLogin(token?false:true)
        let storedUser = localStorage.getItem("user")
        if (storedUser) {
            setUser(JSON.parse(storedUser))       // ✅ parse from localStorage
        } else {
            setUser(null)
        }
    },[token])
    const checkLogin=()=>{
        if(token){
            localStorage.removeItem("token")
            localStorage.removeItem("user")
            setIsLogin(true)
             setUser(null) 
        }else{
           setIsOpen(true)
        }
    }
    return(
        <>
            <header>
                <h2>Food Blog</h2>
                <ul>
                    <li><NavLink to="/">Home</NavLink></li>
                    <li onClick={()=>isLogin && setIsOpen(true)}><NavLink to={!isLogin?"/myRecipe":"/"}>My Recipe</NavLink></li>
                    <li onClick={()=>isLogin && setIsOpen(true)}><NavLink to={!isLogin?"/favRecipe":"/"}>Favorite Recipe</NavLink></li>
                    <li onClick={checkLogin}><p className="login">{(isLogin)?"Login":"Logout"}{user?.email ? `(${user?.email})`:""}</p></li>
                </ul>
            </header>
            {(isOpen) && <Modal onClose={()=>setIsOpen(false)}><InputForm setIsOpen={()=>setIsOpen(false)}/></Modal>}
        </>
    )
}