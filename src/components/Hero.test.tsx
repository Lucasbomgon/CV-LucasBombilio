import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Hero from './Hero';

describe('Hero Component', () => {
  it('renders the main heading', () => {
    render(<Hero />);
    const heading = screen.getByText(/Desenvolvedor Front-End/i);
    expect(heading).toBeInTheDocument();
  });

  it('renders call to action buttons', () => {
    render(<Hero />);
    const btnProjects = screen.getByRole('link', { name: /Ver Projetos/i });
    const btnContact = screen.getByRole('link', { name: /Entre em Contato/i });
    expect(btnProjects).toBeInTheDocument();
    expect(btnContact).toBeInTheDocument();
  });
});
