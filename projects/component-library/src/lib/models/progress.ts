export interface GenericProgressBarModel {
  // Value & Progress
  value?: number; // Current progress value (0-100)
  max?: number; // Maximum value (default 100)
  min?: number; // Minimum value (default 0)
  indeterminate?: boolean; // For indeterminate/loading state

  // Label & Text
  label?: string;
  showValue?: boolean; // Show percentage/value text
  showLabel?: boolean; // Show label text
  valueFormat?: 'percentage' | 'fraction' | 'custom'; // How to display value
  customValueText?: string; // Custom text override
  ariaLabel?: string;

  // Appearance & Styling
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'gradient' | 'neutral' | string;
  backgroundColor?: string; // Background color of progress bar
  progressColor?: string; // Color of progress fill
  textColor?: string; // Color of text/label
  gradient?: boolean;

  // Size & Shape
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'thin' | 'thick' | string;
  height?: string; // Custom height
  width?: string; // Custom width
  shape?: 'rounded' | 'square' | 'pill' | 'circle' | string;
  thickness?: string; // For circular progress bars

  // Layout & Position
  orientation?: 'horizontal' | 'vertical';
  textPosition?: 'top' | 'bottom' | 'left' | 'right' | 'center' | 'inside' | 'outside';
  block?: boolean; // Full width

  // Visual Effects
  striped?: boolean; // Striped pattern
  animated?: boolean; // Animated stripes
  glow?: boolean; // Glow effect
  shadow?: boolean;
  elevation?: number;

  // States
  disabled?: boolean;
  loading?: boolean;
  error?: boolean;
  success?: boolean;

  // Circular Progress (if type is circular)
  type?: 'linear' | 'circular';
  strokeWidth?: number; // For circular
  radius?: number; // For circular

  // Multiple Progress Bars (Stacked)
  segments?: ProgressSegment[];

  // Customization
  customClass?: string;
  style?: { [key: string]: string | number }; // Allow both string and number values
  dataAttributes?: { [key: string]: string | number | boolean };

  // Accessibility
  role?: string;
  ariaValueNow?: number;
  ariaValueMin?: number;
  ariaValueMax?: number;
  ariaValueText?: string;

  // Misc
  id?: string;
  name?: string;
  tabIndex?: number;

  // Animation
  animation?: 'bounce' | 'pulse' | 'slide' | 'none' | string;
  animationDuration?: string;

  // Events
  onComplete?: (event: Event) => void; // When progress reaches 100%
  onChange?: (value: number, event: Event) => void;
  onClick?: (event: Event) => void;
  onFocus?: (event: Event) => void;
  onBlur?: (event: Event) => void;
  onMouseEnter?: (event: Event) => void;
  onMouseLeave?: (event: Event) => void;

  // Tooltip
  tooltip?: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
}

export interface ProgressSegment {
  value: number;
  color?: string;
  label?: string;
  variant?: string;
}