import { Meta, StoryObj } from '@storybook/angular';
import { GenericHeaderComponent } from '../lib/components/layout/header/header';
import { GenericHeaderConfig } from '../lib/models/header';

type Story = StoryObj<GenericHeaderComponent>;

const meta: Meta<GenericHeaderComponent> = {
  title: 'Components/Header/Generic',
  component: GenericHeaderComponent,
  parameters: {
    docs: {
      description: {
        component: `
## Generic Header Component

Highly reusable, minimal, and accessible generic header for applications, pages, and panels.
Supports actions, avatars, icons, status, and all critical layout/UX needs.

**Created by:** Uttam
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    config: {
      control: { type: 'object' },
      description: 'Header configuration object',
      table: { category: 'Props' }
    },
    action: { action: 'action-clicked' }
  }
};

export default meta;

// 1. Application Header (fixed, full width, for site/app topbar)
export const AppHeader: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="position:fixed;top:0;left:0;width:100vw;z-index:99;">
        <aui-header [config]="config"></aui-header>
      </div>
      <div style="height:80px"></div>
    `
  }),
  args: {
    config: {
      title: 'My Application',
      icon: 'fa-solid fa-rocket',
      leftActions: [
        {
          icon: 'fa-solid fa-bars',
          ariaLabel: 'Open Menu',
          type: 'ghost',
        }
      ],
      rightActions: [
        {
          icon: 'fa-solid fa-user-circle',
          ariaLabel: 'Account',
          type: 'ghost',
        }
      ],
      background: 'linear-gradient(90deg, #1976d2 0%, #21cbf3 100%)',
      color: '#fff',
      divider: true,
      ariaLabel: 'Main Application Header',
      height: 56
    } as GenericHeaderConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'A fixed application header with left and right icons, gradient background, and divider. Appears at the top of the page.',
      },
    },
  },
};

// 2. Page Header (with avatar, status, and responsive)
export const PageHeaderWithAvatar: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:900px;margin:0 auto;padding-top:32px;">
        <aui-header [config]="config"></aui-header>
      </div>
    `
  }),
  args: {
    config: {
      title: 'Project Apollo',
      subtitle: 'Workspace Overview',
      avatarUrl: 'https://i.pravatar.cc/48?img=12',
      status: { text: 'Online', type: 'success' },
      leftActions: [
        { icon: 'fa-solid fa-arrow-left', ariaLabel: 'Back', type: 'primary' }
      ],
      rightActions: [
        { icon: 'fa-solid fa-cog', ariaLabel: 'Settings', type: 'ghost' }
      ],
      background: '#fff',
      color: '#222',
      border: true,
      height: 68
    } as GenericHeaderConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'Page header with avatar, subtitle, status badge, and back/settings actions. Responsive layout.',
      },
    },
  },
};

// 3. Minimal Panel Header (no icons, compact)
export const MinimalPanelHeader: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:480px;margin:2rem auto;">
        <aui-header [config]="config"></aui-header>
      </div>
    `
  }),
  args: {
    config: {
      title: 'Panel Title',
      divider: true,
      height: 44,
      background: '#f6f8fa'
    } as GenericHeaderConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'A minimal header for panels or cards, with title and divider only. Compact design.',
      },
    },
  },
};

// 4. Header with Many Actions (design edge case, multi-icon, wide)
export const ManyActionsEdgeCase: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:1200px;margin:0 auto;">
        <aui-header [config]="config"></aui-header>
      </div>
    `
  }),
  args: {
    config: {
      title: 'Admin Dashboard',
      subtitle: 'Overview',
      icon: 'fa-solid fa-gauge-high',
      leftActions: [
        { icon: 'fa-solid fa-bars', ariaLabel: 'Menu', type: 'ghost' },
        { icon: 'fa-solid fa-arrow-left', ariaLabel: 'Back', type: 'ghost' },
        { icon: 'fa-solid fa-search', ariaLabel: 'Search', type: 'ghost' }
      ],
      rightActions: [
        { icon: 'fa-solid fa-bell', ariaLabel: 'Notification', type: 'ghost' },
        { icon: 'fa-solid fa-envelope', ariaLabel: 'Messages', type: 'ghost' },
        { icon: 'fa-solid fa-user', ariaLabel: 'Profile', type: 'primary' },
        { icon: 'fa-solid fa-ellipsis-v', ariaLabel: 'More', type: 'ghost' }
      ],
      background: '#fff',
      color: '#222',
      divider: true,
      height: 64
    } as GenericHeaderConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'Header with many actions on both sides to check overflow and spacing. Use for admin or dashboard layouts.',
      },
    },
  },
};

// 5. Tall and Decorative Header (design edge case, big size, strong color)
export const DecorativeTallHeader: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="width:100vw;">
        <aui-header [config]="config"></aui-header>
      </div>
    `
  }),
  args: {
    config: {
      title: 'Marketing Campaign',
      subtitle: 'Spring 2025 Launch',
      icon: 'fa-solid fa-bullhorn',
      status: { text: 'ACTIVE', type: 'info' },
      leftActions: [
        { icon: 'fa-solid fa-arrow-left', ariaLabel: 'Back', type: 'primary' }
      ],
      rightActions: [
        { icon: 'fa-solid fa-share-nodes', ariaLabel: 'Share', type: 'ghost' },
        { icon: 'fa-solid fa-star', ariaLabel: 'Favorite', type: 'ghost' }
      ],
      background: 'linear-gradient(90deg, #34d399 0%, #3b82f6 100%)',
      color: '#fff',
      height: 110
    } as GenericHeaderConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'A tall and decorative header for landing pages or marketing with larger text, icons, and bold gradient.',
      },
    },
  },
};

// 6. Mobile/Small Size Header (responsive edge case)
export const MobileSizeHeader: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:380px;margin:0 auto;">
        <aui-header [config]="config"></aui-header>
      </div>
    `
  }),
  args: {
    config: {
      title: 'Mobile Header',
      subtitle: 'Compact',
      leftActions: [
        { icon: 'fa-solid fa-bars', ariaLabel: 'Menu', type: 'ghost' }
      ],
      rightActions: [
        { icon: 'fa-solid fa-user', ariaLabel: 'Profile', type: 'primary' }
      ],
      background: '#fff',
      color: '#222',
      divider: true,
      height: 48
    } as GenericHeaderConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'A compact header designed for mobile or small breakpoints.',
      },
    },
  },
};

// 7. Playground (interactive)
export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="margin:0 auto;min-width:340px;max-width:800px;">
        <aui-header [config]="config"></aui-header>
      </div>
    `
  }),
  args: {
    config: {
      title: 'Custom Header',
      subtitle: 'Subheading here',
      icon: 'fa-solid fa-puzzle-piece',
      avatarUrl: 'https://i.pravatar.cc/40?img=5',
      leftActions: [
        { icon: 'fa-solid fa-bars', ariaLabel: 'Menu', type: 'ghost' }
      ],
      rightActions: [
        { icon: 'fa-solid fa-bell', ariaLabel: 'Notifications', type: 'ghost' },
        { icon: 'fa-solid fa-user', ariaLabel: 'Profile', type: 'primary' }
      ],
      background: '#e0e7ef',
      color: '#212121',
      border: true,
      height: 64
    } as GenericHeaderConfig
  },
  parameters: {
    docs: {
      description: {
        story: 'A playground for trying different header configurations. Use the Controls panel to experiment!',
      },
    },
  },
};