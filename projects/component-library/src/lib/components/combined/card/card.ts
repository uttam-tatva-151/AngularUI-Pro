import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  HostBinding,
  HostListener
} from '@angular/core';
import { CardContentItem, CardSection, CardTheme, DEFAULT_THEMES, GenericCardConfig } from '../../../models/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'aui-card',
  templateUrl: './card.html',
  styleUrls: ['./card.scss'],
  imports: [CommonModule],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericCardComponent implements OnInit, OnChanges {

  // =============================================================================
  // INPUTS AND OUTPUTS
  // =============================================================================

  @Input() config!: GenericCardConfig;
  @Input() data?: { [key: string]: any }; // Dynamic data for content
  @Input() customThemes?: { [key: string]: CardTheme };

  @Output() cardClick = new EventEmitter<MouseEvent>();
  @Output() cardSelect = new EventEmitter<boolean>();
  @Output() contentClick = new EventEmitter<{contentId: string, event: MouseEvent}>();
  @Output() configChange = new EventEmitter<GenericCardConfig>();

  // =============================================================================
  // COMPONENT STATE
  // =============================================================================

  currentTheme!: CardTheme;
  visibleSections: CardSection[] = [];
  currentBreakpoint: string = 'md';
  isSelected: boolean = false;
  isLoading: boolean = false;

  // =============================================================================
  // HOST BINDINGS
  // =============================================================================

  @HostBinding('class') get cardClasses(): string {
    const classes = ['generic-card'];

    if (this.config.className) {
      classes.push(this.config.className);
    }

    if (this.currentTheme) {
      classes.push(`theme-${this.currentTheme.name}`);
    }

    if (this.isSelected) {
      classes.push('selected');
    }

    if (this.config.loading || this.isLoading) {
      classes.push('loading');
    }

    if (this.config.disabled) {
      classes.push('disabled');
    }

    if (this.config.interaction?.clickable) {
      classes.push('clickable');
    }

    if (this.config.hover?.enabled) {
      classes.push('hoverable');
    }

    return classes.join(' ');
  }

  @HostBinding('style') get cardStyles(): { [key: string]: string } {
    const styles: { [key: string]: string } = {};

    // Apply dimensions
    if (this.config.dimensions) {
      const dims = this.config.dimensions;
      if (dims.width) styles['width'] = this.normalizeSize(dims.width);
      if (dims.height) styles['height'] = this.normalizeSize(dims.height);
      if (dims.minWidth) styles['min-width'] = this.normalizeSize(dims.minWidth);
      if (dims.minHeight) styles['min-height'] = this.normalizeSize(dims.minHeight);
      if (dims.maxWidth) styles['max-width'] = this.normalizeSize(dims.maxWidth);
      if (dims.maxHeight) styles['max-height'] = this.normalizeSize(dims.maxHeight);
    }

    // Apply spacing
    if (this.config.spacing) {
      if (this.config.spacing.margin) styles['margin'] = this.normalizeSize(this.config.spacing.margin);
      if (this.config.spacing.padding) styles['padding'] = this.normalizeSize(this.config.spacing.padding);
    }

    // Apply border
    if (this.config.border) {
      const border = this.config.border;
      if (border.width && border.style && border.color) {
        styles['border'] = `${this.normalizeSize(border.width)} ${border.style} ${border.color}`;
      }
      if (border.radius) styles['border-radius'] = this.normalizeSize(border.radius);
    }

    // Apply shadow
    if (this.config.shadow) {
      const shadow = this.config.shadow;
      const shadowParts = [
        shadow.inset ? 'inset' : '',
        `${shadow.x || 0}px`,
        `${shadow.y || 0}px`,
        `${shadow.blur || 0}px`,
        `${shadow.spread || 0}px`,
        shadow.color || 'rgba(0,0,0,0.1)'
      ].filter(Boolean);
      styles['box-shadow'] = shadowParts.join(' ');
    }

    // Apply background
    if (this.config.background) {
      this.applyBackgroundStyles(styles, this.config.background);
    }

    // Apply animation
    if (this.config.animation) {
      const anim = this.config.animation;
      if (anim.duration) styles['animation-duration'] = `${anim.duration}ms`;
      if (anim.delay) styles['animation-delay'] = `${anim.delay}ms`;
    }

    return styles;
  }

  @HostBinding('attr.role') get role(): string {
    return this.config.role || 'article';
  }

  @HostBinding('attr.aria-label') get ariaLabel(): string | null {
    return this.config.ariaLabel || null;
  }

  @HostBinding('attr.tabindex') get tabIndex(): number {
    return this.config.tabIndex || (this.config.interaction?.clickable ? 0 : -1);
  }

  // =============================================================================
  // HOST LISTENERS
  // =============================================================================

  @HostListener('click', ['$event'])
  onCardClick(event: MouseEvent): void {
    if (this.config.disabled) return;

    if (this.config.interaction?.clickable) {
      this.cardClick.emit(event);
      this.config.interaction.onClick?.(event);
    }

    if (this.config.interaction?.selectable) {
      this.isSelected = !this.isSelected;
      this.cardSelect.emit(this.isSelected);
      this.config.interaction.onSelect?.(this.isSelected);
    }
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateBreakpoint();
    this.updateVisibleSections();
  }

  // =============================================================================
  // LIFECYCLE HOOKS
  // =============================================================================

  ngOnInit(): void {
    this.initializeCard();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config']) {
      this.initializeCard();
    }
  }

  // =============================================================================
  // INITIALIZATION METHODS
  // =============================================================================

  private initializeCard(): void {
    this.validateConfig();
    this.initializeTheme();
    this.updateBreakpoint();
    this.updateVisibleSections();
    this.initializeState();
  }

  private validateConfig(): void {
    if (!this.config) {
      throw new Error('GenericCard: config is required');
    }

    if (!this.config.sections || this.config.sections.length === 0) {
      throw new Error('GenericCard: at least one section is required');
    }

    // Validate sections
    this.config.sections.forEach((section, index) => {
      if (!section.id) {
        section.id = `section-${index}`;
      }

      // Validate content items
      section.content.forEach((item, itemIndex) => {
        if (!item.id) {
          item.id = `${section.id}-content-${itemIndex}`;
        }
      });
    });
  }

  private initializeTheme(): void {
    const themes = { ...DEFAULT_THEMES, ...this.customThemes };
    const themeName = this.config.theme || 'default';

    this.currentTheme = themes[themeName];
    if (!this.currentTheme) {
      console.warn(`GenericCard: Theme '${themeName}' not found, using default theme`);
      this.currentTheme = themes['default'];
    }
  }

  private initializeState(): void {
    this.isSelected = this.config.interaction?.selected || false;
    this.isLoading = this.config.loading || false;
  }

  // =============================================================================
  // RESPONSIVE METHODS
  // =============================================================================

  private updateBreakpoint(): void {
    const width = window.innerWidth;
    let breakpoint = 'xs';

    if (width >= 1200) breakpoint = 'xl';
    else if (width >= 992) breakpoint = 'lg';
    else if (width >= 768) breakpoint = 'md';
    else if (width >= 576) breakpoint = 'sm';

    if (this.currentBreakpoint !== breakpoint) {
      this.currentBreakpoint = breakpoint;
      this.applyBreakpointConfig();
    }
  }

  private applyBreakpointConfig(): void {
    if (!this.config.breakpoints) return;

    const breakpointConfig = this.config.breakpoints.find(
      bp => bp.breakpoint === this.currentBreakpoint
    );

    if (breakpointConfig) {
      // Apply breakpoint-specific dimensions and spacing
      if (breakpointConfig.dimensions) {
        this.config.dimensions = { ...this.config.dimensions, ...breakpointConfig.dimensions };
      }
      if (breakpointConfig.spacing) {
        this.config.spacing = { ...this.config.spacing, ...breakpointConfig.spacing };
      }
    }
  }

  private updateVisibleSections(): void {
    this.visibleSections = this.config.sections.filter(section => {
      // Check breakpoint visibility
      if (this.config.breakpoints) {
        const breakpointConfig = this.config.breakpoints.find(
          bp => bp.breakpoint === this.currentBreakpoint
        );

        if (breakpointConfig?.sectionsVisible) {
          return breakpointConfig.sectionsVisible.includes(section.id);
        }
      }

      return true;
    });
  }

  // =============================================================================
  // CONTENT METHODS
  // =============================================================================

  onContentClick(contentId: string, event: MouseEvent): void {
    if (this.config.disabled) return;

    this.contentClick.emit({ contentId, event });

    // Find and execute content-specific click handler
    for (const section of this.config.sections) {
      const content = section.content.find(c => c.id === contentId);
      if (content) {
        if (content.type === 'button' && content.buttonConfig?.onClick) {
          content.buttonConfig.onClick();
        } else if (content.type === 'icon' && content.iconConfig?.onClick) {
          content.iconConfig.onClick();
        }
        break;
      }
    }
  }

  getContentValue(content: CardContentItem): any {
    if (!this.data) return null;

    // Support dynamic data binding using dot notation
    const getNestedValue = (obj: any, path: string): any => {
      return path.split('.').reduce((current, key) => current?.[key], obj);
    };

    switch (content.type) {
      case 'text':
        return getNestedValue(this.data, content.textConfig?.content || '');
      case 'image':
        return {
          src: getNestedValue(this.data, content.imageConfig?.src || ''),
          alt: getNestedValue(this.data, content.imageConfig?.alt || '')
        };
      default:
        return null;
    }
  }

  // =============================================================================
  // STYLING HELPER METHODS
  // =============================================================================

  private normalizeSize(size: string | number): string {
    return typeof size === 'number' ? `${size}px` : size;
  }

  private applyBackgroundStyles(styles: { [key: string]: string }, bg: any): void {
    if (bg.color) {
      styles['background-color'] = bg.color;
    }

    if (bg.image) {
      styles['background-image'] = `url(${bg.image})`;
      if (bg.size) styles['background-size'] = bg.size;
      if (bg.position) styles['background-position'] = bg.position;
      if (bg.repeat) styles['background-repeat'] = bg.repeat;
    }

    if (bg.gradient) {
      const gradient = bg.gradient;
      if (gradient.type === 'linear') {
        const direction = gradient.direction || 'to bottom';
        const colors = gradient.colors.join(', ');
        styles['background-image'] = `linear-gradient(${direction}, ${colors})`;
      } else if (gradient.type === 'radial') {
        const colors = gradient.colors.join(', ');
        styles['background-image'] = `radial-gradient(${colors})`;
      }
    }
  }

  getSectionStyles(section: CardSection): { [key: string]: string } {
    const styles: { [key: string]: string } = {};

    // Layout styles
    if (section.layout === 'horizontal') {
      styles['display'] = 'flex';
      styles['flex-direction'] = 'row';
    } else if (section.layout === 'vertical') {
      styles['display'] = 'flex';
      styles['flex-direction'] = 'column';
    } else if (section.layout === 'grid' && section.gridCols) {
      styles['display'] = 'grid';
      styles['grid-template-columns'] = `repeat(${section.gridCols}, 1fr)`;
    }

    // Alignment styles
    if (section.justify) {
      const justifyMap: { [key: string]: string } = {
        'start': 'flex-start',
        'center': 'center',
        'end': 'flex-end',
        'space-between': 'space-between',
        'space-around': 'space-around'
      };
      styles['justify-content'] = justifyMap[section.justify] || section.justify;
    }

    if (section.align) {
      const alignMap: { [key: string]: string } = {
        'start': 'flex-start',
        'center': 'center',
        'end': 'flex-end',
        'stretch': 'stretch'
      };
      styles['align-items'] = alignMap[section.align] || section.align;
    }

    // Spacing
    if (section.spacing?.gap) {
      styles['gap'] = this.normalizeSize(section.spacing.gap);
    }

    if (section.spacing?.padding) {
      styles['padding'] = this.normalizeSize(section.spacing.padding);
    }

    if (section.spacing?.margin) {
      styles['margin'] = this.normalizeSize(section.spacing.margin);
    }

    // Background and border
    if (section.background) {
      this.applyBackgroundStyles(styles, section.background);
    }

    if (section.border) {
      const border = section.border;
      if (border.width && border.style && border.color) {
        styles['border'] = `${this.normalizeSize(border.width)} ${border.style} ${border.color}`;
      }
      if (border.radius) styles['border-radius'] = this.normalizeSize(border.radius);
    }

    return styles;
  }

  // =============================================================================
  // UTILITY METHODS
  // =============================================================================

  trackByContentId(index: number, content: CardContentItem): string {
    return content.id;
  }

  trackBySectionId(index: number, section: CardSection): string {
    return section.id;
  }
}