import React, { useEffect } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../src/context/ThemeContext.jsx';
import { AuthProvider } from '../src/context/AuthContext.jsx';
import { CartProvider } from '../src/context/CartContext.jsx';
import api from '../src/services/api.js';
import '../src/styles.css';

const withProviders = (Story, context) => {
  const { session, route = '/' } = context.parameters;

  const Harness = () => {
    useEffect(() => {
      const authSnapshot = localStorage.getItem('ccd-auth');
      const cartSnapshot = localStorage.getItem('ccd-cart');
      const originalGet = api.get;
      const originalPost = api.post;
      const originalPatch = api.patch;

      if (session?.auth) {
        localStorage.setItem('ccd-auth', JSON.stringify(session.auth));
      } else {
        localStorage.removeItem('ccd-auth');
      }

      if (session?.cart) {
        localStorage.setItem('ccd-cart', JSON.stringify(session.cart));
      } else {
        localStorage.removeItem('ccd-cart');
      }

      if (session?.api?.get) {
        api.get = session.api.get;
      }
      if (session?.api?.post) {
        api.post = session.api.post;
      }
      if (session?.api?.patch) {
        api.patch = session.api.patch;
      }

      return () => {
        api.get = originalGet;
        api.post = originalPost;
        api.patch = originalPatch;
        authSnapshot ? localStorage.setItem('ccd-auth', authSnapshot) : localStorage.removeItem('ccd-auth');
        cartSnapshot ? localStorage.setItem('ccd-cart', cartSnapshot) : localStorage.removeItem('ccd-cart');
      };
    }, []);

    return (
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <MemoryRouter initialEntries={[route]}>
              <Story />
            </MemoryRouter>
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    );
  };

  return <Harness />;
};

const preview = {
  decorators: [withProviders],
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
};

export default preview;
