import { render, screen } from '@testing-library/react';
import Galeria from './Galeria';

test('renders gallery heading and fallback project cards', () => {
  render(<Galeria />);
  expect(screen.getByRole('heading', { name: /ideas que toman forma/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /renovación residencial/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /fachada renovada/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /detalles decorativos/i })).toBeInTheDocument();
});
