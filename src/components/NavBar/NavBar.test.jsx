import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import NavBar from './NavBar';

test('Renderiza os links principais de navegacao', () => {
  render(
    <BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }}
>
      <NavBar />
    </BrowserRouter>
  );

  expect(screen.getByRole('link', { name: /Início/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Cadastrar/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Minhas Séries/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Sobre/i })).toBeInTheDocument();
});