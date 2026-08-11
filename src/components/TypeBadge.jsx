import React from 'react';
import { getTypeColor } from '../utils/colors';

const TypeBadge = ({ type }) => {
  const color = getTypeColor(type);
  
  return (
    <span 
      className="type-badge" 
      style={{ 
        backgroundColor: `${color}33`, // 20% opacity background
        color: color,
        border: `1px solid ${color}66`
      }}
    >
      {type}
    </span>
  );
};

export default TypeBadge;
