import React from 'react';

const onClick = () => {
  console.log('clicked');
};

// Good: Accessible button
export const AccessibleButton = ({ children, onClick, ...props }) => {
  return (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  );
};

// Bad: Button without proper accessibility
export const InaccessibleButton = () => {
  return (
    <div data-testid="test" role="button" onClick={onClick} style={{ cursor: 'pointer', padding: '10px', background: '#007bff', color: 'white' }}>
      <svg><path d="M1 1h10v10H1z" /></svg>
    </div>
  );
};

