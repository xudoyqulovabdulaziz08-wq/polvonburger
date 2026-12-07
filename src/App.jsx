import React from 'react'
import { Route, Routes } from 'react-router-dom'
<<<<<<< HEAD
import Page from './Xayrulla/Page'


=======
import Manzil from './Abdulaziz/Manzil'
import Navbar from './Xushnud/Navbar'
import Home from  './Xushnud/Home'
import Polvonbonu from './Bonu/Polvonbonu'
import Footer from './Nafisa/Footer'
import WhyUs from './Elnur/WhyUs'
>>>>>>> 45324cd123381556bfe146fe550aa4564c078f67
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
