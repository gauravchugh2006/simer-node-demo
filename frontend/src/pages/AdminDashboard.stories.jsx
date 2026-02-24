import AdminDashboard from './AdminDashboard.jsx';

const adminOrdersMock = [
  {
    id: 501,
    customer_name: 'Rahul Verma',
    items: [{ name: 'Flat White' }, { name: 'Veg Puff' }],
    totalPrice: 10.5,
    status: 'placed',
    createdAt: new Date().toISOString()
  }
];

export default {
  title: 'Customer Experience/Admin Dashboard',
  component: AdminDashboard,
  tags: ['autodocs'],
  parameters: {
    route: '/admin',
    session: {
      auth: {
        token: 'story-admin-token',
        user: {
          firstName: 'Admin',
          lastName: 'User',
          email: 'admin@example.com',
          role: 'admin'
        }
      },
      api: {
        get: async () => ({ data: adminOrdersMock })
      }
    },
    docs: {
      description: {
        component: 'Back-office dashboard for order fulfillment. This page does not accept component props.'
      }
    }
  }
};

export const Default = {};
