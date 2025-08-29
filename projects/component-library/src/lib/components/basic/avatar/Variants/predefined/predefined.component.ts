import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenericAvatarModel } from '../../../../../models/avatar';
import { PredefinedAvatarModel } from '../../../../../models/preset-avatar';
import { AvatarComponent } from '../../GenericComponent/avatar';

@Component({
  selector: 'aui-predefined-avatar',
  standalone: true,
  imports: [CommonModule, AvatarComponent],
  template: `<aui-avatar [avatar]="computedAvatar" (clicked)="clicked.emit($event)"></aui-avatar>`,
  styleUrls: ['./predefined.component.css']
})
export class PredefinedAvatarComponent {

  @Input() preset!: PredefinedAvatarModel;

  @Input() variant: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info'
    | 'premium' | 'glass' | 'neon' | 'outline' | 'soft' | 'inverted' = 'primary';

  @Input() showStatus = false;

  @Input() statusColor?: string;

  @Input() badgeContent?: string | number;
  @Input() badgeColor?: string;
  @Input() badgePosition: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' = 'top-right';

  @Output() clicked = new EventEmitter<Event>();

  get computedAvatar(): GenericAvatarModel {
    const baseConfig = this.getBaseDesign();
    const variantConfig = this.getVariantDesign(this.variant);
    const sizeConfig = this.getSizeDesign(this.preset?.size ?? 'medium');

    // Merge style objects (non-destructive)
    const mergedStyle = {
      ...baseConfig.style,
      ...variantConfig.style,
      ...sizeConfig.style
    };

    const avatar: GenericAvatarModel = {
      ...baseConfig,
      ...variantConfig,
      ...sizeConfig,

      // From preset (limited surface)
      imageUrl: this.preset?.imageUrl,
      initials: this.preset?.initials,
      size: this.preset?.size,
      shape: this.normalizeShape(this.preset?.shape),
      status: this.preset?.status,
      showStatus: this.showStatus && !!this.preset?.status,
      statusColor: this.statusColor,

      // Badge (optional extras)
      badgeContent: this.badgeContent,
      badgeColor: this.badgeColor,
      badgePosition: this.badgePosition,

      // Derived accessibility
      ariaLabel: this.buildAriaLabel(),

      style: mergedStyle
    };

    return avatar;
  }

  private buildAriaLabel(): string | undefined {
    if (this.preset?.imageUrl) return undefined; // image alt handled by underlying alt strategy
    if (this.preset?.initials) return `Avatar for ${this.preset.initials}`;
    if (this.preset?.status) return `Avatar status ${this.preset.status}`;
    return 'avatar';
  }

  private normalizeShape(shape?: string) {
    if (!shape) return 'circle';
    const s = shape.toLowerCase();
    if (['circle','square','rounded','hex'].includes(s)) return s;
    return 'circle';
  }

  private getBaseDesign(): Partial<GenericAvatarModel> {
    return {
      shape: 'circle',
      rounded: true,
      shadow: true,
      elevation: 2,
      gradient: false,
      outlined: false,
      textColor: '#ffffff',
      backgroundColor: '#2563eb',
      borderWidth: '0',
      style: {
        fontFamily: '"Inter","Segoe UI","Roboto",sans-serif',
        fontWeight: '600',
        letterSpacing: '0.02em',
        textTransform: 'none',
        transition: 'box-shadow .25s ease, transform .25s ease, background .3s ease'
      }
    };
  }

