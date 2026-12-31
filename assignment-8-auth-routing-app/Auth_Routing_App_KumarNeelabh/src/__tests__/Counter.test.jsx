import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from '../components/Counter.jsx';

describe('Counter component', () => {
  it('renders initial value correctly', () => {
    render(<Counter initial={3} />);
    expect(screen.getByTestId('counter-value')).toHaveTextContent('3');
  });

  it('increments and decrements when buttons are clicked', async () => {
    const user = userEvent.setup();
    render(<Counter initial={2} min={0} max={5} />);

    await user.click(screen.getByRole('button', { name: /increment/i }));
    expect(screen.getByTestId('counter-value')).toHaveTextContent('3');

    await user.click(screen.getByRole('button', { name: /decrement/i }));
    expect(screen.getByTestId('counter-value')).toHaveTextContent('2');
  });

  it('enforces minimum (0) and maximum limits', async () => {
    const user = userEvent.setup();
    render(<Counter initial={0} min={0} max={1} />);

    const decBtn = screen.getByRole('button', { name: /decrement/i });
    const incBtn = screen.getByRole('button', { name: /increment/i });

    expect(decBtn).toBeDisabled();
    await user.click(incBtn);
    expect(screen.getByTestId('counter-value')).toHaveTextContent('1');
    expect(incBtn).toBeDisabled();
  });

  it('resets back to initial value', async () => {
    const user = userEvent.setup();
    render(<Counter initial={4} />);

    await user.click(screen.getByRole('button', { name: /increment/i }));
    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByTestId('counter-value')).toHaveTextContent('4');
  });

  it('matches snapshot', () => {
    const { asFragment } = render(<Counter initial={0} min={0} max={10} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
