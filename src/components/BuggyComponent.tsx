import React from 'react';

export const BuggyComponent = () => {
  // This will throw an error during render
  const throwError = () => {
    throw new Error('Render error!');
  };
  throwError();
  return <div>This will never render</div>;
};
