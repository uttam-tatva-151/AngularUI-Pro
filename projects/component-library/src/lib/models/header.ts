/** Generic Header Config */
export interface GenericHeaderAction {
  icon?: string; // Icon class, e.g. "fa-solid fa-gear"
  text?: string;
  ariaLabel?: string;
  tooltip?: string;
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'danger' | 'ghost';
  onClick?: () => void;
}

export interface GenericHeaderConfig {
  /** Main title text */
  title: string;
  /** Subtitle or supporting text */
  subtitle?: string;
  /** Optional icon class (e.g. for logo or status) */
  icon?: string;
  /** Avatar/image (URL) */
  avatarUrl?: string;
  /** Custom status: e.g. "online", "offline", "beta", etc. */
  status?: { text: string; type?: 'success' | 'warning' | 'danger' | 'info' | 'default'; };
  /** Left actions (e.g. back, menu) */
  leftActions?: GenericHeaderAction[];
  /** Right actions (e.g. settings, profile, more) */
  rightActions?: GenericHeaderAction[];
  /** Custom background color or class */
  background?: string;
  /** Custom text color */
  color?: string;
  /** Border bottom */
  border?: boolean;
  /** Height (default: 56px) */
  height?: string | number;
  /** Show divider/border below header */
  divider?: boolean;
  /** Accessibility label */
  ariaLabel?: string;
  /** Extra classes */
  className?: string;
}