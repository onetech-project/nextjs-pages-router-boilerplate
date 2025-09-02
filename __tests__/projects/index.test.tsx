import { render, screen } from '@testing-library/react';
import Projects from '../../pages/projects';

describe('Projects Page', () => {
  it('renders the Projects heading', () => {
    render(<Projects />);
    const headings = screen.getAllByText(/Projects/);
    expect(headings.some(el => el.tagName === 'H2')).toBe(true);
  });
  it('renders all project cards', () => {
    render(<Projects />);
    expect(screen.getByText(/Portfolio Website/)).toBeInTheDocument();
    expect(screen.getByText(/E-commerce UI/)).toBeInTheDocument();
    expect(screen.getByText(/Dashboard/)).toBeInTheDocument();
  });
});
