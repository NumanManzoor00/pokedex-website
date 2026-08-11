import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import { usePokemon } from '../context/PokemonContext';
import { fetchAllPokemonNames } from '../services/pokeApi';
import './Navbar.css';

const Navbar = () => {
  const [query, setQuery] = useState('');
  const [allNames, setAllNames] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { filter, setFilter } = usePokemon();

  useEffect(() => {
    const loadNames = async () => {
      const names = await fetchAllPokemonNames();
      setAllNames(names);
    };
    loadNames();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    
    if (value.trim().length > 0) {
      const filtered = allNames.filter(name => 
        name.toLowerCase().startsWith(value.toLowerCase())
      ).slice(0, 8); // Limit to 8 suggestions
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const executeSearch = (searchTerm) => {
    if (searchTerm.trim()) {
      navigate(`/pokemon/${searchTerm.trim().toLowerCase()}`);
      setQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    executeSearch(query);
  };

  const handleSuggestionClick = (name) => {
    executeSearch(name);
  };

  const handleFilterClick = (newFilter) => {
    setFilter(newFilter);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-content">
        <Link to="/" className="logo-container" onClick={() => setFilter('All')}>
          <div className="pokeball-icon"></div>
          <span className="brand-name">PokéDex</span>
        </Link>
        
        <div className="nav-buttons">
          <button 
            className={`nav-btn ${filter === 'Earth' ? 'active' : ''}`}
            onClick={() => handleFilterClick('Earth')}
          >
            Earth
          </button>
          <button 
            className={`nav-btn ${filter === 'Water' ? 'active' : ''}`}
            onClick={() => handleFilterClick('Water')}
          >
            Water
          </button>
          <button 
            className={`nav-btn ${filter === 'Sky' ? 'active' : ''}`}
            onClick={() => handleFilterClick('Sky')}
          >
            Sky
          </button>
          <Link to="/blog" className="nav-btn blog-link">
            Pokémon Blog
          </Link>
        </div>

        <div className="search-wrapper" ref={searchRef}>
          <form className="search-container" onSubmit={handleSearchSubmit}>
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search Pokémon..." 
              className="search-input"
              value={query}
              onChange={handleInputChange}
              onFocus={() => {
                if (query.trim().length > 0) setShowSuggestions(true);
              }}
            />
          </form>
          
          {showSuggestions && suggestions.length > 0 && (
            <ul className="suggestions-dropdown glass">
              {suggestions.map((suggestion) => (
                <li 
                  key={suggestion} 
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  <Search size={14} className="suggestion-icon" />
                  <span className="suggestion-text">
                    <strong>{suggestion.substring(0, query.length)}</strong>
                    {suggestion.substring(query.length)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
