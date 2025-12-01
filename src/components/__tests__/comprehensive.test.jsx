import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { AccessibleButton } from '../Button';
import { AccessibleForm } from '../Form';
import { AccessibleImage } from '../Image';
import { AccessibleHeading } from '../Heading';

expect.extend(toHaveNoViolations);

describe('Comprehensive Accessibility Test', () => {
  test('Complete accessible page should have no violations', async () => {
    const { container } = render(
      <div>
        <AccessibleHeading />
        <AccessibleImage src="/hero.jpg" alt="Hero image showing our product" />
        <AccessibleForm />
        <AccessibleButton onClick={() => {}}>Get Started</AccessibleButton>
      </div>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('Using axe with custom options', async () => {
    const { container } = render(
      <div>
        <AccessibleForm />
      </div>
    );
    // You can configure axe with custom rules
    const results = await axe(container, {
      rules: {
        // You can disable specific rules if needed
        'color-contrast': { enabled: false },
      },
    });
    expect(results).toHaveNoViolations();
  });

  test('Getting detailed violation information', async () => {
    const { container } = render(
      <div>
        <img src="/test.jpg" />
        <button></button>
      </div>
    );
    const results = await axe(container);
    
    // You can inspect the violations
    if (results.violations.length > 0) {
      console.log('Accessibility violations found:');
      results.violations.forEach((violation) => {
        console.log(`- ${violation.id}: ${violation.description}`);
        console.log(`  Impact: ${violation.impact}`);
        console.log(`  Nodes: ${violation.nodes.length}`);
      });
    }
    
    // This will fail and show detailed information
    expect(results).toHaveNoViolations();
  });
});

