// =============================================================================
// CORE STYLING INTERFACES
// =============================================================================

export interface CardDimensions {
  width?: string | number;
  height?: string | number;
  minWidth?: string | number;
  minHeight?: string | number;
  maxWidth?: string | number;
  maxHeight?: string | number;
}

export interface CardSpacing {
  padding?: string | number;
  margin?: string | number;
  gap?: string | number;
}

export interface CardBorder {
  width?: string | number;
  style?: 'solid' | 'dashed' | 'dotted' | 'double' | 'none';
  color?: string;
  radius?: string | number;
}

export interface CardShadow {
  x?: number;
  y?: number;
  blur?: number;
  spread?: number;
  color?: string;
  inset?: boolean;
}

export interface CardBackground {
  color?: string;
  image?: string;
  size?: 'cover' | 'contain' | 'auto';
  position?: string;
  repeat?: 'repeat' | 'no-repeat' | 'repeat-x' | 'repeat-y';
  gradient?: {
    type: 'linear' | 'radial';
    direction?: string;
    colors: string[];
  };
}

// =============================================================================
// CONTENT TYPES INTERFACES
// =============================================================================

export interface CardText {
  content: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  className?: string;
  truncate?: boolean;
  maxLines?: number;
}

export interface CardImage {
  src: string;
  alt: string;
  width?: string | number;
  height?: string | number;
  objectFit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';
  lazy?: boolean;
  fallback?: string;
}

export interface CardButton {
  text: string;
  type?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  variant?: 'filled' | 'outlined' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  onClick?: () => void;
}

export interface CardIcon {
  name: string;
  size?: string | number;
  color?: string;
  onClick?: () => void;
}

export interface CardBadge {
  text: string;
  type?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  variant?: 'filled' | 'outlined';
  size?: 'small' | 'medium' | 'large';
}

// =============================================================================
// LAYOUT AND CONTENT STRUCTURE
// =============================================================================

export type CardContentType = 'text' | 'image' | 'icon' | 'button' | 'badge' | 'divider' | 'slot';

export interface CardContentItem {
  id: string;
  type: CardContentType;
  order?: number;
  visible?: boolean;
  className?: string;
  // Type-specific configs (only one will be used based on type)
  textConfig?: CardText;
  imageConfig?: CardImage;
  iconConfig?: CardIcon;
  buttonConfig?: CardButton;
  badgeConfig?: CardBadge;
  slotName?: string; // For Angular content projection
}

export interface CardSection {
  id: string;
  name: string;
  layout?: 'horizontal' | 'vertical' | 'grid';
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around';
  align?: 'start' | 'center' | 'end' | 'stretch';
  wrap?: boolean;
  gridCols?: number;
  className?: string;
  spacing?: CardSpacing;
  background?: CardBackground;
  border?: CardBorder;
  content: CardContentItem[];
}

// =============================================================================
// INTERACTION AND ANIMATION
// =============================================================================

export interface CardAnimation {
  type?: 'fadeIn' | 'slideIn' | 'bounce' | 'zoom' | 'none';
  duration?: number;
  delay?: number;
}

export interface CardHover {
  enabled?: boolean;
  scale?: number;
  shadow?: CardShadow;
  transition?: number;
}

export interface CardInteraction {
  clickable?: boolean;
  selectable?: boolean;
  selected?: boolean;
  onClick?: (event: MouseEvent) => void;
  onSelect?: (selected: boolean) => void;
}

// =============================================================================
// THEME SYSTEM
// =============================================================================

export interface CardTheme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    success: string;
    danger: string;
    warning: string;
    info: string;
    background: string;
    text: string;
    border: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
}

// =============================================================================
// RESPONSIVE CONFIGURATION
// =============================================================================

export interface CardBreakpoint {
  breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  dimensions?: Partial<CardDimensions>;
  spacing?: Partial<CardSpacing>;
  sectionsVisible?: string[]; // Section IDs to show/hide
}

// =============================================================================
// MAIN CARD CONFIGURATION
// =============================================================================

export interface GenericCardConfig {
  // Identification
  id?: string;
  className?: string;

  // Core styling (resolved in component, no conflicts)
  dimensions?: CardDimensions;
  spacing?: CardSpacing;
  border?: CardBorder;
  shadow?: CardShadow;
  background?: CardBackground;

  // Content structure
  sections: CardSection[];

  // Behavior
  animation?: CardAnimation;
  hover?: CardHover;
  interaction?: CardInteraction;

  // Theme and responsiveness
  theme?: string; // Theme name only
  breakpoints?: CardBreakpoint[];

  // States
  loading?: boolean;
  disabled?: boolean;

  // Accessibility
  ariaLabel?: string;
  role?: string;
  tabIndex?: number;
}

// =============================================================================
// COMPONENT INPUT/OUTPUT INTERFACES
// =============================================================================

export interface CardEvents {
  cardClick?: (event: MouseEvent) => void;
  cardSelect?: (selected: boolean) => void;
  contentClick?: (contentId: string, event: MouseEvent) => void;
  configChange?: (config: GenericCardConfig) => void;
}

// =============================================================================
// PREDEFINED THEMES
// =============================================================================

export const DEFAULT_THEMES: { [key: string]: CardTheme } = {
  default: {
    name: 'default',
    colors: {
      primary: '#007bff',
      secondary: '#6c757d',
      success: '#28a745',
      danger: '#dc3545',
      warning: '#ffc107',
      info: '#17a2b8',
      background: '#ffffff',
      text: '#212529',
      border: '#dee2e6'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '3rem'
    },
    borderRadius: {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '1rem'
    },
    shadows: {
      sm: '0 1px 3px rgba(0,0,0,0.12)',
      md: '0 4px 6px rgba(0,0,0,0.1)',
      lg: '0 10px 15px rgba(0,0,0,0.1)'
    }
  },
  dark: {
    name: 'dark',
    colors: {
      primary: '#0d6efd',
      secondary: '#6c757d',
      success: '#198754',
      danger: '#dc3545',
      warning: '#ffc107',
      info: '#0dcaf0',
      background: '#212529',
      text: '#ffffff',
      border: '#495057'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '3rem'
    },
    borderRadius: {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '1rem'
    },
    shadows: {
      sm: '0 1px 3px rgba(0,0,0,0.3)',
      md: '0 4px 6px rgba(0,0,0,0.3)',
      lg: '0 10px 15px rgba(0,0,0,0.3)'
    }
  }
};