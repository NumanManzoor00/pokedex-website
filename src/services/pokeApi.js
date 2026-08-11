const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async (offset = 0, limit = 20) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch Pokemon list');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching list:', error);
    throw error;
  }
};

export const fetchPokemonDetails = async (nameOrId) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
    if (!response.ok) throw new Error(`Failed to fetch Pokemon details for ${nameOrId}`);
    return await response.json();
  } catch (error) {
    console.error(`Error fetching details for ${nameOrId}:`, error);
    throw error;
  }
};

export const fetchPokemonSpecies = async (nameOrId) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon-species/${nameOrId}`);
    if (!response.ok) throw new Error(`Failed to fetch Pokemon species for ${nameOrId}`);
    return await response.json();
  } catch (error) {
    console.error(`Error fetching species for ${nameOrId}:`, error);
    throw error;
  }
};

// Batch fetch details for a list of basic results
export const fetchPokemonDetailsList = async (pokemonList) => {
  const promises = pokemonList.map(p => fetchPokemonDetails(p.name));
  return await Promise.all(promises);
};

export const fetchPokemonByType = async (type) => {
  try {
    const response = await fetch(`${BASE_URL}/type/${type}`);
    if (!response.ok) throw new Error(`Failed to fetch Pokemon of type ${type}`);
    const data = await response.json();
    // Return an array of { name, url } objects identical to the main list endpoint
    return data.pokemon.map(p => p.pokemon);
  } catch (error) {
    console.error(`Error fetching type ${type}:`, error);
    throw error;
  }
};

export const fetchAllPokemonNames = async () => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=1500`);
    if (!response.ok) throw new Error('Failed to fetch all Pokemon names');
    const data = await response.json();
    return data.results.map(p => p.name);
  } catch (error) {
    console.error('Error fetching all names:', error);
    return [];
  }
};
