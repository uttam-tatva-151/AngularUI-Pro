/** Accordion Item Configuration */
export interface GenericAccordionItem {
  /** Unique id for tracking */
  id?: string | number;
  /** Title/header for the item */
  title: string;
  /** Optional subtitle or secondary label */
  subtitle?: string;
  /** Optional icon (font or image) */
  icon?: string;
  /** Content can be plain text, HTML, or Angular TemplateRef for advanced usage */
  content: string;
  /** Disabled state */
  disabled?: boolean;
  /** Expanded by default */
  expanded?: boolean;
  /** Custom classes for the item */
  className?: string;
  /** Nested child panels */
  children?: GenericAccordionItem[];
}

/** Accordion Configuration */
export interface GenericAccordionConfig {
  /** List of items/panels */
  items: GenericAccordionItem[];
  /** Allow multiple panels open at once */
  multi?: boolean;
  /** Animation toggle */
  animate?: boolean;
  /** Accordion-level class name */
  className?: string;
  /** Custom style overrides */
  style?: { [key: string]: any };
  /** Allow nested accordions */
  nested?: boolean;
  /** Accessibility label */
  ariaLabel?: string;
}