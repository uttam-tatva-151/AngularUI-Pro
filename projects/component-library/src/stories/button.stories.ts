import { Meta, StoryObj } from '@storybook/angular';
import { Button } from '../lib/components/basic/button/GenericComponent/button';
import { GenericButtonModel } from '../lib/models/button';

type Story = StoryObj<Button>;

const meta: Meta<Button> = {
  title: 'Components/Button/Generic - Customize Mode',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Generic Button Component in Customize Mode

Custom button designs created using the generic button component for different user types and use cases.

**Created by:** Uttam

### User Types & Customization Examples:
- **UI/UX Designer**: Focus on visual appeal and modern aesthetics
- **Developer**: Emphasis on functionality and technical features
- **Product Manager**: Business-focused buttons for conversion optimization
- **Enterprise User**: Corporate branding and accessibility compliance
- **Creative Professional**: Artistic and unique design approaches
- **E-commerce Manager**: Shopping and transaction-focused buttons
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    button: {
      control: { type: 'object' },
      description: 'Button configuration object',
      table: { category: 'Props' }
    },
    click: { action: 'clicked' },
    focus: { action: 'focused' },
    blur: { action: 'blurred' },
    mouseEnter: { action: 'mouse entered' },
    mouseLeave: { action: 'mouse left' },
  }
};

export default meta;

// 1. UI/UX Designer - Modern Gradient Button
export const DesignerModernGradient: Story = {
  args: {
    button: {
      label: 'Get Started',
      color: 'primary',
      size: 'large',
      gradient: true,
      rounded: true,
      shadow: true,
      elevation: 3,
      ripple: true,
      animation: 'pulse',
      fontFamily: '"Inter", sans-serif',
      fontWeight: '600',
      fontSize: '1.125rem',
      style: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        border: 'none',
        padding: '1rem 2.5rem',
        letterSpacing: '0.025em',
        textTransform: 'uppercase',
      },
      tooltip: 'Start your journey with us',
      tooltipPosition: 'top',
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**UI/UX Designer Focus**: Modern gradient design with smooth animations, perfect typography, and enhanced user experience features.',
      },
    },
  },
};

// 2. Developer - Technical Feature Button
export const DeveloperTechnical: Story = {
  args: {
    button: {
      label: 'Deploy to Production',
      color: 'success',
      size: 'medium',
      outlined: false,
      icon: 'mat-cloud-upload',
      iconPosition: 'left',
      loading: false,
      disabled: false,
      ripple: true,
      type: 'submit',
      autofocus: true,
      fontFamily: '"JetBrains Mono", monospace',
      fontWeight: '500',
      backgroundColor: '#10b981',
      textColor: '#ffffff',
      borderColor: '#059669',
      borderWidth: '2px',
      style: {
        textTransform: 'none',
        fontFeatureSettings: '"liga" 1',
      },
      tooltip: 'Ctrl+Shift+D',
      tooltipPosition: 'bottom',
      ariaLabel: 'Deploy application to production environment',
      dataAttributes: {
        'test-id': 'deploy-button',
        'analytics-event': 'production-deploy',
        'feature-flag': 'enable-deployment',
      },
      onClick: (event) => console.log('Deploy initiated:', event),
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Developer Focus**: Technical button with keyboard shortcuts, accessibility attributes, analytics tracking, and proper semantic markup.',
      },
    },
  },
};

// 3. Product Manager - Conversion Optimized
export const ProductManagerCTA: Story = {
  args: {
    button: {
      label: 'Start Free Trial',
      color: 'primary',
      size: 'large',
      block: true,
      shadow: true,
      elevation: 4,
      ripple: true,
      animation: 'bounce',
      icon: 'mat-rocket_launch',
      iconPosition: 'right',
      fontFamily: '"Roboto", sans-serif',
      fontWeight: '700',
      fontSize: '1.25rem',
      backgroundColor: '#f97316',
      textColor: '#ffffff',
      style: {
        background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        padding: '1.25rem 3rem',
        borderRadius: '12px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        boxShadow: '0 10px 25px rgba(249, 115, 22, 0.4)',
      },
      tooltip: 'No credit card required • Cancel anytime',
      tooltipPosition: 'top',
      ariaLabel: 'Start your 14-day free trial',
      dataAttributes: {
        'conversion-goal': 'trial-signup',
        'ab-test': 'orange-cta-v2',
        'priority': 'high',
      },
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Product Manager Focus**: High-conversion CTA button optimized for user acquisition with compelling copy and visual hierarchy.',
      },
    },
  },
};

