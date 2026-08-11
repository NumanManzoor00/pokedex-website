export const typeColors = {
  normal: 'var(--type-normal)',
  fire: 'var(--type-fire)',
  water: 'var(--type-water)',
  electric: 'var(--type-electric)',
  grass: 'var(--type-grass)',
  ice: 'var(--type-ice)',
  fighting: 'var(--type-fighting)',
  poison: 'var(--type-poison)',
  ground: 'var(--type-ground)',
  flying: 'var(--type-flying)',
  psychic: 'var(--type-psychic)',
  bug: 'var(--type-bug)',
  rock: 'var(--type-rock)',
  ghost: 'var(--type-ghost)',
  dragon: 'var(--type-dragon)',
  dark: 'var(--type-dark)',
  steel: 'var(--type-steel)',
  fairy: 'var(--type-fairy)',
};

export const getTypeColor = (type) => {
  return typeColors[type.toLowerCase()] || 'var(--bg-card)';
};

// Function to get a slightly transparent version of the type color
export const getTypeBgGradient = (type) => {
  const color = getTypeColor(type);
  return `linear-gradient(135deg, ${color}33 0%, var(--bg-card) 100%)`; // 33 is 20% opacity in hex
};
