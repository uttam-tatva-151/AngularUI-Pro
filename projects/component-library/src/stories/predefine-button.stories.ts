import { Meta, StoryObj } from '@storybook/angular';
import { PredefinedButtonModel } from '../lib/models/preset-button';
import { PredefinedButton } from '../lib/components/basic/button/Variants/predefined/predefined.component';

type Story = StoryObj<PredefinedButton>;

const meta: Meta<PredefinedButton> = {
  title: 'Components/Button/Predefined - Professional Mode',
  component: PredefinedButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Professional Predefined Button Collection

A curated collection of modern, animated, and professionally designed button variants.
Built for creating stunning, accessible, and interactive user interfaces with minimal configuration.

**Created by:** Uttam

### Key Features:
- 🎨 **12+ Premium Variants**: From modern gradients to cyberpunk aesthetics
- ✨ **10+ Animations**: Smooth, performant, and engaging animations
- 📱 **Responsive Design**: Adapts beautifully across all devices
- ♿ **Accessibility**: WCAG 2.1 compliant with proper ARIA support
- 🚀 **Optimized Performance**: No animation jank, smooth transitions
- 🎯 **Easy to Use**: Simple API with powerful customization

### Available Variants:
- 🌟 **Premium**: Luxury gradient effects
- 🔮 **Glass**: Modern glassmorphism
- 💫 **Neon**: Cyberpunk-inspired glow
- 🤖 **Cyber**: Futuristic design
- 💧 **Liquid**: Fluid animations
- 🎭 **Morphing**: Shape-shifting effects
- 📊 **3D**: Depth and perspective
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    preset: {
      control: 'object',
      description: 'Button configuration with powerful presets',
      table: { category: 'Props' }
    },
    click: { action: 'clicked' },
  }
};

export default meta;

// Modern Collection
export const ModernCollection: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; padding: 32px; background: linear-gradient(135deg, #1a1a1a 0%, #2d3748 100%); border-radius: 16px;">

        <!-- Premium Variants -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Premium Collection</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Premium',
              variant: 'premium',
              icon: 'mat-star',
              animation: 'shine'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Enterprise',
              variant: 'premium',
              icon: 'mat-business',
              animation: 'pulse'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Pro',
              variant: 'premium',
              icon: 'mat-diamond',
              animation: 'float'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Glass Effects -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Glass Effects</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Glass',
              variant: 'glass',
              icon: 'mat-blur_on'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Frosted',
              variant: 'glass',
              icon: 'mat-ac_unit'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Transparent',
              variant: 'glass',
              icon: 'mat-opacity'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Neon Effects -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Neon Collection</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'CYBER',
              variant: 'neon',
              animation: 'pulse'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'FUTURE',
              variant: 'neon',
              animation: 'glitch'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'NEON',
              variant: 'neon',
              animation: 'shine'
            }"></aui-predefined-button>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of premium button variants with modern effects and animations.',
      },
    },
  },
};

// Animation Showcase
export const AnimationShowcase: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; padding: 32px; background: linear-gradient(135deg, #2d3748 0%, #1a1a1a 100%); border-radius: 16px;">

        <!-- Wave Animations -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Wave Effects</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Ripple',
              variant: 'primary',
              animation: 'wave'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Pulse',
              variant: 'success',
              animation: 'pulse'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Float',
              variant: 'info',
              animation: 'float'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Morphing Animations -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Morphing Effects</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Morph',
              variant: '3d',
              animation: 'morph'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Transform',
              variant: '3d',
              animation: 'transform'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Expand',
              variant: '3d',
              animation: 'expand'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Liquid Animations -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Liquid Effects</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Liquid',
              variant: 'liquid',
              animation: 'liquid-fill'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Flow',
              variant: 'liquid',
              animation: 'flow'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Wave',
              variant: 'liquid',
              animation: 'wave'
            }"></aui-predefined-button>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Collection of animated buttons showcasing different animation effects.',
      },
    },
  },
};

