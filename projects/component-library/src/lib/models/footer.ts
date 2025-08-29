export interface GenericFooterAction {
  icon?: string;            // Icon class (e.g., "fa-solid fa-info")
  text?: string;            // Button/link text
  ariaLabel?: string;       // Accessibility label
  tooltip?: string;         // Tooltip text
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'danger' | 'ghost';
  onClick?: () => void;     // Action handler
}

export interface GenericFooterConfig {
  /** Main footer text (e.g., copyright, tagline) */
  text?: string;
  /** Optional logo/icon */
  icon?: string;
  /** Left actions (links/buttons) */
  leftActions?: GenericFooterAction[];
  /** Right actions (links/buttons) */
  rightActions?: GenericFooterAction[];
  /** Background color or CSS class */
  background?: string;
  /** Text color */
  color?: string;
  /** Border top */
  border?: boolean;
  /** Height (default: 48px) */
  height?: string | number;
  /** Accessibility label */
  ariaLabel?: string;
  /** Extra CSS classes */
  className?: string;
}
