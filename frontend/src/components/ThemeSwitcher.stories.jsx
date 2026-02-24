import { expect, userEvent, within } from '@storybook/test';
import ThemeSwitcher from './ThemeSwitcher.jsx';

export default {
  title: 'Customer Experience/Theme Switcher',
  component: ThemeSwitcher,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  }
};

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /mode/i }));
    await expect(canvas.getByText('Choose your vibe')).toBeInTheDocument();
    await userEvent.click(canvas.getByText('Dark'));
  }
};
