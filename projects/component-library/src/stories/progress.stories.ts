import { Meta, StoryObj } from '@storybook/angular';
import { ProgressBar } from '../lib/components/basic/progress/GenericComponent/progress-bar';
import { GenericProgressBarModel } from '../lib/models/progress';

type Story = StoryObj<ProgressBar>;

const meta: Meta<ProgressBar> = {
  title: 'Components/ProgressBar/Generic - Customize Mode',
  component: ProgressBar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Generic Progress Bar Component in Customize Mode

Custom progress bar designs created using the generic progress bar component.

**Created by:** Uttam
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    progressBar: {
      control: { type: 'object' },
      description: 'Progress bar configuration object',
      table: { category: 'Props' }
    },
    complete: { action: 'completed' },
    change: { action: 'changed' },
  }
};

export default meta;

// 1. Modern Linear Progress
export const ModernLinear: Story = {
  args: {
    progressBar: {
      value: 75,
      label: 'Upload Progress',
      showLabel: true,
      showValue: true,
      backgroundColor: '#f1f5f9',
      progressColor: '#3b82f6',
      textColor: '#1e293b',
      shape: 'pill',
      size: 'xl',
      shadow: true,
      elevation: 2,
      textPosition: 'outside',
      style: {
        background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        fontFamily: 'Inter, sans-serif',
        fontWeight: '500',
      }
    } as GenericProgressBarModel,
  },
};

// 2. Glass Effect Progress
export const GlassEffect: Story = {
  args: {
    progressBar: {
      value: 60,
      label: 'Loading...',
      showLabel: true,
      showValue: true,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      progressColor: 'rgba(59, 130, 246, 0.8)',
      textColor: '#1f2937',
      shape: 'rounded',
      size: 'xl',
      shadow: true,
      elevation: 6,
      textPosition: 'outside',
      style: {
        backdropFilter: 'blur(10px)',
        background: 'rgba(255, 255, 255, 0.25)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        fontFamily: 'SF Pro Display, sans-serif',
      }
    } as GenericProgressBarModel,
  },
};

// 3. Neon Glow Progress
export const NeonGlow: Story = {
  args: {
    progressBar: {
      value: 85,
      label: 'SYSTEM LOADING',
      showLabel: true,
      showValue: true,
      backgroundColor: '#000000',
      progressColor: '#00ff88',
      textColor: '#00ff88',
      shape: 'square',
      size: 'xl',
      glow: true,
      textPosition: 'top',
      style: {
        background: '#000000',
        border: '2px solid #00ff88',
        boxShadow: '0 0 20px #00ff88, inset 0 0 10px rgba(0, 255, 136, 0.2)',
        fontFamily: 'Courier New, monospace',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
      }
    } as GenericProgressBarModel,
  },
};

// 4. Striped Animated Progress
export const StripedAnimated: Story = {
  args: {
    progressBar: {
      value: 45,
      label: 'Processing Data',
      showLabel: true,
      showValue: true,
      backgroundColor: '#f3f4f6',
      progressColor: '#10b981',
      textColor: '#065f46',
      shape: 'rounded',
      size: 'xl',
      striped: true,
      animated: true,
      shadow: true,
      textPosition: 'inside',
      style: {
        background: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
        fontFamily: 'Inter, sans-serif',
        fontWeight: '600',
      }
    } as GenericProgressBarModel,
  },
};

// 5. Circular Progress
export const CircularProgress: Story = {
  args: {
    progressBar: {
      type: 'circular',
      value: 70,
      showValue: true,
      progressColor: '#8b5cf6',
      textColor: '#581c87',
      size: 'xl',
      strokeWidth: 3,
      style: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: '600',
        fontSize: '1rem',
      }
    } as GenericProgressBarModel,
  },
};

// Continue with the rest of the stories, making sure all fontWeight values are strings...

// Interactive Playground
export const Playground: Story = {
  args: {
    progressBar: {
      value: 50,
      label: "Custom Progress",
      showLabel: true,
      showValue: true,
      backgroundColor: "#f1f5f9",
      progressColor: "#3b82f6",
      textColor: "#1e293b",
      shape: "rounded",
      size: "xl",
      shadow: true,
      textPosition: "inside",
      style: {
        fontFamily: 'Inter, sans-serif',
        fontWeight: '100',
      }
    } as GenericProgressBarModel,
  },
  parameters: {
    docs: {
      description: {
        story: 'Playground for creating your own custom progress bar designs. Modify the progressBar object in the Controls panel.',
      },
    },
  },
};