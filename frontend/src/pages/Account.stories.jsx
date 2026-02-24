import { expect, userEvent, within } from '@storybook/test';
import Account from './Account.jsx';

export default {
  title: 'Customer Experience/Account',
  component: Account,
  tags: ['autodocs'],
  parameters: {
    route: '/account',
    session: {
      auth: {
        token: 'story-token',
        user: {
          firstName: 'Isha',
          lastName: 'Patel',
          email: 'isha@example.com',
          city: 'Mumbai'
        }
      }
    }
  }
};

export const ProfileEditing = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const city = canvas.getByLabelText('City');
    await userEvent.clear(city);
    await userEvent.type(city, 'Pune');
    await userEvent.click(canvas.getByRole('button', { name: /save changes/i }));
    await expect(canvas.getByText(/saved successfully/i)).toBeInTheDocument();
  }
};
