import { Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Bajaj from "./Components/bajaj";
import KTM from "./Components/KTM";
import Models from "./Components/models";
import Services from "./Components/services";
import Footer from "./Components/Footer";
import Contact from "./Components/contact";


function App() {
  return (
    <>
      <Header
        title="ABOUT KTM"
        tagline="READY TO RACE"
        name="Motorcycles"
      />

      <Routes>
        <Route path="/" element={<KTM />} />
        <Route path="/about" element={<Bajaj />} />
        <Route path="/models" element={<Models />} />
        <Route path="/services" element={<Services />} />
       <Route path="/contact" element={<Contact />} /> 
      </Routes>

      {/* Footer will appear on all pages */}
      <Footer />
    </>
  );
}

export default App;
