import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/pages/HomePage";
import Footer from "./components/pages/Footer";
import Services from "./components/pages/Services";
import AboutPage from "./components/pages/AboutPage";
import Contact from "./components/pages/Contact";
import AkoyaLogin from "./components/pages/AkoyaLogin";
import NotFoundPage from "./components/pages/NotFoundPage";
import BookNow from "./components/pages/BookNow";
import VisionMission from "./components/pages/VisionMission";


const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
    
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/about" element={<AboutPage/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/vision" element={<VisionMission/>} />
        <Route path="/login" element={<AkoyaLogin/>} />
        <Route path="*" element={<NotFoundPage/>} />
        <Route path="/booknow" element={<BookNow/>} />
        


      </Routes>
        <Footer/>
    </BrowserRouter>
  );
};

export default App;
