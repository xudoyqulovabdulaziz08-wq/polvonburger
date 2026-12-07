import React from "react";
import Preloader from "./components/Preloader";
import Navbar from "./Xushnud/Navbar";
import Home from "./Xushnud/Home";
import Polvonbonu from "./Bonu/Polvonbonu";
import Menu from "./Xayrulla/Menu";
import Manzil from "./Abdulaziz/Manzil";
import WhyUs from "./Elnur/WhyUs";
import Footer from "./Nafisa/Footer";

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
