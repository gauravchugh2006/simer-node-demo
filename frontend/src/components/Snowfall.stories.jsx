import Snowfall from './Snowfall.jsx';

export default {
  title: 'Customer Experience/Snowfall',
  component: Snowfall,
  tags: ['autodocs'],
  args: {
    count: 60
  },
  argTypes: {
    count: {
      control: { type: 'range', min: 10, max: 200, step: 10 },
      description: 'Number of snow particles rendered in the decorative animation.'
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'Ambient decorative snowfall layer used as a non-interactive visual accent.'
      }
    }
  }
};

export const Default = {};

export const Dense = {
  args: {
    count: 140
  }
};