// 4. Enterprise User - Corporate Compliance
export const EnterpriseCorporate: Story = {
  args: {
    button: {
      label: 'Submit Report',
      color: 'secondary',
      size: 'medium',
      outlined: true,
      icon: 'mat-description',
      iconPosition: 'left',
      disabled: false,
      type: 'submit',
      fontFamily: '"Arial", sans-serif',
      fontWeight: '500',
      fontSize: '1rem',
      backgroundColor: '#ffffff',
      textColor: '#1e293b',
      borderColor: '#475569',
      borderWidth: '1px',
      style: {
        textTransform: 'none',
        borderRadius: '4px',
        padding: '0.75rem 1.5rem',
      },
      tooltip: 'Submit quarterly compliance report',
      tooltipPosition: 'top',
      ariaLabel: 'Submit quarterly compliance report to regulatory body',
      ariaDescribedBy: 'report-help-text',
      role: 'button',
      tabIndex: 0,
      dataAttributes: {
        'compliance-required': true,
        'audit-trail': 'enabled',
        'security-level': 'high',
        'department': 'legal',
      },
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Enterprise Focus**: Corporate-compliant button with proper accessibility, audit trails, and conservative styling for business applications.',
      },
    },
  },
};

// 5. Creative Professional - Artistic Design
export const CreativeArtistic: Story = {
  args: {
    button: {
      label: 'Create Magic',
      color: 'gradient',
      size: 'large',
      rounded: true,
      shadow: true,
      elevation: 5,
      ripple: true,
      animation: 'pulse',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9.5 15.5L4.5 10.5L3 12L9.5 18.5L21 7L19.5 5.5L9.5 15.5Z"/></svg>',
      iconPosition: 'left',
      fontFamily: '"Playfair Display", serif',
      fontWeight: '700',
      fontSize: '1.2rem',
      style: {
        background: 'conic-gradient(from 45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7, #dda0dd, #ff6b6b)',
        border: 'none',
        padding: '1.2rem 2.5rem',
        borderRadius: '50px',
        textShadow: '0 2px 4px rgba(0,0,0,0.3)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.1), 0 5px 15px rgba(0,0,0,0.05)',
        letterSpacing: '0.05em',
        position: 'relative',
        overflow: 'hidden',
      },
      tooltip: '✨ Unleash your creativity',
      tooltipPosition: 'top',
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Creative Professional Focus**: Artistic button with unique gradients, custom SVG icons, and creative typography for design-focused applications.',
      },
    },
  },
};

// 6. E-commerce Manager - Shopping CTA
export const EcommerceShopping: Story = {
  args: {
    button: {
      label: 'Add to Cart',
      color: 'warning',
      size: 'large',
      shadow: true,
      elevation: 2,
      ripple: true,
      icon: 'mat-shopping_cart',
      iconPosition: 'left',
      fontFamily: '"Open Sans", sans-serif',
      fontWeight: '600',
      fontSize: '1.1rem',
      backgroundColor: '#eab308',
      textColor: '#422006',
      style: {
        background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)',
        padding: '1rem 2rem',
        borderRadius: '8px',
        border: '2px solid #d97706',
        textTransform: 'uppercase',
        letterSpacing: '0.025em',
      },
      tooltip: 'Free shipping on orders over $50',
      tooltipPosition: 'top',
      ariaLabel: 'Add this item to your shopping cart',
      dataAttributes: {
        'product-id': 'btn-add-cart',
        'analytics-event': 'add-to-cart',
        'cart-action': 'add',
        'price': '29.99',
      },
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**E-commerce Focus**: Shopping-optimized button with clear product actions, pricing data, and conversion-focused design.',
      },
    },
  },
};

// 7. Loading & Error States Demo
export const LoadingStatesDemo: Story = {
  args: {
    button: {
      label: 'Processing Payment',
      color: 'primary',
      size: 'large',
      loading: true,
      disabled: false,
      icon: 'mat-payment',
      iconPosition: 'left',
      ripple: false,
      fontFamily: '"Inter", sans-serif',
      fontWeight: '500',
      style: {
        padding: '1rem 2rem',
        minWidth: '200px',
      },
      tooltip: 'Please wait while we process your payment',
      tooltipPosition: 'top',
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Loading States**: Demonstrates loading spinner and disabled states for async operations.',
      },
    },
  },
};

// 8. Link Button for Navigation
export const NavigationLink: Story = {
  args: {
    button: {
      label: 'View Documentation',
      href: 'https://storybook.js.org/docs',
      target: '_blank',
      rel: 'noopener noreferrer',
      color: 'info',
      size: 'medium',
      outlined: true,
      icon: 'mat-open_in_new',
      iconPosition: 'right',
      fontFamily: '"Inter", sans-serif',
      fontWeight: '500',
      style: {
        textDecoration: 'none',
        padding: '0.75rem 1.5rem',
      },
      tooltip: 'Opens in new tab',
      tooltipPosition: 'top',
      ariaLabel: 'View documentation in new tab',
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Navigation Focus**: Link-style button for external navigation with proper accessibility and security attributes.',
      },
    },
  },
};

