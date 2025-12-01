import React from 'react';

// Good: Accessible form with labels
export const AccessibleForm = () => {
  return (
    <form>
      <label htmlFor="email">Email Address</label>
      <input type="email" id="email" name="email" />
      
      <label htmlFor="password">Password</label>
      <input type="password" id="password" name="password" />
      
      <button type="submit">Submit</button>
    </form>
  );
};

// Bad: Form without labels
export const InaccessibleForm = () => {
  return (
    <form>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button type="submit">Submit</button>
    </form>
  );
};

