import { fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';
import { beforeEach, expect, test } from 'vitest';

import App from './App';

beforeEach(() => {
  window.localStorage.clear();
});

test('renders without crashing', () => {
  render(<App />);
  expect(screen.getByText('Coração Goiano')).toBeDefined();
  expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeDefined();
  expect(screen.getByRole('button', { name: /Descobrir/ })).toBeDefined();
});

test('limits daily likes to 30 and keeps the count after reopening', () => {
  const { unmount } = render(<App />);
  const likeButton = screen.getByRole('button', { name: 'Curtir perfil' });

  for (let index = 0; index < 30; index += 1) fireEvent.click(likeButton);
  expect(screen.getByText('0 de 30 curtidas restantes hoje')).toBeDefined();

  fireEvent.click(likeButton);
  expect(screen.getByRole('status').textContent).toContain('limite de 30 curtidas');
  unmount();

  render(<App />);
  expect(screen.getByText('0 de 30 curtidas restantes hoje')).toBeDefined();
});

test('registers an inclusive profile without requiring login credentials', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Criar meu perfil' }));

  fireEvent.change(screen.getByLabelText('Nome completo'), { target: { value: 'Alex' } });
  fireEvent.change(screen.getByLabelText('Data de nascimento'), { target: { value: '1990-01-01' } });
  expect(screen.queryByLabelText(/E-mail|Senha/)).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));

  fireEvent.click(screen.getByRole('button', { name: 'Pessoa não binária' }));
  fireEvent.click(screen.getByRole('button', { name: 'Pansexual' }));
  fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));
  fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));
  fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));
  fireEvent.change(screen.getByLabelText('Idade mínima'), { target: { value: '25' } });
  fireEvent.change(screen.getByLabelText('Idade máxima'), { target: { value: '40' } });
  fireEvent.click(screen.getByRole('button', { name: 'Pessoas não binárias' }));
  fireEvent.click(screen.getByRole('button', { name: /Continuar/ }));
  fireEvent.click(screen.getByRole('button', { name: /Concluir/ }));

  fireEvent.click(screen.getByRole('button', { name: 'Perfil' }));
  expect(screen.getByText('Identidade de gênero: Pessoa não binária')).toBeDefined();
  expect(screen.getByText('Orientação: Pansexual')).toBeDefined();
  expect(window.localStorage.getItem('coracao-goiano.profile')).toContain('"ageMin":25');
});

test('creates a group with a selected category and member rules', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Grupos' }));

  fireEvent.change(screen.getByLabelText('Nome do grupo'), { target: { value: 'Trilhas em Goiânia' } });
  fireEvent.change(screen.getByLabelText('Categoria'), { target: { value: 'Cultura e lazer' } });
  fireEvent.change(screen.getByLabelText('Descrição'), {
    target: { value: 'Vamos conhecer trilhas e cachoeiras da região.' },
  });
  fireEvent.click(screen.getByLabelText(/Confirmo que o grupo não tem conteúdo sexual/));
  fireEvent.click(screen.getByRole('button', { name: 'Criar grupo' }));

  expect(screen.getByRole('heading', { name: 'Trilhas em Goiânia' })).toBeDefined();
  expect(within(screen.getByRole('article')).getByText('Cultura e lazer')).toBeDefined();
});

test('blocks a group whose name or description contains sexual content', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Grupos' }));

  fireEvent.change(screen.getByLabelText('Nome do grupo'), { target: { value: 'Grupo de sexo' } });
  fireEvent.change(screen.getByLabelText('Descrição'), {
    target: { value: 'Conversas sobre outros assuntos.' },
  });
  fireEvent.click(screen.getByLabelText(/Confirmo que o grupo não tem conteúdo sexual/));
  fireEvent.click(screen.getByRole('button', { name: 'Criar grupo' }));

  expect(screen.getByRole('status').textContent).toContain('Grupos de cunho sexual são proibidos');
  expect(screen.queryByRole('heading', { name: 'Grupo de sexo' })).toBeNull();
});
