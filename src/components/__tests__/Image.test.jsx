import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { AccessibleImage, InaccessibleImage, DecorativeImageWithoutAlt } from '../Image';

expect.extend(toHaveNoViolations);

describe('Image Accessibility Tests', () => {
  test('AccessibleImage with alt text should have no violations', async () => {
    const { container } = render(
      <AccessibleImage src="/test.jpg" alt="A beautiful sunset over the ocean" />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('InaccessibleImage without alt text should have violations', async () => {
    const { container } = render(
      <InaccessibleImage src="/test.jpg" />
    );
    const results = await axe(container);
    // This will fail because images must have alt text
    expect(results).toHaveNoViolations();
  });

  test('DecorativeImageWithoutAlt should have violations (needs empty alt)', async () => {
    const { container } = render(
      <DecorativeImageWithoutAlt src="/decorative.jpg" />
    );
    const results = await axe(container);
    // This will fail if the image is decorative - should use alt="" instead
    expect(results).toHaveNoViolations();
  });
});

