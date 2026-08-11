import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPokemonDetails, fetchPokemonSpecies } from '../services/pokeApi';
import { ArrowLeft, Ruler, Weight, Shield, Swords } from 'lucide-react';
import TypeBadge from '../components/TypeBadge';
import Loader from '../components/Loader';
import { getTypeColor, getTypeBgGradient } from '../utils/colors';
import './PokemonDetail.css';

const PokemonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const [pokeData, speciesData] = await Promise.all([
          fetchPokemonDetails(id),
          fetchPokemonSpecies(id)
        ]);
        setPokemon(pokeData);
        setSpecies(speciesData);
      } catch (err) {
        setError('Failed to load Pokémon details.');
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [id]);

  if (loading) return <div className="detail-loader"><Loader /></div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!pokemon || !species) return null;

  const primaryType = pokemon.types[0]?.type?.name || 'normal';
  const bgColor = getTypeColor(primaryType);
  const bgGradient = getTypeBgGradient(primaryType);
  
  const formattedId = `#${pokemon.id.toString().padStart(3, '0')}`;
  const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
  
  // Find English flavor text
  const flavorTextEntry = species.flavor_text_entries.find(entry => entry.language.name === 'en');
  const description = flavorTextEntry ? flavorTextEntry.flavor_text.replace(/[\n\f]/g, ' ') : 'No description available.';

  return (
    <div className="detail-container animate-fade-in">
      <button className="back-button glass" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
        Back to Pokédex
      </button>

      <div className="detail-header" style={{ background: bgGradient }}>
        <div className="detail-header-content">
          <div className="detail-info">
            <span className="detail-id">{formattedId}</span>
            <h1 className="detail-name">{pokemon.name}</h1>
            <div className="detail-types">
              {pokemon.types.map((typeInfo) => (
                <TypeBadge key={typeInfo.type.name} type={typeInfo.type.name} />
              ))}
            </div>
            <p className="detail-description">{description}</p>
          </div>
          
          <div className="detail-image-container">
            <div className="large-pokeball-watermark"></div>
            <img src={imageUrl} alt={pokemon.name} className="detail-image" />
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div className="info-card glass">
          <h2>About</h2>
          <div className="physical-stats">
            <div className="stat-box">
              <Weight className="stat-icon" size={20} style={{ color: bgColor }} />
              <div className="stat-value">{pokemon.weight / 10} kg</div>
              <div className="stat-label">Weight</div>
            </div>
            <div className="stat-box">
              <Ruler className="stat-icon" size={20} style={{ color: bgColor }} />
              <div className="stat-value">{pokemon.height / 10} m</div>
              <div className="stat-label">Height</div>
            </div>
            <div className="stat-box">
              <Shield className="stat-icon" size={20} style={{ color: bgColor }} />
              <div className="stat-value">
                {pokemon.abilities.map(a => a.ability.name.replace('-', ' ')).join(', ')}
              </div>
              <div className="stat-label">Abilities</div>
            </div>
          </div>
        </div>

        <div className="info-card glass">
          <h2>Base Stats</h2>
          <div className="stats-container">
            {pokemon.stats.map((stat) => {
              // Calculate percentage based on a max stat of 255
              const percentage = Math.min(100, (stat.base_stat / 255) * 100);
              const statName = stat.stat.name
                .replace('special-attack', 'Sp. Atk')
                .replace('special-defense', 'Sp. Def')
                .toUpperCase();

              return (
                <div key={stat.stat.name} className="stat-row">
                  <span className="stat-name">{statName}</span>
                  <span className="stat-number">{stat.base_stat}</span>
                  <div className="stat-bar-bg">
                    <div 
                      className="stat-bar-fill" 
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: bgColor
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;
