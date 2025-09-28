import React from 'react';
import { useSelector } from 'react-redux';

function ComponentC() {
  const value = useSelector((state) => state.input.value);

  return (
    <div>
      <h3>Component C</h3>
      <p>Value from Redux: {value}</p>
    </div>
  );
}

export default ComponentC;
