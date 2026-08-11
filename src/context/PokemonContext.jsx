import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { fetchPokemonList, fetchPokemonDetailsList, fetchPokemonByType } from '../services/pokeApi';

const PokemonContext = createContext();

export const usePokemon = () => useContext(PokemonContext);

export const PokemonProvider = ({ children }) => {
  const LIMIT = 20;

  const [data, setData] = useState({
    All: { list: [], offset: 0, hasMore: true },
    Earth: { list: [], master: [], offset: 0, hasMore: true, initialized: false },
    Water: { list: [], master: [], offset: 0, hasMore: true, initialized: false },
    Sky: { list: [], master: [], offset: 0, hasMore: true, initialized: false },
  });

  const [filter, setFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Use refs to access latest state in async callbacks without dependency cycles
  const dataRef = React.useRef(data);
  React.useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const filterRef = React.useRef(filter);
  React.useEffect(() => {
    filterRef.current = filter;
  }, [filter]);

  const isLoadingRef = React.useRef(isLoading);
  React.useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);

  const loadMorePokemon = useCallback(async () => {
    const currentFilter = filterRef.current;
    const currentData = dataRef.current[currentFilter];
    
    if (isLoadingRef.current || !currentData.hasMore) return;

    setIsLoading(true);
    setError(null);

    try {
      let newDetailedPokemon = [];
      let newMasterList = currentData.master || [];
      let newInitialized = currentData.initialized || false;
      const currentOffset = currentData.offset;

      if (currentFilter === 'All') {
        const response = await fetchPokemonList(currentOffset, LIMIT);
        newDetailedPokemon = await fetchPokemonDetailsList(response.results);
        
        setData(prev => ({
          ...prev,
          All: {
            ...prev.All,
            list: [...prev.All.list, ...newDetailedPokemon.filter(p => !prev.All.list.some(existing => existing.id === p.id))],
            offset: prev.All.offset + LIMIT,
            hasMore: response.next !== null
          }
        }));
      } else {
        if (!newInitialized) {
          if (currentFilter === 'Earth') {
            const [ground, rock, grass] = await Promise.all([
              fetchPokemonByType('ground'),
              fetchPokemonByType('rock'),
              fetchPokemonByType('grass')
            ]);
            const merged = [...ground, ...rock, ...grass];
            const uniqueMap = new Map();
            merged.forEach(p => uniqueMap.set(p.name, p));
            newMasterList = Array.from(uniqueMap.values());
          } else if (currentFilter === 'Water') {
            newMasterList = await fetchPokemonByType('water');
          } else if (currentFilter === 'Sky') {
            newMasterList = await fetchPokemonByType('flying');
          }
          newInitialized = true;
        }

        const chunk = newMasterList.slice(currentOffset, currentOffset + LIMIT);
        newDetailedPokemon = await fetchPokemonDetailsList(chunk);

        setData(prev => {
          const updatedList = [...prev[currentFilter].list, ...newDetailedPokemon.filter(p => !prev[currentFilter].list.some(existing => existing.id === p.id))];
          const nextOffset = prev[currentFilter].offset + LIMIT;
          
          return {
            ...prev,
            [currentFilter]: {
              list: updatedList,
              master: newMasterList,
              offset: nextOffset,
              hasMore: nextOffset < newMasterList.length,
              initialized: newInitialized
            }
          };
        });
      }
    } catch (err) {
      console.error(err);
      setError(`Failed to load ${currentFilter} Pokémon. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  }, []); // Empty dependencies because we use refs

  // When filter changes, if the list is empty, load the first batch automatically
  useEffect(() => {
    const currentData = data[filter];
    if (currentData.list.length === 0 && currentData.hasMore && !isLoading) {
      loadMorePokemon();
    }
  }, [filter, data, isLoading, loadMorePokemon]);

  return (
    <PokemonContext.Provider value={{
      pokemonList: data[filter].list,
      filter,
      setFilter,
      isLoading,
      error,
      hasMore: data[filter].hasMore,
      loadMorePokemon
    }}>
      {children}
    </PokemonContext.Provider>
  );
};
