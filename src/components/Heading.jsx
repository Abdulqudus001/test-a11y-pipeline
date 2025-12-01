import React from 'react';

// Good: Proper heading hierarchy
export const AccessibleHeading = () => {
  return (
    <div>
      <h1>Main Title</h1>
      <h2>Section Title</h2>
      <h3>Subsection Title</h3>
    </div>
  );
};

// Bad: Using divs styled as headings
export const InaccessibleHeading = () => {
  return (
    <div>
      <div style={{ fontSize: '2em', fontWeight: 'bold' }}>Main Title</div>
      <div style={{ fontSize: '1.5em', fontWeight: 'bold' }}>Section Title</div>
    </div>
  );
};