// 9. Accessibility Focused Button
export const AccessibilityFocused: Story = {
  args: {
    button: {
      label: 'Voice Command',
      color: 'secondary',
      size: 'large',
      icon: 'mat-mic',
      iconPosition: 'left',
      autofocus: false,
      tabIndex: 0,
      fontFamily: '"Arial", sans-serif',
      fontWeight: '600',
      fontSize: '1.125rem',
      style: {
        padding: '1rem 2rem',
        border: '3px solid #374151',
        borderRadius: '8px',
        backgroundColor: '#f9fafb',
        color: '#111827',
      },
      tooltip: 'Press Space or Enter to activate voice command',
      tooltipPosition: 'bottom',
      ariaLabel: 'Activate voice command interface',
      ariaDescribedBy: 'voice-help-text',
      ariaPressed: false,
      role: 'button',
      dataAttributes: {
        'accessibility-enhanced': true,
        'keyboard-navigation': 'enabled',
        'screen-reader-optimized': true,
      },
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Accessibility Focus**: Fully accessible button with comprehensive ARIA attributes, keyboard navigation, and screen reader support.',
      },
    },
  },
};

// 10. Mobile-Optimized Button
export const MobileOptimized: Story = {
  args: {
    button: {
      label: 'Tap to Continue',
      color: 'primary',
      size: 'large',
      block: true,
      rounded: true,
      shadow: true,
      elevation: 2,
      ripple: true,
      fontFamily: '"San Francisco", "-apple-system", sans-serif',
      fontWeight: '600',
      fontSize: '1.1rem',
      style: {
        padding: '1.25rem 2rem',
        minHeight: '56px',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, #007AFF 0%, #0051D0 100%)',
        border: 'none',
        touchAction: 'manipulation',
      },
      tooltip: 'Optimized for touch devices',
      tooltipPosition: 'top',
      dataAttributes: {
        'mobile-optimized': true,
        'touch-target': 'large',
        'tap-highlight': 'disabled',
      },
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: '**Mobile Focus**: Touch-optimized button with large tap targets, mobile-friendly styling, and gesture support.',
      },
    },
  },
};

// All Custom Buttons Showcase
export const AllCustomButtons: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px;">

        <!-- Designer Modern -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">UI/UX Designer</h4>
          <aui-button [button]="{
            label: 'Get Started',
            color: 'primary',
            size: 'large',
            gradient: true,
            rounded: true,
            shadow: true,
            elevation: 3,
            ripple: true,
            style: {
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: '1rem 2.5rem',
              letterSpacing: '0.025em'
            }
          }"></aui-button>
        </div>

        <!-- Developer Technical -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">Developer</h4>
          <aui-button [button]="{
            label: 'Deploy',
            color: 'success',
            size: 'medium',
            icon: 'mat-cloud_upload',
            iconPosition: 'left',
            fontFamily: 'JetBrains Mono, monospace',
            dataAttributes: { 'test-id': 'deploy-btn' }
          }"></aui-button>
        </div>

        <!-- Product Manager CTA -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">Product Manager</h4>
          <aui-button [button]="{
            label: 'Start Free Trial',
            color: 'primary',
            size: 'large',
            block: true,
            animation: 'bounce',
            backgroundColor: '#f97316',
            style: {
              background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
              padding: '1rem 2rem',
              textTransform: 'uppercase'
            }
          }"></aui-button>
        </div>

        <!-- Enterprise Corporate -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">Enterprise</h4>
          <aui-button [button]="{
            label: 'Submit Report',
            color: 'secondary',
            outlined: true,
            icon: 'mat-description',
            iconPosition: 'left',
            fontFamily: 'Arial, sans-serif',
            ariaLabel: 'Submit compliance report'
          }"></aui-button>
        </div>

        <!-- Creative Artistic -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">Creative Professional</h4>
          <aui-button [button]="{
            label: 'Create Magic',
            rounded: true,
            elevation: 5,
            fontFamily: 'Playfair Display, serif',
            style: {
              background: 'conic-gradient(from 45deg, #ff6b6b, #4ecdc4, #45b7d1, #ffeaa7)',
              padding: '1rem 2rem',
              borderRadius: '50px'
            }
          }"></aui-button>
        </div>

        <!-- E-commerce Shopping -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">E-commerce</h4>
          <aui-button [button]="{
            label: 'Add to Cart',
            color: 'warning',
            icon: 'mat-shopping_cart',
            iconPosition: 'left',
            backgroundColor: '#eab308',
            style: {
              background: 'linear-gradient(135deg, #fbbf24 0%, #eab308 100%)',
              textTransform: 'uppercase'
            }
          }"></aui-button>
        </div>

        <!-- Loading State -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">Loading State</h4>
          <aui-button [button]="{
            label: 'Processing...',
            color: 'primary',
            loading: true,
            icon: 'mat-payment',
            style: { minWidth: '150px' }
          }"></aui-button>
        </div>

        <!-- Mobile Optimized -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px;">
          <h4 style="color: white; margin: 0 0 16px 0; font-family: Inter, sans-serif;">Mobile Optimized</h4>
          <aui-button [button]="{
            label: 'Tap to Continue',
            block: true,
            rounded: true,
            ripple: true,
            style: {
              padding: '1.25rem 2rem',
              minHeight: '56px',
              borderRadius: '16px'
            }
          }"></aui-button>
        </div>

      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Collection of custom button designs showcasing different user types and their specific customization needs.',
      },
    },
  },
};

