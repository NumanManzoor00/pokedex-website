import React from 'react';
import { Link } from 'react-router-dom';
import TypeBadge from './TypeBadge';
import { getTypeBgGradient } from '../utils/colors';
import './PokemonCard.css';

const PokemonCard = ({ pokemon, index }) => {
  const primaryType = pokemon.types[0]?.type?.name || 'normal';
  const background = getTypeBgGradient(primaryType);
  
  // Format ID to 3 digits (e.g., #001)
  const formattedId = `#${pokemon.id.toString().padStart(3, '0')}`;
  
  // Get official artwork if available, fallback to front_default
  const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;

  return (
    <Link 
      to={`/pokemon/${pokemon.id}`} 
      className="pokemon-card animate-fade-in"
      style={{ 
        background,
        animationDelay: `${(index % 20) * 0.05}s` // Staggered animation
      }}
    >
      <div className="card-header">
        <span className="pokemon-name">{pokemon.name}</span>
        <span className="pokemon-id">{formattedId}</span>
      </div>
      
      <div className="card-content">
        <div className="types-container">
          {pokemon.types.map((typeInfo) => (
            <TypeBadge key={typeInfo.type.name} type={typeInfo.type.name} />
          ))}
        </div>
        
        <div className="image-container">
          {/* Subtle pokeball watermark background */}
          <div className="pokeball-watermark"></div>
          <img src={imageUrl} alt={pokemon.name} className="pokemon-image" loading="lazy" />
        </div>
      </div>
    </Link>
  );
};

export default PokemonCard;
