import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Xushnud/Navbar'
import Home from './Xushnud/Home'  
    
const App = () => {
  return (
    <Routes>
      <Route
        path="*"
        element={
          <>
            <Navbar />
            <Home />
          </>
        }
      />
    </Routes>
  )
}

export default App