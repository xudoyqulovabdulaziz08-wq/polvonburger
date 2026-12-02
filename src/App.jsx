import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Xushnud/Navbar'
import Home from './Xushnud/Home'  
import Page from './Abdulaziz/Page'
    
const App = () => {
  return (
    <Routes>
      <Route
        path="*"
        element={
          <>
            <Navbar />
            <Home />
            <Page/>
          </>
        }
      />
      
    </Routes>
  )
}

export default App