import React from 'react';
import { usePokemon } from '../context/PokemonContext';
import PokemonCard from '../components/PokemonCard';
import Loader from '../components/Loader';
import SEO from '../components/SEO';
import './Home.css';

const Home = () => {
  const { pokemonList, isLoading, error, hasMore, loadMorePokemon, filter } = usePokemon();

  const titlePrefix = filter !== 'All' ? `${filter}-type ` : '';
  const metaDescription = `Explore the Pokédex to find your favorite ${titlePrefix}Pokémon. Filter by Earth, Water, and Sky types to discover new creatures.`;

  return (
    <main className="home-container">
      <SEO title={`${filter !== 'All' ? filter + ' Pokémon' : 'Home'}`} description={metaDescription} />
      
      <section className="hero-section">
        <h1 className="hero-title">Explore the <span className="highlight">Pokédex</span></h1>
        <p className="hero-subtitle">
          {filter === 'All' 
            ? "Search and discover every Pokémon species, their types, and abilities."
            : `Currently viewing all ${filter} Pokémon.`}
        </p>
      </section>

      {error && <div className="error-message" role="alert">{error}</div>}

      <section className="pokemon-grid" aria-label="Pokemon List">
        {pokemonList.map((pokemon, index) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} index={index} />
        ))}
      </section>

      {isLoading && <Loader />}

      {!isLoading && hasMore && pokemonList.length > 0 && (
        <div className="load-more-container">
          <button className="load-more-btn" onClick={loadMorePokemon} aria-label="Load more Pokemon">
            Load More Pokémon
          </button>
        </div>
      )}

      {!hasMore && pokemonList.length > 0 && (
        <div className="end-message">
          <p>You've seen them all!</p>
        </div>
      )}

      {pokemonList.length === 0 && !isLoading && !error && (
        <div className="end-message">
          <p>No Pokémon found for this filter.</p>
        </div>
      )}
    </main>
  );
};

export default Home;
