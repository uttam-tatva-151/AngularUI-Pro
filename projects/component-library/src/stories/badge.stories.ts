import { Meta, StoryObj } from '@storybook/angular';
import { Badge } from '../lib/components/basic/badge/GenericComponent/badge';
import { GenericBadgeModel } from '../lib/models/badge';

type Story = StoryObj<Badge>;

const meta: Meta<Badge> = {
  title: 'Components/Badge/Generic - Customize Mode',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Generic Badge Component in Customize Mode

Custom badge designs created using the generic badge component.

**Created by:** Uttam
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    badge: {
      control: { type: 'object' },
      description: 'Badge configuration object',
      table: { category: 'Props' }
    },
    dismiss: { action: 'dismissed' },
  }
};

export default meta;

// 1. Modern Primary Badge
export const ModernPrimary: Story = {
  args: {
    badge: {
      label: 'Premium',
      backgroundColor: '#3b82f6',
      textColor: '#ffffff',
      shape: 'pill',
      shadow: true,
      elevation: 3,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: '0.875rem',
      style: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        letterSpacing: '0.025em',
        border: '1px solid #2563eb',
      }
    } as GenericBadgeModel,
  },
};

// 2. Glass Effect Badge
export const GlassEffect: Story = {
  args: {
    badge: {
      label: 'Glass',
      backgroundColor: 'rgba(255, 255, 255, 0.25)',
      textColor: '#1f2937',
      shape: 'rounded',
      shadow: true,
      elevation: 2,
      fontFamily: '"SF Pro Display", sans-serif',
      fontWeight: 500,
      style: {
        backdropFilter: 'blur(10px)',
        background: 'rgba(255, 255, 255, 0.25)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      }
    } as GenericBadgeModel,
  },
};

// 3. Neon Glow Badge
export const NeonGlow: Story = {
  args: {
    badge: {
      label: 'NEON',
      backgroundColor: '#000000',
      textColor: '#00ff88',
      shape: 'square',
      fontFamily: '"Courier New", monospace',
      fontWeight: 700,
      fontSize: '0.9rem',
      style: {
        background: '#000000',
        border: '2px solid #00ff88',
        boxShadow: '0 0 20px #00ff88, inset 0 0 20px rgba(0, 255, 136, 0.1)',
        textShadow: '0 0 10px #00ff88',
        textTransform: 'uppercase',
      }
    } as GenericBadgeModel,
  },
};

// 4. Success Badge with Icon
export const SuccessWithIcon: Story = {
  args: {
    badge: {
      label: 'Completed',
      backgroundColor: '#10b981',
      textColor: '#ffffff',
      shape: 'pill',
      shadow: true,
      elevation: 2,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
      fontSize: '0.875rem',
      icon: { name: 'mat-check_circle', position: 'left' },
      style: {
        background: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
      }
    } as GenericBadgeModel,
  },
};

// 5. Warning Alert
export const WarningAlert: Story = {
  args: {
    badge: {
      label: 'Attention',
      backgroundColor: '#f59e0b',
      textColor: '#92400e',
      shape: 'rounded',
      shadow: true,
      elevation: 3,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: '0.8rem',
      icon: { name: 'mat-warning', position: 'left' },
      animation: 'pulse',
      style: {
        background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      }
    } as GenericBadgeModel,
  },
};

// 6. Corporate Badge
export const Corporate: Story = {
  args: {
    badge: {
      label: 'Enterprise',
      backgroundColor: '#1e293b',
      textColor: '#f1f5f9',
      shape: 'square',
      shadow: true,
      elevation: 1,
      fontFamily: '"Roboto", sans-serif',
      fontWeight: 500,
      fontSize: '0.875rem',
      icon: { name: 'mat-business', position: 'left' },
      style: {
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        border: '1px solid #334155',
      }
    } as GenericBadgeModel,
  },
};

// 7. Notification Counter
export const NotificationCounter: Story = {
  args: {
    badge: {
      label: 5,
      backgroundColor: '#ef4444',
      textColor: '#ffffff',
      shape: 'round',
      shadow: true,
      elevation: 2,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: '0.75rem',
      animation: 'bounce',
      style: {
        minWidth: '20px',
        minHeight: '20px',
        background: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
      }
    } as GenericBadgeModel,
  },
};

// 8. Dismissible Badge
export const DismissibleBadge: Story = {
  args: {
    badge: {
      label: 'Close me',
      backgroundColor: '#8b5cf6',
      textColor: '#ffffff',
      shape: 'pill',
      shadow: true,
      elevation: 2,
      dismissible: true,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
      style: {
        background: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)',
      }
    } as GenericBadgeModel,
  },
};