// Interactive Examples
export const InteractiveButtons: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; padding: 32px; background: linear-gradient(135deg, #1a1a1a 0%, #2d3748 100%); border-radius: 16px;">

        <!-- Call to Action -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Call to Action</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Get Started',
              variant: 'premium',
              animation: 'shine',
              size: 'large'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Learn More',
              variant: 'glass',
              animation: 'pulse',
              size: 'large'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Form Actions -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Form Actions</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Submit',
              variant: 'success',
              icon: 'mat-check',
              animation: 'wave'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Cancel',
              variant: 'danger',
              icon: 'mat-close',
              animation: 'shake'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Social Actions -->
        <div>
          <h3 style="color: white; margin-bottom: 16px; font-family: Inter, sans-serif;">Social Actions</h3>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <aui-predefined-button [preset]="{
              label: 'Share',
              variant: 'cyber',
              icon: 'mat-share',
              animation: 'glitch'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Follow',
              variant: 'neon',
              icon: 'mat-person_add',
              animation: 'pulse'
            }"></aui-predefined-button>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive button examples for different use cases.',
      },
    },
  },
};

// Size Variations
export const SizeVariations: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px; padding: 32px; background: linear-gradient(135deg, #1a1a1a 0%, #2d3748 100%); border-radius: 16px;">
        <div style="display: flex; gap: 16px; align-items: center;">
          <aui-predefined-button [preset]="{
            label: 'Small',
            variant: 'premium',
            size: 'small'
          }"></aui-predefined-button>

          <aui-predefined-button [preset]="{
            label: 'Medium',
            variant: 'premium',
            size: 'medium'
          }"></aui-predefined-button>

          <aui-predefined-button [preset]="{
            label: 'Large',
            variant: 'premium',
            size: 'large'
          }"></aui-predefined-button>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Button size variations with consistent styling.',
      },
    },
  },
};

// Design System Integration
export const DesignSystem: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; padding: 32px; background: linear-gradient(135deg, #1a1a1a 0%, #2d3748 100%); border-radius: 16px;">

        <!-- Primary Actions -->
        <div style="background: rgba(255,255,255,0.1); padding: 24px; border-radius: 12px;">
          <h3 style="color: white; margin-bottom: 16px;">Primary Actions</h3>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <aui-predefined-button [preset]="{
              label: 'Create New',
              variant: 'premium',
              icon: 'mat-add',
              animation: 'shine'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Edit Profile',
              variant: 'glass',
              icon: 'mat-edit',
              animation: 'pulse'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Secondary Actions -->
        <div style="background: rgba(255,255,255,0.1); padding: 24px; border-radius: 12px;">
          <h3 style="color: white; margin-bottom: 16px;">Secondary Actions</h3>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <aui-predefined-button [preset]="{
              label: 'Settings',
              variant: 'cyber',
              icon: 'mat-settings',
              animation: 'glitch'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Help',
              variant: 'neon',
              icon: 'mat-help',
              animation: 'pulse'
            }"></aui-predefined-button>
          </div>
        </div>

        <!-- Danger Zone -->
        <div style="background: rgba(255,255,255,0.1); padding: 24px; border-radius: 12px;">
          <h3 style="color: white; margin-bottom: 16px;">Danger Zone</h3>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <aui-predefined-button [preset]="{
              label: 'Delete Account',
              variant: 'danger',
              icon: 'mat-delete',
              animation: 'shake'
            }"></aui-predefined-button>

            <aui-predefined-button [preset]="{
              label: 'Reset All',
              variant: 'warning',
              icon: 'mat-refresh',
              animation: 'rotate'
            }"></aui-predefined-button>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Integration examples showing how buttons work within a design system.',
      },
    },
  },
};

// Interactive Playground
export const Playground: Story = {
  args: {
    preset: {
      label: "Customize Me",
      variant: "premium",
      size: "medium",
      icon: "mat-star",
      animation: "shine",
      disabled: false
    } as PredefinedButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: `
### Interactive Playground

Experiment with the predefined button component using the Controls panel below.

**Available Options:**
- **label**: Button text
- **variant**: premium, glass, neon, cyber, liquid, 3d
- **size**: small, medium, large
- **icon**: Material Icon name
- **animation**: shine, pulse, wave, morph, glitch
- **disabled**: true/false
        `,
      },
    },
  },
};