// Interactive Playground
export const Playground: Story = {
  args: {
    button: {
      label: "Custom Button",
      color: "primary",
      size: "medium",
      shadow: true,
      elevation: 2,
      ripple: true,
      fontFamily: '"Inter", sans-serif',
      fontWeight: '500',
      fontSize: "1rem",
      style: {
        padding: '0.75rem 1.5rem',
      }
    } as GenericButtonModel,
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground for creating your own custom button designs. Modify the button object in the Controls panel to experiment with different configurations.',
      },
    },
  },
};

// Real-world Usage Examples
export const RealWorldExamples: Story = {
  render: () => ({
    template: `
      <div style="padding: 20px; max-width: 800px; font-family: Inter, sans-serif;">
        <h3 style="margin-bottom: 24px; color: #1f2937;">Real-world Button Examples</h3>

        <!-- Form Buttons -->
        <div style="margin-bottom: 32px;">
          <h4 style="margin-bottom: 16px; color: #374151;">Form Actions</h4>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <aui-button [button]="{
              label: 'Save',
              type: 'submit',
              color: 'primary',
              icon: 'mat-save',
              iconPosition: 'left'
            }"></aui-button>
            <aui-button [button]="{
              label: 'Cancel',
              type: 'button',
              color: 'secondary',
              outlined: true
            }"></aui-button>
            <aui-button [button]="{
              label: 'Reset',
              type: 'reset',
              color: 'danger',
              outlined: true,
              icon: 'mat-refresh'
            }"></aui-button>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div style="margin-bottom: 32px;">
          <h4 style="margin-bottom: 16px; color: #374151;">Navigation</h4>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <aui-button [button]="{
              label: 'Previous',
              color: 'secondary',
              outlined: true,
              icon: 'mat-arrow_back',
              iconPosition: 'left'
            }"></aui-button>
            <aui-button [button]="{
              label: 'Next',
              color: 'primary',
              icon: 'mat-arrow_forward',
              iconPosition: 'right'
            }"></aui-button>
            <aui-button [button]="{
              label: 'Home',
              href: '/',
              color: 'info',
              outlined: true,
              icon: 'mat-home'
            }"></aui-button>
          </div>
        </div>

        <!-- Action Buttons -->
        <div style="margin-bottom: 32px;">
          <h4 style="margin-bottom: 16px; color: #374151;">Actions</h4>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <aui-button [button]="{
              label: 'Download',
              color: 'success',
              icon: 'mat-download',
              iconPosition: 'left',
              tooltip: 'Download file'
            }"></aui-button>
            <aui-button [button]="{
              label: 'Share',
              color: 'info',
              icon: 'mat-share',
              iconPosition: 'left',
              tooltip: 'Share this item'
            }"></aui-button>
            <aui-button [button]="{
              label: 'Delete',
              color: 'danger',
              outlined: true,
              icon: 'mat-delete',
              iconPosition: 'left',
              tooltip: 'Delete permanently'
            }"></aui-button>
          </div>
        </div>

        <!-- States Demo -->
        <div>
          <h4 style="margin-bottom: 16px; color: #374151;">Button States</h4>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <aui-button [button]="{
              label: 'Normal',
              color: 'primary'
            }"></aui-button>
            <aui-button [button]="{
              label: 'Loading',
              color: 'primary',
              loading: true
            }"></aui-button>
            <aui-button [button]="{
              label: 'Disabled',
              color: 'primary',
              disabled: true
            }"></aui-button>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common real-world button usage patterns including forms, navigation, actions, and different states.',
      },
    },
  },
};