# jest-axe Accessibility Testing Demo

A simple application demonstrating how to use [jest-axe](https://github.com/nickcolley/jest-axe) to test for accessibility violations in React components.

## What is jest-axe?

jest-axe is a Jest matcher that wraps the [axe-core](https://github.com/dequelabs/axe-core) accessibility testing library. It allows you to write tests that automatically check for common accessibility issues in your React components.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run tests:
```bash
npm test
```

## Project Structure

```
test-a11y/
├── src/
│   ├── components/
│   │   ├── Button.jsx          # Accessible and inaccessible button examples
│   │   ├── Form.jsx             # Accessible and inaccessible form examples
│   │   ├── Image.jsx            # Accessible and inaccessible image examples
│   │   ├── Heading.jsx          # Accessible and inaccessible heading examples
│   │   └── __tests__/
│   │       ├── Button.test.jsx
│   │       ├── Form.test.jsx
│   │       ├── Image.test.jsx
│   │       ├── Heading.test.jsx
│   │       └── comprehensive.test.jsx
│   └── setupTests.js            # Jest setup with jest-axe matcher
├── jest.config.js
├── .babelrc
└── package.json
```

## Examples

### Basic Usage

```jsx
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { AccessibleButton } from './Button';

expect.extend(toHaveNoViolations);

test('button should be accessible', async () => {
  const { container } = render(
    <AccessibleButton onClick={() => {}}>Click me</AccessibleButton>
  );
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

### What jest-axe Tests For

jest-axe checks for common accessibility issues such as:

- **Missing alt text** on images
- **Missing labels** on form inputs
- **Improper heading hierarchy**
- **Missing ARIA attributes** where needed
- **Color contrast** issues
- **Keyboard navigation** problems
- **Focus management** issues
- And many more...

### Example Components

The project includes examples of:

1. **Accessible Components**: Components that follow accessibility best practices
2. **Inaccessible Components**: Components with intentional accessibility issues (for demonstration)

### Running Tests

- Run all tests: `npm test`
- Run in watch mode: `npm run test:watch`

Some tests are intentionally set up to fail to demonstrate how jest-axe catches accessibility violations.

## Key Features Demonstrated

1. **Basic accessibility testing** - Simple tests that check for violations
2. **Custom axe configuration** - How to configure axe with custom rules
3. **Detailed violation reporting** - How to inspect and log violation details
4. **Multiple component types** - Testing buttons, forms, images, and headings

## Learn More

- [jest-axe Documentation](https://github.com/nickcolley/jest-axe)
- [axe-core Rules](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

## License

MIT

