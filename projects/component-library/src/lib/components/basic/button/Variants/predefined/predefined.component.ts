import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenericButtonModel } from '../../../../../models/button';
import { Button } from '../../GenericComponent/button';
import { PredefinedButtonModel } from '../../../../../models/preset-button';

@Component({
  selector: 'aui-predefined-button',
  imports: [CommonModule, Button],
  template: `<aui-button [button]="computedButton" (click)="onClick($event)"></aui-button>`,
  standalone: true
})
export class PredefinedButton {
  @Input() preset!: PredefinedButtonModel;
  @Output() click = new EventEmitter<Event>();

  onClick(event: Event) {
    this.click.emit(event);
  }

  get computedButton(): GenericButtonModel {
    const baseConfig = this.getBaseDesign();
    const colorConfig = this.getColorDesign(this.preset.variant || 'primary');
    const sizeConfig = this.getSizeDesign(this.preset.size || 'medium');

    return {
      ...baseConfig,
      ...colorConfig,
      ...sizeConfig,
      // User-provided values override predefined ones
      label: this.preset.label,
      icon: this.preset.icon,
      iconPosition: this.preset.icon ? (this.preset.iconPosition || 'left') : undefined,
      type: this.preset.type || 'button',
      disabled: this.preset.disabled ?? false,
    };
  }

  private getBaseDesign(): Partial<GenericButtonModel> {
    return {
      rounded: true,
      shadow: true,
      elevation: 2,
      ripple: true,
      outlined: false,
      gradient: false,
      block: false,
      fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
      fontWeight: 600,
      fontSize: '1rem',
      style: {
        letterSpacing: '0.03em',
        textTransform: 'none',
        fontVariantNumeric: 'tabular-nums',
      },
      animation: 'none',
      borderWidth: '1px',
      minWidth: '80px',
      minHeight: '38px',
    };
  }

  private getColorDesign(color: string): Partial<GenericButtonModel> {
    const designs: Record<string, Partial<GenericButtonModel>> = {
      primary: {
        backgroundColor: '#2563eb',
        textColor: '#fff',
        borderColor: '#1d4ed8',
        style: {
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
          boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.18)',
        }
      },
      secondary: {
        backgroundColor: '#64748b',
        textColor: '#fff',
        borderColor: '#475569',
        style: {
          background: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
          boxShadow: '0 4px 14px 0 rgba(100, 116, 139, 0.18)',
        }
      },
      success: {
        backgroundColor: '#10b981',
        textColor: '#fff',
        borderColor: '#059669',
        style: {
          background: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
          boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.18)',
        }
      },
      danger: {
        backgroundColor: '#ef4444',
        textColor: '#fff',
        borderColor: '#dc2626',
        style: {
          background: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
          boxShadow: '0 4px 14px 0 rgba(239, 68, 68, 0.18)',
        }
      },
      warning: {
        backgroundColor: '#f59e0b',
        textColor: '#fff',
        borderColor: '#d97706',
        style: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          boxShadow: '0 4px 14px 0 rgba(245, 158, 11, 0.18)',
        }
      },
      info: {
        backgroundColor: '#06b6d4',
        textColor: '#fff',
        borderColor: '#0891b2',
        style: {
          background: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
          boxShadow: '0 4px 14px 0 rgba(6, 182, 212, 0.18)',
        }
      },
      gradient: {
        backgroundColor: 'transparent',
        textColor: '#fff',
        borderColor: 'transparent',
        gradient: true,
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 4px 14px 0 rgba(102, 126, 234, 0.18)',
        }
      }
    };

    return designs[color] || designs['primary'];
  }

  private getSizeDesign(size: string): Partial<GenericButtonModel> {
    const sizes: Record<string, Partial<GenericButtonModel>> = {
      small: {
        fontSize: '0.875rem',
        minHeight: '32px',
        style: {
          padding: '0.5rem 1rem',
        }
      },
      medium: {
        fontSize: '1rem',
        minHeight: '38px',
        style: {
          padding: '0.75rem 1.5rem',
        }
      },
      large: {
        fontSize: '1.125rem',
        minHeight: '46px',
        style: {
          padding: '1rem 2rem',
        }
      }
    };
    return sizes[size] || sizes['medium'];
  }
}