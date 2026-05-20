import { BrowserRouter,Routes,Route } from "react-router-dom"
import { NavbarSection } from "./components/NavbarSection"
import { Herosection } from "./components/HeroSection"


export const HomeSection = ()=>{
    return(
        <>
       <div className="min-h-screen bg-slate-50 text-4xl mid:text-2xl sm:text-2xl ">
       
       <Herosection />

       </div>

        </>
    )
}