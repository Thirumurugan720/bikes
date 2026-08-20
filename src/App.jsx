import { HashRouter, Routes, Route, HashRouter } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Bikes from "./Pages/Bikes";
import BikeDetails from "./Pages/BikeDetails";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Offers from "./Pages/Offers";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import TestRide from "./Pages/TestRide";

import "./App.css";

function App() {
  return (
    <HashRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bikes" element={<Bikes />} />
          <Route path="/bikes/:id" element={<BikeDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/test-ride" element={<TestRide />} />
        </Routes>
      </main>

      <Footer />
    </HashRouter>
  );
}

export default App;