import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { AccessibleHeading, InaccessibleHeading } from '../Heading';

expect.extend(toHaveNoViolations);

describe('Heading Accessibility Tests', () => {
  test('AccessibleHeading with proper heading hierarchy should have no violations', async () => {
    const { container } = render(<AccessibleHeading />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('InaccessibleHeading using divs should have violations', async () => {
    const { container } = render(<InaccessibleHeading />);
    const results = await axe(container);
    // This will fail because divs styled as headings don't provide semantic meaning
    expect(results).toHaveNoViolations();
  });
});

