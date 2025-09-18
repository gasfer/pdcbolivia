import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Rodrigo from './pages/Rodrigo';
import Lara from './pages/Lara';
import Propuestas from './pages/Propuestas';
import Noticias from './pages/Noticias';
import Galeria from './pages/Galeria';
import Contacto from './pages/Contacto';
import Transparencia from './pages/Transparencia';

function App() {
  return (
    <Router>
      <div className="font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rodrigo" element={<Rodrigo />} />
          <Route path="/lara" element={<Lara />} />
          <Route path="/propuestas" element={<Propuestas />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/transparencia" element={<Transparencia />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;