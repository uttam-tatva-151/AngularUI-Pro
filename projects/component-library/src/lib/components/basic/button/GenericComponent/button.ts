import { Component, Input, Output, EventEmitter, ElementRef, Renderer2, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenericButtonModel } from '../../../../models/button';
import { AddDataAttrsDirective } from "../../../../directives/add-data-attrs.directive";
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'aui-button',
  imports: [CommonModule, AddDataAttrsDirective, MatIcon],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button implements AfterViewInit, OnDestroy {
  @Input() button!: GenericButtonModel;

  @Output() click = new EventEmitter<Event>();
  @Output() focus = new EventEmitter<Event>();
  @Output() blur = new EventEmitter<Event>();
  @Output() mouseEnter = new EventEmitter<Event>();
  @Output() mouseLeave = new EventEmitter<Event>();

  private rippleTimeout: any;

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2
  ) {}

  ngAfterViewInit() {
    // Auto-focus if specified
    if (this.button?.autofocus) {
      const buttonElement = this.elementRef.nativeElement.querySelector('button, a');
      if (buttonElement) {
        buttonElement.focus();
      }
    }
  }

  ngOnDestroy() {
    if (this.rippleTimeout) {
      clearTimeout(this.rippleTimeout);
    }
  }

  // Event Handlers
  onClick(event: Event) {
    if (this.button?.disabled || this.button?.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // Call custom onClick handler if provided
    if (this.button?.onClick) {
      this.button.onClick(event);
    }

    // Emit click event
    this.click.emit(event);
  }

  onFocus(event: Event) {
    if (this.button?.onFocus) {
      this.button.onFocus(event);
    }
    this.focus.emit(event);
  }

  onBlur(event: Event) {
    if (this.button?.onBlur) {
      this.button.onBlur(event);
    }
    this.blur.emit(event);
  }

  onMouseEnter(event: Event) {
    if (this.button?.onMouseEnter) {
      this.button.onMouseEnter(event);
    }
    this.mouseEnter.emit(event);
  }

  onMouseLeave(event: Event) {
    if (this.button?.onMouseLeave) {
      this.button.onMouseLeave(event);
    }
    this.mouseLeave.emit(event);
  }

  onRippleEffect(event: MouseEvent) {
    if (!this.button?.ripple || this.button?.disabled || this.button?.loading) {
      return;
    }

    const buttonElement = event.currentTarget as HTMLElement;
    const rect = buttonElement.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const ripple = this.renderer.createElement('span');
    this.renderer.addClass(ripple, 'ripple-effect');
    this.renderer.setStyle(ripple, 'width', `${size}px`);
    this.renderer.setStyle(ripple, 'height', `${size}px`);
    this.renderer.setStyle(ripple, 'left', `${x}px`);
    this.renderer.setStyle(ripple, 'top', `${y}px`);

    this.renderer.appendChild(buttonElement, ripple);

    this.rippleTimeout = setTimeout(() => {
      this.renderer.removeChild(buttonElement, ripple);
    }, 600);
  }

  // Computed Properties
  get customStyles() {
    const styles: { [key: string]: string | number | undefined } = {
      width: this.button?.width,
      height: this.button?.height,
      minWidth: this.button?.minWidth,
      minHeight: this.button?.minHeight,
      maxWidth: this.button?.maxWidth,
      maxHeight: this.button?.maxHeight,
      fontFamily: this.button?.fontFamily,
      fontWeight: this.button?.fontWeight,
      fontSize: this.button?.fontSize,
      borderColor: this.button?.borderColor,
      borderWidth: this.button?.borderWidth,
      backgroundColor: this.button?.backgroundColor,
      color: this.button?.textColor,
      ...this.button?.style,
    };

    // Convert all values to strings for CSS
    const cssStyles: { [key: string]: string } = {};
    Object.keys(styles).forEach(key => {
      const value = styles[key];
      if (value !== undefined && value !== null) {
        cssStyles[key] = String(value);
      }
    });

    return cssStyles;
  }

  get dataAttrs() {
    return this.button?.dataAttributes ?? {};
  }

  get hasContent(): boolean {
    // Check if there's any projected content
    const contentNodes = this.elementRef.nativeElement.childNodes;
    return contentNodes && contentNodes.length > 0;
  }

  getIconContent(): string {
    if (!this.button?.icon) {
      return '';
    }

    // Check if it's an SVG string (starts with <svg)
    if (this.button.icon.trim().startsWith('<svg')) {
      return this.button.icon;
    }

    // Check if it's a Material Icons font class
    if (this.button.icon.startsWith('mat-')) {
      const iconName = this.button.icon.replace('mat-', '');
      return `<mat-icon>${iconName}</mat-icon>`;
    }

    // Check if it's a Font Awesome class
    if (this.button.icon.startsWith('fa-') || this.button.icon.startsWith('fas-') ||
        this.button.icon.startsWith('far-') || this.button.icon.startsWith('fab-')) {
      return `<i class="fas ${this.button.icon}"></i>`;
    }

    // Default: treat as icon font class
    return `<i class="${this.button.icon}"></i>`;
  }

  // Utility Methods
  isDisabled(): boolean {
    return Boolean(this.button?.disabled || this.button?.loading);
  }

  isLoading(): boolean {
    return Boolean(this.button?.loading);
  }

  hasIcon(): boolean {
    return Boolean(this.button?.icon);
  }

  hasLabel(): boolean {
    return Boolean(this.button?.label);
  }

  hasTooltip(): boolean {
    return Boolean(this.button?.tooltip);
  }

  getButtonType(): string {
    if (this.button?.href) {
      return 'link';
    }
    return this.button?.type || 'button';
  }

  getIconPositionClass(): string {
    const position = this.button?.iconPosition || 'left';
    return `icon-${position}`;
  }

  getTooltipClass(): string {
    const position = this.button?.tooltipPosition || 'top';
    return `tooltip-${position}`;
  }

  getElevationClass(): string {
    const elevation = this.button?.elevation || 0;
    return `elevation-${Math.min(Math.max(elevation, 0), 5)}`;
  }

  getSizeClass(): string {
    return this.button?.size || 'medium';
  }

  getColorClass(): string {
    return this.button?.color || 'primary';
  }

  getAnimationClass(): string {
    const animation = this.button?.animation;
    if (animation && animation !== 'none') {
      return `anim-${animation}`;
    }
    return '';
  }
}