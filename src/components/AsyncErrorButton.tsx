import React from 'react';

export const AsyncErrorButton = () => {
  const handleClick = async () => {
    try {
      await new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Async button error!')), 500)
      );
    } catch (err) {
      console.error(err);
      alert('Caught async error!');
    }
  };

  return <button onClick={handleClick}>Click me (async error)</button>;
};
