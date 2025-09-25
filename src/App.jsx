import React from 'react'
import './App.css'
import { Routes ,Route } from 'react-router-dom'
import Home from './Pages/Home'
import Skills from './Pages/Skills'
import Portfolio from './Pages/Portfolio'
import Contact from './Pages/Contact'
import Navbar from './Components/Navbar'

function App() {

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/skills' element={<Skills/>}/>
      <Route path='/portfolio' element={<Portfolio/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
    </>
  )
}

export default App
