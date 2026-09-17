import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import SerieForm from './SerieForm';
import api from '../../services/api';

jest.mock('../../services/api');
window.alert = jest.fn();

test('Renderiza os campos obrigatorios do formulario', () => {
  render(
    <BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }}
>
      <SerieForm />
    </BrowserRouter>
  );

  expect(screen.getByLabelText(/Título da Série/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Temporadas/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Categoria \/ Gênero/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Diretor/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Produtora/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Data de Lançamento/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Data que Assistiu/i)).toBeInTheDocument();
});

test('Cadastra uma nova série através da API', async () => {
  api.post.mockResolvedValue({
    data: {
      id: 1
    }
  });

  render(
    <BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }}
>
      <SerieForm />
    </BrowserRouter>
  );

  userEvent.type(
    screen.getByLabelText(/Título da Série/i),
    'Breaking Bad'
  );

  userEvent.type(
    screen.getByLabelText(/Temporadas/i),
    '5'
  );

  userEvent.type(
    screen.getByLabelText(/Categoria \/ Gênero/i),
    'Drama'
  );

  userEvent.type(
    screen.getByLabelText(/Diretor/i),
    'Vince Gilligan'
  );

  userEvent.type(
    screen.getByLabelText(/Produtora/i),
    'Sony Pictures'
  );

  userEvent.type(
    screen.getByLabelText(/Data de Lançamento/i),
    '01/20/2008'
  );

  userEvent.type(
    screen.getByLabelText(/Data que Assistiu/i),
    '09/01/2026'
  );

  userEvent.click(
    screen.getByRole('button', { name: /salvar/i })
  );

  await waitFor(() => {
    expect(api.post).toHaveBeenCalledWith(
      '/series',
      expect.objectContaining({
        title: 'Breaking Bad',
        seasons: 5,
        category: 'Drama',
        director: 'Vince Gilligan',
        production: 'Sony Pictures'
      })
    );
  });
});