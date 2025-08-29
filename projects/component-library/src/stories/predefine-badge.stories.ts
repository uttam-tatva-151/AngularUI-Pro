import { Meta, StoryObj } from '@storybook/angular';
import { PredefinedBadgeModel } from '../lib/models/preset-badge';
import { PredefinedBadge } from '../lib/components/basic/badge/Varients/predefined/predefined.component';

type Story = StoryObj<PredefinedBadge>;

const meta: Meta<PredefinedBadge> = {
  title: 'Components/Badge/Predefined - Easy Mode',
  component: PredefinedBadge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Predefined Badge Component in Easy Mode

Modern, predefined badge designs with limited customization for consistent UI.
Only expose essential properties while maintaining beautiful, professional styling.

**Created by:** Uttam

### Features:
- 🎨 **9 Modern Variants**: primary, secondary, success, danger, warning, info, premium, glass, neon
- 📏 **4 Responsive Sizes**: small, medium, large, xl
- 🔧 **Simple API**: Only 5 configurable properties
- ✨ **Professional Styling**: Gradients, shadows, modern typography
- 🚀 **Consistent Design**: All badges follow the same design language
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    preset: {
      control: { type: 'object' },
      description: 'Predefined badge configuration with limited but powerful options',
      table: { category: 'Props' }
    },
    dismiss: { action: 'dismissed' },
  }
};

export default meta;

// Basic Examples - All Variants
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center; padding: 20px; background: #f8fafc; border-radius: 8px;">
        <aui-predefined-badge [preset]="{label: 'Primary', variant: 'primary'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Secondary', variant: 'secondary'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Success', variant: 'success'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Danger', variant: 'danger'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Warning', variant: 'warning'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Info', variant: 'info'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Premium', variant: 'premium'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Glass', variant: 'glass'}"></aui-predefined-badge>
        <aui-predefined-badge [preset]="{label: 'Neon', variant: 'neon'}"></aui-predefined-badge>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'All available predefined badge variants with modern gradient designs and professional styling.',
      },
    },
  },
};

// Size Variations
export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 16px; align-items: center; padding: 20px; background: #f8fafc; border-radius: 8px;">
        <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">
          <aui-predefined-badge [preset]="{label: 'Small', variant: 'primary', size: 'small'}"></aui-predefined-badge>
          <small style="color: #64748b;">Small</small>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">
          <aui-predefined-badge [preset]="{label: 'Medium', variant: 'primary', size: 'medium'}"></aui-predefined-badge>
          <small style="color: #64748b;">Medium</small>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">
          <aui-predefined-badge [preset]="{label: 'Large', variant: 'primary', size: 'large'}"></aui-predefined-badge>
          <small style="color: #64748b;">Large</small>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">
          <aui-predefined-badge [preset]="{label: 'Extra Large', variant: 'primary', size: 'xl'}"></aui-predefined-badge>
          <small style="color: #64748b;">XL</small>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Different badge sizes with consistent padding and typography scaling.',
      },
    },
  },
};

// Interactive Examples
export const Primary: Story = {
  args: {
    preset: {
      label: 'Primary Badge',
      variant: 'primary',
      size: 'medium',
    } as PredefinedBadgeModel,
  },
};

export const Success: Story = {
  args: {
    preset: {
      label: 'Success',
      variant: 'success',
      size: 'medium',
    } as PredefinedBadgeModel,
  },
};

export const Premium: Story = {
  args: {
    preset: {
      label: 'Premium',
      variant: 'premium',
      size: 'medium',
    } as PredefinedBadgeModel,
  },
};

export const WithIcon: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center; padding: 20px; background: #f8fafc; border-radius: 8px;">
        <aui-predefined-badge [preset]="{
          label: 'Verified',
          variant: 'success',
          icon: {name: 'mat-check_circle', position: 'left'}
        }"></aui-predefined-badge>

        <aui-predefined-badge [preset]="{
          label: 'Warning',
          variant: 'warning',
          icon: {name: 'mat-warning', position: 'left'}
        }"></aui-predefined-badge>

        <aui-predefined-badge [preset]="{
          label: 'Premium',
          variant: 'premium',
          icon: {name: 'mat-star', position: 'left'}
        }"></aui-predefined-badge>

        <aui-predefined-badge [preset]="{
          label: 'Info',
          variant: 'info',
          icon: {name: 'mat-info', position: 'left'}
        }"></aui-predefined-badge>

        <aui-predefined-badge [preset]="{
          label: 'Settings',
          variant: 'secondary',
          icon: {name: 'mat-settings', position: 'right'}
        }"></aui-predefined-badge>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Predefined badges with Material Icons for enhanced visual communication.',
      },
    },
  },
};

export const Dismissible: Story = {
  args: {
    preset: {
      label: 'Dismissible Badge',
      variant: 'danger',
      dismissible: true,
      size: 'medium',
    } as PredefinedBadgeModel,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dismissible badge with close functionality. Check the Actions panel when dismissed.',
      },
    },
  },
};

