// Main super-class model for a generic avatar
export interface GenericAvatarModel {
  // Basic content
  imageUrl?: string;            // URL to the avatar image
  alt?: string;                 // Alt text for image/initials
  initials?: string;            // Fallback initials (e.g., "AB")
  label?: string;               // Accessible label, tooltip, or assistive text

  // Size & shape
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'small' | 'medium' | 'large' | number | string;
  shape?: 'circle' | 'square' | 'rounded' | 'hex' | string; // hex for fun, or custom
  rounded?: boolean;            // for custom rounding (overrides shape if needed)
  width?: string;               // explicit width (e.g., "48px")
  height?: string;              // explicit height
  minWidth?: string;
  minHeight?: string;
  maxWidth?: string;
  maxHeight?: string;

  // Colors & borders
  backgroundColor?: string;     // bg for initials or fallback
  textColor?: string;           // initials color
  borderColor?: string;
  borderWidth?: string;
  outlined?: boolean;
  shadow?: boolean;
  elevation?: number;           // shadow/elevation level (0-5)
  gradient?: boolean;           // apply gradient bg

  // Icon/Fallback
  fallbackIcon?: string;        // icon font name or SVG string for fallback when image/initials missing
  iconPosition?: 'center' | 'top' | 'bottom';

  // Status/ring/badge
  status?: 'online' | 'offline' | 'busy' | 'away' | 'custom';
  statusColor?: string;         // custom status dot color
  showStatus?: boolean;
  badgeContent?: string | number; // e.g., notification count or symbol
  badgeColor?: string;
  badgePosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

  // Grouping
  group?: boolean;              // is part of a group?
  groupOverlap?: boolean;       // show overlap effect?
  zIndex?: number;

  // Link/Action
  href?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
  onClick?: (event: Event) => void;

  // Customization/Dev
  customClass?: string;
  style?: { [key: string]: string };
  dataAttributes?: { [key: string]: string | number | boolean };

  // Accessibility
  ariaLabel?: string;
  ariaDescribedBy?: string;
  ariaControls?: string;
  ariaPressed?: boolean;
  tabIndex?: number;
  role?: string;
  id?: string;

  // Events
  onFocus?: (event: Event) => void;
  onBlur?: (event: Event) => void;
  onMouseEnter?: (event: Event) => void;
  onMouseLeave?: (event: Event) => void;
}