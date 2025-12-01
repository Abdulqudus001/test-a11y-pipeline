import React from 'react';

// Good: Image with alt text
export const AccessibleImage = ({ src, alt }) => {
  return <img src={src} alt={alt} />;
};

// Bad: Image without alt text
export const InaccessibleImage = ({ src }) => {
  return <img src={src} />;
};

// Bad: Decorative image without proper alt
export const DecorativeImageWithoutAlt = ({ src }) => {
  return <img src={src} alt="decorative" />;
};