// Real-world Usage Examples
export const StatusIndicators: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 20px; padding: 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; color: white;">

        <div>
          <h4 style="margin: 0 0 12px 0; color: white; font-weight: 600;">User Status</h4>
          <div style="display: flex; gap: 8px; align-items: center;">
            <aui-predefined-badge [preset]="{label: 'Online', variant: 'success', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Away', variant: 'warning', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Busy', variant: 'danger', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Offline', variant: 'secondary', size: 'small'}"></aui-predefined-badge>
          </div>
        </div>

        <div>
          <h4 style="margin: 0 0 12px 0; color: white; font-weight: 600;">Feature Badges</h4>
          <div style="display: flex; gap: 8px; align-items: center;">
            <aui-predefined-badge [preset]="{label: 'New', variant: 'neon', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Pro', variant: 'premium', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Beta', variant: 'glass', size: 'small'}"></aui-predefined-badge>
          </div>
        </div>

        <div>
          <h4 style="margin: 0 0 12px 0; color: white; font-weight: 600;">Notifications</h4>
          <div style="display: flex; gap: 12px; align-items: center;">
            <span style="color: rgba(255,255,255,0.9);">Messages</span>
            <aui-predefined-badge [preset]="{label: '3', variant: 'danger', size: 'small'}"></aui-predefined-badge>
            <span style="color: rgba(255,255,255,0.9); margin-left: 16px;">Tasks</span>
            <aui-predefined-badge [preset]="{label: '12', variant: 'info', size: 'small'}"></aui-predefined-badge>
          </div>
        </div>

      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Real-world usage examples showing how predefined badges work in modern UI designs.',
      },
    },
  },
};

// Special Variants Showcase
export const SpecialVariants: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px; padding: 24px; background: #1a1a1a; border-radius: 12px;">

        <div style="display: flex; flex-direction: column; gap: 12px;">
          <h4 style="margin: 0; color: white; font-weight: 600;">Premium Variant</h4>
          <div style="display: flex; gap: 8px; align-items: center;">
            <aui-predefined-badge [preset]="{label: 'VIP Member', variant: 'premium', size: 'medium'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Pro Plan', variant: 'premium', size: 'large'}"></aui-predefined-badge>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px;">
          <h4 style="margin: 0; color: white; font-weight: 600;">Glass Morphism</h4>
          <div style="display: flex; gap: 8px; align-items: center;">
            <aui-predefined-badge [preset]="{label: 'Glass UI', variant: 'glass', size: 'medium'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Modern', variant: 'glass', size: 'large'}"></aui-predefined-badge>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px;">
          <h4 style="margin: 0; color: white; font-weight: 600;">Neon Glow</h4>
          <div style="display: flex; gap: 8px; align-items: center;">
            <aui-predefined-badge [preset]="{label: 'CYBERPUNK', variant: 'neon', size: 'medium'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'FUTURE', variant: 'neon', size: 'large'}"></aui-predefined-badge>
          </div>
        </div>

      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Special variant badges: Premium (luxury gradient), Glass (glassmorphism), and Neon (cyberpunk glow).',
      },
    },
  },
};

// Complete Design System Showcase
export const DesignSystemShowcase: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; padding: 24px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); border-radius: 16px;">

        <!-- Status Row -->
        <div style="background: rgba(255,255,255,0.1); padding: 16px; border-radius: 12px; backdrop-filter: blur(10px);">
          <h5 style="margin: 0 0 12px 0; color: white; font-weight: 600;">Status</h5>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <aui-predefined-badge [preset]="{label: 'Active', variant: 'success', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Pending', variant: 'warning', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Error', variant: 'danger', size: 'small'}"></aui-predefined-badge>
          </div>
        </div>

        <!-- Premium Features -->
        <div style="background: rgba(255,255,255,0.1); padding: 16px; border-radius: 12px; backdrop-filter: blur(10px);">
          <h5 style="margin: 0 0 12px 0; color: white; font-weight: 600;">Premium</h5>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <aui-predefined-badge [preset]="{label: 'Pro', variant: 'premium', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'Enterprise', variant: 'premium', size: 'medium'}"></aui-predefined-badge>
          </div>
        </div>

        <!-- Information -->
        <div style="background: rgba(255,255,255,0.1); padding: 16px; border-radius: 12px; backdrop-filter: blur(10px);">
          <h5 style="margin: 0 0 12px 0; color: white; font-weight: 600;">Info</h5>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <aui-predefined-badge [preset]="{label: 'Beta', variant: 'info', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'v2.1.0', variant: 'secondary', size: 'small'}"></aui-predefined-badge>
          </div>
        </div>

        <!-- Special Effects -->
        <div style="background: rgba(255,255,255,0.1); padding: 16px; border-radius: 12px; backdrop-filter: blur(10px);">
          <h5 style="margin: 0 0 12px 0; color: white; font-weight: 600;">Special</h5>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <aui-predefined-badge [preset]="{label: 'Glass', variant: 'glass', size: 'small'}"></aui-predefined-badge>
            <aui-predefined-badge [preset]="{label: 'NEON', variant: 'neon', size: 'small'}"></aui-predefined-badge>
          </div>
        </div>

      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete design system showcase demonstrating how predefined badges work together in a modern UI.',
      },
    },
  },
};

// Interactive Playground
export const Playground: Story = {
  args: {
    preset: {
      "label": "Playground Badge",
      "size": "medium",
      "dismissible": false,
      "variant": "secondary"
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
**Interactive Playground**

Experiment with the predefined badge component using the Controls panel below.

**Available Options:**
- **label**: Text content (string or number)
- **variant**: primary, secondary, success, danger, warning, info, premium, glass, neon
- **size**: small, medium, large, xl
- **icon**: Material Icon with position (left/right)
- **dismissible**: Enable close button
        `,
      },
    },
  },
};