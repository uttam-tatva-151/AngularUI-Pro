export interface GenericBadgeModel {
  // Content & Label
  label?: string | number;
  ariaLabel?: string;
  tooltip?: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';

  // Predefined & Custom Colors/Themes
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'gradient' | 'neutral' | string;
  backgroundColor?: string;
  textColor?: string;
  gradient?: boolean;

  // Size & Shape
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'small' | 'medium' | 'large' | string;
  shape?: 'pill' | 'square' | 'round' | 'circle' | string;
  rounded?: boolean; // for custom rounding

  // Appearance
  outlined?: boolean;
  borderColor?: string;
  borderWidth?: string;
  shadow?: boolean;
  elevation?: number; // 0-5
  fontFamily?: string;
  fontWeight?: string | number;
  fontSize?: string;

  // Icon(s)
  icon?: string | { name: string; position?: 'left' | 'right' | 'start' | 'end'; ariaLabel?: string }; // Supports icon name or full object
  iconPosition?: 'left' | 'right' | 'start' | 'end';

  // Dismissible (Close/X Button)
  dismissible?: boolean;
  onDismiss?: (event: Event) => void;

  // Counter/Max
  max?: number; // e.g., 99 for "99+"
  showZero?: boolean; // show badge if label/number is 0

  // Link/Action support
  href?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
  onClick?: (event: Event) => void;

  // Layout
  block?: boolean; // full width if needed
  width?: string;
  height?: string;
  minWidth?: string;
  minHeight?: string;
  maxWidth?: string;
  maxHeight?: string;

  // Customization/Dev
  customClass?: string;
  style?: { [key: string]: string };
  dataAttributes?: { [key: string]: string | number | boolean };

  // Accessibility
  ariaControls?: string;
  ariaDescribedBy?: string;
  ariaPressed?: boolean;

  // Misc
  id?: string;
  name?: string;
  value?: string | number;
  role?: string;
  tabIndex?: number;
  // Animations
  animation?: 'bounce' | 'pulse' | 'fade' | 'none' | string;

  // Events
  onFocus?: (event: Event) => void;
  onBlur?: (event: Event) => void;
  onMouseEnter?: (event: Event) => void;
  onMouseLeave?: (event: Event) => void;
}