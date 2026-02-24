import Register from './Register.jsx';

export default {
  title: 'Customer Experience/Register',
  component: Register,
  tags: ['autodocs'],
  parameters: {
    route: '/register',
    docs: {
      description: {
        component: 'Account creation flow. This page does not accept component props.'
      }
    }
  }
};

export const Default = {};
