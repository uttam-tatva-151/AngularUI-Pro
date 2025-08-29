import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PredefinedBadgeModel } from '../../../../../models/preset-badge';
import { GenericBadgeModel } from '../../../../../models/badge';
import { Badge } from '../../GenericComponent/badge';

@Component({
  selector: 'aui-predefined-badge',
  imports: [CommonModule, Badge],
  template: `<aui-badge [badge]="computedBadge" (dismiss)="onDismiss($event)"></aui-badge>`,
  standalone: true
})
export class PredefinedBadge {
  @Input() preset!: PredefinedBadgeModel;
  @Output() dismiss = new EventEmitter<Event>();

  onDismiss(event: Event) {
    this.dismiss.emit(event);
  }

  get computedBadge(): GenericBadgeModel {
    const baseConfig = this.getBaseDesign();
    const variantConfig = this.getVariantDesign(this.preset.variant || 'primary');
    const sizeConfig = this.getSizeDesign(this.preset.size || 'medium');

    return {
      ...baseConfig,
      ...variantConfig,
      ...sizeConfig,
      // User-provided values override predefined ones
      label: this.preset.label,
      variant: this.preset.variant || 'primary',
      icon: this.preset.icon,
      dismissible: this.preset.dismissible || false,
    };
  }

  private getBaseDesign(): Partial<GenericBadgeModel> {
    return {
      // Modern Design Base
      shape: 'pill',
      rounded: true,
      shadow: true,
      elevation: 2,
      gradient: false,
      outlined: false,
      block: false,

      // Typography - Modern & Clean
      fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
      fontWeight: 600,
      fontSize: '0.875rem',

      // Spacing & Layout
      style: {
        letterSpacing: '0.025em',
        textTransform: 'none',
        fontVariantNumeric: 'tabular-nums',
        backdropFilter: 'blur(8px)',
      },

      // Accessibility
      role: 'status',
      ariaLabel: undefined, // Will use label

      // Animation
      animation: 'none',

      // Advanced styling
      borderWidth: '1px',
      maxWidth: '200px',
      minHeight: '28px',
    };
  }

  private getVariantDesign(variant: string): Partial<GenericBadgeModel> {
    const designs: Record<string, Partial<GenericBadgeModel>> = {
      primary: {
        backgroundColor: '#2563eb',
        textColor: '#ffffff',
        borderColor: '#1d4ed8',
        style: {
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
          boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.25)',
        }
      },

      secondary: {
        backgroundColor: '#64748b',
        textColor: '#ffffff',
        borderColor: '#475569',
        style: {
          background: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
          boxShadow: '0 4px 14px 0 rgba(100, 116, 139, 0.25)',
        }
      },

      success: {
        backgroundColor: '#10b981',
        textColor: '#ffffff',
        borderColor: '#059669',
        style: {
          background: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
          boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.25)',
        }
      },

      danger: {
        backgroundColor: '#ef4444',
        textColor: '#ffffff',
        borderColor: '#dc2626',
        style: {
          background: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
          boxShadow: '0 4px 14px 0 rgba(239, 68, 68, 0.25)',
        }
      },

      warning: {
        backgroundColor: '#f59e0b',
        textColor: '#ffffff',
        borderColor: '#d97706',
        style: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          boxShadow: '0 4px 14px 0 rgba(245, 158, 11, 0.25)',
        }
      },

      info: {
        backgroundColor: '#06b6d4',
        textColor: '#ffffff',
        borderColor: '#0891b2',
        style: {
          background: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
          boxShadow: '0 4px 14px 0 rgba(6, 182, 212, 0.25)',
        }
      },

      // Premium variants
      premium: {
        backgroundColor: '#7c3aed',
        textColor: '#ffffff',
        borderColor: '#6d28d9',
        style: {
          background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)',
          boxShadow: '0 4px 20px 0 rgba(124, 58, 237, 0.35)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        }
      },

      glass: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        textColor: '#1f2937',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        style: {
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
        }
      },

      neon: {
        backgroundColor: '#000000',
        textColor: '#00ff88',
        borderColor: '#00ff88',
        style: {
          background: '#000000',
          border: '1px solid #00ff88',
          boxShadow: '0 0 20px rgba(0, 255, 136, 0.5), inset 0 0 20px rgba(0, 255, 136, 0.1)',
          textShadow: '0 0 10px rgba(0, 255, 136, 0.8)',
        }
      }
    };

    return designs[variant] || designs['primary'];
  }

  private getSizeDesign(size: string): Partial<GenericBadgeModel> {
    const designs: Record<string, Partial<GenericBadgeModel>> = {
      small: {
        fontSize: '0.75rem',
        minHeight: '24px',
        style: {
          padding: '0.25rem 0.75rem',
        }
      },

      medium: {
        fontSize: '0.875rem',
        minHeight: '28px',
        style: {
          padding: '0.375rem 1rem',
        }
      },

      large: {
        fontSize: '1rem',
        minHeight: '32px',
        style: {
          padding: '0.5rem 1.25rem',
        }
      },

      xl: {
        fontSize: '1.125rem',
        minHeight: '36px',
        style: {
          padding: '0.625rem 1.5rem',
        }
      }
    };

    return designs[size] || designs ['medium'];
  }
}