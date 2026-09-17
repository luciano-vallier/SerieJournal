import { render, screen } from '@testing-library/react';
import Home from './components/Home/Home';
import { BrowserRouter } from 'react-router-dom';

test('Renderiza a mensagem de boas-vindas na tela inicial', () => {
  render(
    <BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }}
>
      <Home />
    </BrowserRouter>
  );

  const titulo = screen.getByText(/Bem-vindo ao Diário de Séries/i);
  expect(titulo).toBeInTheDocument();
});