// 9. Link Badge
export const LinkBadge: Story = {
  args: {
    badge: {
      "label": "Visit Site",
      "href": "https://storybook.js.org/",
      "target": "_blank",
      "backgroundColor": "#0ea5e9",
      "textColor": "#ffffff",
      "shape": "pill",
      "shadow": true,
      "elevation": 2,

      "icon": {
        "name": "mat-link",
        "position": "right"
      },

      "fontFamily": "\"Inter\", sans-serif",
      "fontWeight": 500,

      "style": {
        "background": "linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)",
        "textDecoration": "none"
      }
    },
  },
};

// 10. Max Value Badge
export const MaxValueBadge: Story = {
  args: {
    badge: {
      label: 150,
      max: 99,
      backgroundColor: '#dc2626',
      textColor: '#ffffff',
      shape: 'round',
      shadow: true,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: '0.75rem',
      style: {
        minWidth: '24px',
        minHeight: '24px',
      }
    } as GenericBadgeModel,
  },
};

// All Custom Badges Showcase
export const AllCustomBadges: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px;">

        <aui-badge [badge]="{
          label: 'Premium',
          backgroundColor: '#3b82f6',
          textColor: '#ffffff',
          shape: 'pill',
          shadow: true,
          elevation: 3,
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: '0.875rem',
          style: {
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            letterSpacing: '0.025em',
            border: '1px solid #2563eb'
          }
        }"></aui-badge>

        <aui-badge [badge]="{
          label: 'Glass',
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          textColor: '#1f2937',
          shape: 'rounded',
          shadow: true,
          elevation: 2,
          fontFamily: 'SF Pro Display, sans-serif',
          fontWeight: 500,
          style: {
            backdropFilter: 'blur(10px)',
            background: 'rgba(255, 255, 255, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
          }
        }"></aui-badge>

        <aui-badge [badge]="{
          label: 'NEON',
          backgroundColor: '#000000',
          textColor: '#00ff88',
          shape: 'square',
          fontFamily: 'Courier New, monospace',
          fontWeight: 700,
          fontSize: '0.9rem',
          style: {
            background: '#000000',
            border: '2px solid #00ff88',
            boxShadow: '0 0 20px #00ff88',
            textShadow: '0 0 10px #00ff88',
            textTransform: 'uppercase'
          }
        }"></aui-badge>

        <aui-badge [badge]="{
          label: 'Success',
          backgroundColor: '#10b981',
          textColor: '#ffffff',
          shape: 'pill',
          shadow: true,
          elevation: 2,
          icon: { name: 'mat-check_circle', position: 'left' },
          style: {
            background: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)'
          }
        }"></aui-badge>

        <aui-badge [badge]="{
          label: 5,
          backgroundColor: '#ef4444',
          textColor: '#ffffff',
          shape: 'round',
          shadow: true,
          elevation: 2,
          fontWeight: 600,
          fontSize: '0.75rem',
          style: {
            minWidth: '20px',
            minHeight: '20px',
            background: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)'
          }
        }"></aui-badge>

        <aui-badge [badge]="{
          label: 'Enterprise',
          backgroundColor: '#1e293b',
          textColor: '#f1f5f9',
          shape: 'square',
          shadow: true,
          icon: { name: 'mat-business', position: 'left' },
          style: {
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            border: '1px solid #334155'
          }
        }"></aui-badge>

      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Collection of custom badge designs showcasing different styles and use cases.',
      },
    },
  },
};

// Interactive Playground
export const Playground: Story = {
  args: {
    badge: {
      label: "Custom Badge",
      backgroundColor: "#3b82f6",
      textColor: "#ffffff",
      shape: "pill",
      shadow: true,
      elevation: 2,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
      fontSize: "0.875rem",
    } as GenericBadgeModel,
  },
  parameters: {
    docs: {
      description: {
        story: 'Playground for creating your own custom badge designs. Modify the badge object in the Controls panel.',
      },
    },
  },
};