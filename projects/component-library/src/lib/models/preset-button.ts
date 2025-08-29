import { GenericButtonModel } from './button';

export interface PredefinedButtonModel extends Pick<
  GenericButtonModel,
  'label' | 'icon' | 'iconPosition' | 'size' | 'type' | 'disabled'
> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' |
           'neon' | 'glass' | 'premium' | 'cyber' | 'gradient' | 'retro' |
           'liquid' | 'shadow-pulse' | '3d' | 'minimal' | string;
  animation?: 'ripple' | 'pulse' | 'bounce' | 'wave' | 'shine' | 'float' |
              'morph' | 'liquid-fill' | 'glitch' | 'expand' | string;
}