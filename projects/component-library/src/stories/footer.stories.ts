import { Meta, StoryObj } from '@storybook/angular';
import { GenericFooterComponent } from '../lib/components/layout/footer/footer';
import { GenericFooterConfig } from '../lib/models/footer';

type Story = StoryObj<GenericFooterComponent>;

const meta: Meta<GenericFooterComponent> = {
  title: 'Components/Footer/Generic',
  component: GenericFooterComponent,
  parameters: {
    docs: {
      description: {
        component: `
## Generic Footer Component

A reusable, minimal, and accessible footer for applications, pages, and panels.
Supports actions, icons, background colors, and flexible alignment.

**Created by:** Uttam
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    config: {
      control: { type: 'object' },
      description: 'Footer configuration object',
      table: { category: 'Props' }
    }
  }
};

export default meta;

// 1. Application Footer (full width, fixed bottom)
export const AppFooter: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="position:fixed;bottom:0;left:0;width:100vw;z-index:99;">
        <aui-footer [config]="config"></aui-footer>
      </div>
      <div style="height:80px"></div>
    `
  }),
  args: {
    config: {
      text: '© 2025 My Company',
      leftActions: [
        { icon: 'fa-solid fa-info-circle', text: 'About', type: 'ghost' }
      ],
      rightActions: [
        { icon: 'fa-solid fa-gear', text: 'Settings', type: 'ghost' }
      ],
      background: '#222',
      color: '#fff',
      border: true,
      height: 52,
      ariaLabel: 'Application Footer'
    } as GenericFooterConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'A fixed application footer with copyright text, left/right actions, dark background, and white text.',
      },
    },
  },
};

// 2. Page Footer (light, centered)
export const PageFooter: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:900px;margin:2rem auto;">
        <aui-footer [config]="config"></aui-footer>
      </div>
    `
  }),
  args: {
    config: {
      text: 'Built with ❤️ by Team',
      icon: 'fa-solid fa-heart',
      background: '#f6f8fa',
      color: '#444',
      border: true,
      height: 48
    } as GenericFooterConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'A light footer with centered text and optional icon. Commonly used for pages.',
      },
    },
  },
};

// 3. Minimal Footer (only text)
export const MinimalFooter: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:480px;margin:2rem auto;">
        <aui-footer [config]="config"></aui-footer>
      </div>
    `
  }),
  args: {
    config: {
      text: 'Just a simple footer',
      background: '#fff',
      color: '#666',
      height: 40
    } as GenericFooterConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'Minimal footer with only text, no actions. Useful for cards/panels.',
      },
    },
  },
};

// 4. Footer with Many Links (edge case)
export const ManyLinksFooter: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:1200px;margin:0 auto;">
        <aui-footer [config]="config"></aui-footer>
      </div>
    `
  }),
  args: {
    config: {
      text: 'All rights reserved.',
      leftActions: [
        { text: 'Privacy Policy', type: 'ghost' },
        { text: 'Terms of Service', type: 'ghost' },
        { text: 'Help', type: 'ghost' }
      ],
      rightActions: [
        { icon: 'fa-brands fa-twitter', ariaLabel: 'Twitter', type: 'ghost' },
        { icon: 'fa-brands fa-linkedin', ariaLabel: 'LinkedIn', type: 'ghost' },
        { icon: 'fa-brands fa-github', ariaLabel: 'GitHub', type: 'ghost' }
      ],
      background: '#fff',
      color: '#000',
      border: true,
      height: 64
    } as GenericFooterConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'Footer with multiple left and right links, used for websites with policies, social icons, etc.',
      },
    },
  },
};

// 5. Playground (interactive)
export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="margin:0 auto;min-width:340px;max-width:800px;">
        <aui-footer [config]="config"></aui-footer>
      </div>
    `
  }),
  args: {
    config: {
      "text": "Custom Footer",
      "icon": "fa-solid fa-puzzle-piece",

      "leftActions": [{
        "text": "Docs",
        "type": "ghost"
      }],

      "rightActions": [{
        "icon": "fa fa-bell",
        "ariaLabel": "Notifications",
        "type": "ghost"
      }, {
        "icon": "fa-solid fa-user",
        "ariaLabel": "Profile",
        "type": "primary"
      }],

      "background": "#e0e7ef",
      "color": "#212121",
      "border": true,
      "height": 54
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'A playground to try different footer configurations. Use the Controls panel in Storybook to experiment!',
      },
    },
  },
};
