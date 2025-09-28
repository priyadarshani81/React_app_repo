import React from 'react';
import { useDispatch } from 'react-redux';
import { setValue } from '../store';

function ComponentB() {
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Component B</h3>
      <input 
        type="text" 
        placeholder="Type something..." 
        onChange={(e) => dispatch(setValue(e.target.value))}
      />
    </div>
  );
}

export default ComponentB;
