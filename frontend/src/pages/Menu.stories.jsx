import { within, expect } from '@storybook/test';
import Menu from './Menu.jsx';

export default {
  title: 'Customer Experience/Menu',
  component: Menu,
  tags: ['autodocs']
};

export const Highlights = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Menu Highlights')).toBeInTheDocument();
    await expect(canvas.getByText('Hazelnut Cappuccino')).toBeInTheDocument();
  }
};
