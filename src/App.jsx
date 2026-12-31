import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import Index from "./components/pages/Index";
import Footer from "./components/Footer";
// import { Nosotros } from "./components/pages/Nosotros";
// import { Portafolio } from "./components/pages/Portafolio";
// import { Industrias } from "./components/pages/Industrias";
// import { Contacto } from "./components/pages/Contacto";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Index />} />
            {/* <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/industrias" element={<Industrias />} />
        <Route path="/contacto" element={<Contacto />} /> */}
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
