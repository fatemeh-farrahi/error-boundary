import React from 'react';

export const EventErrorButton = () => {
  const handleClick = () => {
    try {
      throw new Error('Button click error!');
    } catch (err) {
      console.error(err);
    
    }
  };

  return <button onClick={handleClick}>Click me (event error)</button>;
};