  private getVariantDesign(variant: string): Partial<GenericAvatarModel> {
    const variants: Record<string, Partial<GenericAvatarModel>> = {
      primary: {
        backgroundColor: '#2563eb',
        textColor: '#ffffff',
        borderColor: '#1d4ed8',
        style: {
          background: 'linear-gradient(135deg,#3b82f6 0%,#2563eb 100%)',
          boxShadow: '0 4px 14px 0 rgba(37,99,235,0.25)'
        }
      },
      secondary: {
        backgroundColor: '#64748b',
        textColor: '#ffffff',
        borderColor: '#475569',
        style: {
          background: 'linear-gradient(135deg,#64748b 0%,#475569 100%)',
          boxShadow: '0 4px 14px 0 rgba(100,116,139,0.25)'
        }
      },
      success: {
        backgroundColor: '#10b981',
        textColor: '#ffffff',
        borderColor: '#059669',
        style: {
          background: 'linear-gradient(135deg,#34d399 0%,#10b981 100%)',
          boxShadow: '0 4px 14px 0 rgba(16,185,129,0.25)'
        }
      },
      danger: {
        backgroundColor: '#ef4444',
        textColor: '#ffffff',
        borderColor: '#dc2626',
        style: {
          background: 'linear-gradient(135deg,#f87171 0%,#ef4444 100%)',
          boxShadow: '0 4px 14px 0 rgba(239,68,68,0.25)'
        }
      },
      warning: {
        backgroundColor: '#f59e0b',
        textColor: '#ffffff',
        borderColor: '#d97706',
        style: {
          background: 'linear-gradient(135deg,#fbbf24 0%,#f59e0b 100%)',
          boxShadow: '0 4px 14px 0 rgba(245,158,11,0.25)'
        }
      },
      info: {
        backgroundColor: '#06b6d4',
        textColor: '#ffffff',
        borderColor: '#0891b2',
        style: {
          background: 'linear-gradient(135deg,#22d3ee 0%,#06b6d4 100%)',
          boxShadow: '0 4px 14px 0 rgba(6,182,212,0.25)'
        }
      },
      premium: {
        backgroundColor: '#7c3aed',
        textColor: '#ffffff',
        borderColor: '#6d28d9',
        gradient: true,
        style: {
          background: 'linear-gradient(135deg,#8b5cf6 0%,#7c3aed 50%,#6d28d9 100%)',
          boxShadow: '0 4px 20px 0 rgba(124,58,237,0.35)',
          border: '1px solid rgba(255,255,255,0.25)'
        }
      },
      glass: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        textColor: '#1f2937',
        borderColor: 'rgba(255,255,255,0.35)',
        outlined: true,
        style: {
          backdropFilter: 'blur(10px)',
          background: 'rgba(255,255,255,0.25)',
          boxShadow: '0 8px 32px 0 rgba(31,38,135,0.15)',
          border: '1px solid rgba(255,255,255,0.35)'
        }
      },
      neon: {
        backgroundColor: '#000000',
        textColor: '#00ff88',
        borderColor: '#00ff88',
        outlined: true,
        style: {
          background: '#000',
          boxShadow: '0 0 10px rgba(0,255,136,0.6), 0 0 25px rgba(0,255,136,0.35)',
          textShadow: '0 0 6px rgba(0,255,136,0.9)'
        }
      },
      outline: {
        backgroundColor: '#ffffff',
        textColor: '#374151',
        borderColor: '#d1d5db',
        outlined: true,
        style: {
          background: '#fff',
          boxShadow: '0 1px 2px rgba(0,0,0,0.06)'
        }
      },
      soft: {
        backgroundColor: '#eff6ff',
        textColor: '#1d4ed8',
        borderColor: '#bfdbfe',
        style: {
          background: 'linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)'
        }
      },
      inverted: {
        backgroundColor: '#111827',
        textColor: '#f9fafb',
        borderColor: '#374151',
        style: {
          background: 'linear-gradient(135deg,#1f2937 0%,#111827 100%)'
        }
      }
    };

    return variants[variant] || variants['primary'];
  }

  private getSizeDesign(size: PredefinedAvatarModel['size']): Partial<GenericAvatarModel> {
    if (typeof size === 'number') {
      return {
        size,
        style: {
          // Typography scaling heuristic
          fontSize: `${Math.round(size * 0.42)}px`
        }
      };
    }
    if (typeof size === 'string') {
      const normalized = size.toLowerCase();
      // Accept synonyms from the generic model
      if (['small'].includes(normalized)) return { size: 'sm' };
      if (['medium'].includes(normalized)) return { size: 'md' };
      if (['large'].includes(normalized)) return { size: 'lg' };
      if (['xs','sm','md','lg','xl','xxl'].includes(normalized)) return { size: normalized as any };
      // Otherwise treat as custom dimension (e.g., '48px', '3rem')
      return {
        size: normalized,
        style: {
          width: normalized,
          height: normalized,
          fontSize: `calc(${normalized} * 0.42)`
        }
      };
    }
    return { size: 'md' };
  }
}