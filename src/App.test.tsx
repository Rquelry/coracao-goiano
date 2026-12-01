import { render, screen } from '@testing-library/react';
import React from 'react';
import { expect, test } from 'vitest';

import App from './App';

test('renders without crashing', () => {
  render(<App />);
  expect(screen.getByText('Coração Goiano')).toBeDefined();
  expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeDefined();
  expect(screen.getByRole('button', { name: /Descobrir/ })).toBeDefined();
});
