import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import SerieList from './SerieList';
import api from '../../services/api';

jest.mock('../../services/api');

test('Lista as séries recebidas da API', async () => {
  api.get.mockResolvedValue({
    data: [
      {
        id: 1,
        title: 'Breaking Bad',
        seasons: 5,
        category: 'Drama',
        director: 'Vince Gilligan',
        production: 'Sony Pictures',
        releaseDate: '2008-01-20',
        watchedAt: '2026-09-01'
      }
    ]
  });

  render(
    <BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }}
>
      <SerieList />
    </BrowserRouter>
  );

  await waitFor(() => {
    expect(screen.getByText('Breaking Bad')).toBeInTheDocument();
  });

  expect(api.get).toHaveBeenCalledWith('/series');
});

test('Exclui uma série ao clicar no botão excluir', async () => {
  api.get.mockResolvedValue({
    data: [
      {
        id: 1,
        title: 'Breaking Bad',
        seasons: 5,
        category: 'Drama',
        director: 'Vince Gilligan',
        production: 'Sony Pictures',
        releaseDate: '2008-01-20',
        watchedAt: '2026-09-01'
      }
    ]
  });

  api.delete.mockResolvedValue({});

  window.confirm = jest.fn(() => true);
  window.alert = jest.fn();

  render(
    <BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }}
>
      <SerieList />
    </BrowserRouter>
  );

  await waitFor(() => {
    expect(screen.getByText('Breaking Bad')).toBeInTheDocument();
  });

  const botaoExcluir = screen.getByRole('button', {
    name: /excluir série/i
  });

  botaoExcluir.click();

  await waitFor(() => {
    expect(api.delete).toHaveBeenCalledWith('/series/1');
  });
});