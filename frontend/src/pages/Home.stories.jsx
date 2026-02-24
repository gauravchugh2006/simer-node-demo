import { expect, userEvent, within } from '@storybook/test';
import Home from './Home.jsx';

export default {
  title: 'Customer Experience/Home',
  component: Home,
  tags: ['autodocs']
};

export const GuestLanding = {};

export const CartInteraction = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const addButtons = canvas.getAllByRole('button', { name: /add to cart/i });
    await userEvent.click(addButtons[0]);
    await expect(canvas.getByText(/was added to your cart/i)).toBeInTheDocument();
    await expect(canvas.getByText(/cart total/i)).toBeInTheDocument();
  }
};
