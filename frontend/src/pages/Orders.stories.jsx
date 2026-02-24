import Orders from './Orders.jsx';

const ordersMock = [
  {
    id: 101,
    items: [{ name: 'Signature Latte' }, { name: 'Chocolate Muffin' }],
    totalPrice: 11.4,
    status: 'preparing',
    createdAt: new Date().toISOString()
  }
];

export default {
  title: 'Customer Experience/Orders',
  component: Orders,
  tags: ['autodocs'],
  parameters: {
    route: '/orders',
    session: {
      auth: {
        token: 'story-order-token',
        user: {
          firstName: 'Mira',
          lastName: 'Joshi',
          email: 'mira@example.com'
        }
      },
      api: {
        get: async () => ({ data: ordersMock })
      }
    },
    docs: {
      description: {
        component: 'Order tracking page. This page does not accept component props and relies on authenticated API data.'
      }
    }
  }
};

export const Default = {};
