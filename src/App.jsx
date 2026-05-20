import { useState } from 'react' 
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomeSection } from './HomeSection'
import { NotfoundSection } from './NotfoundSection'
import { ProductsSection } from "./components/ProductsSection"
import { NavbarSection } from './components/NavbarSection'
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";

function App() {
  return (
    <BrowserRouter>
    <NavbarSection />
      <Routes> 
        <Route path='/' element={<HomeSection />} />
        <Route path='*' element={<NotfoundSection />}/>
       <Route path="/products" element={<ProductsSection />} />
       <Route path="/about" element={<AboutSection />} />
       <Route path="/contact" element={<ContactSection />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
