import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Products from './Pages/Products'

function App() {
  

  return (
  <div>
    <Routes> 
      <Route path='/' element={<Home/>}/> 
     <Route path='/products' element={<Products/>}/>  


    </Routes>

  </div>
  )
}

export default App
