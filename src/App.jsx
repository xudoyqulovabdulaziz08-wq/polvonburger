import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Manzil from './Abdulaziz/Manzil'
import Navbar from './Xushnud/Navbar'
import Home from  './Xushnud/Home'
import Polvonbonu from './Bonu/Polvonbonu'
import Footer from './Nafisa/Footer'
import WhyUs from './Elnur/WhyUs'
const App = () => {
  return (
    <div>
      <Navbar />
      <Home/>
      <Polvonbonu/>
      < Manzil />
      < WhyUs />
      < Footer />
      
      <Routes>
        <Route />
      </Routes>
    </div>
  )
}

export default App;
