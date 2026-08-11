import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PokemonProvider } from './context/PokemonContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PokemonDetail from './pages/PokemonDetail';
import Blog from './pages/Blog';
import './styles/App.css';

function App() {
  return (
    <PokemonProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pokemon/:id" element={<PokemonDetail />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>
          </div>
        </div>
      </Router>
    </PokemonProvider>
  );
}

export default App;
