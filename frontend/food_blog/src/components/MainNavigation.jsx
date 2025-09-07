import Navbar from "./navbar"
import { Outlet } from "react-router-dom"
import Footer from "./Footer"
import React from "react"

export default function MainNavigation() {
    return(
        <>
            <Navbar/>
            <Outlet/>
            <Footer/>
        </>
    )
}