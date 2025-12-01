import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { AccessibleButton, InaccessibleButton } from '../Button';

expect.extend(toHaveNoViolations);

describe('Button Accessibility Tests', () => {
  test('Button renders correctly', () => {
    render(<InaccessibleButton></InaccessibleButton>);
    const button = screen.queryByTestId('test');
    expect(button).toBeInTheDocument();
  });

  test('InaccessibleButton should have accessibility violations', async () => {
    const { container } = render(
      <InaccessibleButton onClick={() => {}}></InaccessibleButton>
    );
    const results = await axe(container);
    // This test will fail because the button is not a real button element
    expect(results).toHaveNoViolations();
  });
});

