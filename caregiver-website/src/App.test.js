import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero title', () => {
  render(<App />);
  const titleElement = screen.getByRole('heading', { name: /Perawat Homecare & Caregiver/i, level: 1 });
  expect(titleElement).toBeInTheDocument();
});
