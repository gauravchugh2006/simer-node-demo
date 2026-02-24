import { expect, userEvent, within } from '@storybook/test';
import Navbar from './Navbar.jsx';

const loggedInSession = {
  auth: {
    token: 'storybook-token',
    user: {
      firstName: 'Aarav',
      lastName: 'Sharma',
      email: 'aarav@example.com'
    }
  },
  cart: [
    { id: 'signature-latte', name: 'Signature Latte', price: 4.9, quantity: 2 },
    { id: 'cold-brew', name: 'Cold Brew Tonic', price: 5.8, quantity: 1 }
  ]
};

export default {
  title: 'Customer Experience/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Primary navigation header that adapts to authentication/cart state. This component does not accept props.'
      }
    }
  }
};

export const LoggedOut = {};

export const LoggedInWithCart = {
  parameters: {
    session: loggedInSession
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Account')).toBeInTheDocument();
    await expect(canvas.getByText('Cart')).toBeInTheDocument();
    await expect(canvas.getByText('3')).toBeInTheDocument();

    const menuButton = canvas.getByRole('button', { name: /light mode/i });
    await userEvent.click(menuButton);
    await expect(canvas.getByText('Choose your vibe')).toBeInTheDocument();
  }
};
