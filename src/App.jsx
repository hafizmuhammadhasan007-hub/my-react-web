import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

function App(){


return(

  <BrowserRouter>
  <Navbar />

  <Routes>
     <Route path="/" element={<Home />}></Route>
     <Route path="About" element={<About />}></Route>
     <Route path="Contact" element={<Contact />}></Route>
  </Routes>

  <Footer />
  </BrowserRouter>
)



}

export default App;