import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { AccessibleForm, InaccessibleForm } from '../Form';

expect.extend(toHaveNoViolations);

describe('Form Accessibility Tests', () => {
  test('AccessibleForm should have no accessibility violations', async () => {
    const { container } = render(<AccessibleForm />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('InaccessibleForm should have accessibility violations (missing labels)', async () => {
    const { container } = render(<InaccessibleForm />);
    const results = await axe(container);
    // This will fail because form inputs don't have associated labels
    expect(results).toHaveNoViolations();
  });
});

