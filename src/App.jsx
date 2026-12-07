
import React from "react";
import Manzil from './Abdulaziz/Manzil'
import Navbar from './Xushnud/Navbar'
import Home from  './Xushnud/Home'
import Polvonbonu from './Bonu/Polvonbonu'
import Footer from './Nafisa/Footer'
import WhyUs from './Elnur/WhyUs'
import Preloader from "./components/Preloader";
import Menu from "./Xayrulla/Menu";

const App = () => {
  return (

    <div className="min-h-screen bg-black text-white overflow-x-clip">
      <Preloader />
      <Navbar />
      <Home />
      <Polvonbonu />
      <Menu />
      <Manzil />
      <WhyUs />
      <Footer />

    </div>
  );
};

export default App;
