import Login from './Login.jsx';

export default {
  title: 'Customer Experience/Login',
  component: Login,
  tags: ['autodocs'],
  parameters: {
    route: '/login',
    docs: {
      description: {
        component: 'Authentication page used by returning customers. This page does not accept component props.'
      }
    }
  }
};

export const Default = {};
