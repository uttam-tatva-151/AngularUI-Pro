import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AddDataAttrsDirective } from '../../../../directives/add-data-attrs.directive';
import { MatIconModule } from '@angular/material/icon';
import { GenericAvatarModel } from '../../../../models/avatar';

@Component({
  selector: 'aui-avatar',
  standalone: true,
  imports: [CommonModule, AddDataAttrsDirective, MatIconModule],
  templateUrl: './avatar.html',
  styleUrl: './avatar.css'
})
export class AvatarComponent {
  @Input() avatar!: GenericAvatarModel;

  @Output() clicked = new EventEmitter<Event>();

  // Event handlers
  onClick(event: Event) {
    if (this.avatar?.onClick) this.avatar.onClick(event);
    this.clicked.emit(event);
    if (this.avatar?.href) return;
    event.stopPropagation();
  }
  onFocus(event: Event) {
    if (this.avatar?.onFocus) this.avatar.onFocus(event);
  }
  onBlur(event: Event) {
    if (this.avatar?.onBlur) this.avatar.onBlur(event);
  }
  onMouseEnter(event: Event) {
    if (this.avatar?.onMouseEnter) this.avatar.onMouseEnter(event);
  }
  onMouseLeave(event: Event) {
    if (this.avatar?.onMouseLeave) this.avatar.onMouseLeave(event);
  }

  // Derived / computed
  get sizeClass() {
    const size = this.avatar?.size;
    if (typeof size === 'string') {
      const normalized = size.toLowerCase();
      if (['small'].includes(normalized)) return 'sm';
      if (['medium'].includes(normalized)) return 'md';
      if (['large'].includes(normalized)) return 'lg';
      if (['xs','sm','md','lg','xl','xxl'].includes(normalized)) return normalized;
      // if user passed something like '48px' treat as custom style (no class)
      return null;
    }
    if (typeof size === 'number') return null;
    return 'md';
  }

  get computedSizeStyle(): { width?: string; height?: string; fontSize?: string } {
    const size = this.avatar?.size;
    if (size === undefined || size === null) return {};
    if (typeof size === 'number') {
      return {
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${Math.round(size * 0.42)}px`
      };
    }
    if (typeof size === 'string' && !['xs','sm','md','lg','xl','xxl','small','medium','large'].includes(size)) {
      // treat as explicit dimension e.g. "48px", "3rem"
      return {
        width: size,
        height: size,
        fontSize: `calc(${size} * 0.42)`
      };
    }
    return {};
  }

  get shapeClass() {
    if (this.avatar?.rounded) return 'rounded';
    return this.avatar?.shape;
  }

  get statusClass() {
    if (!this.avatar?.status || this.avatar.status === 'custom') return null;
    return `status-${this.avatar.status}`;
  }

  get hasImage() {
    return !!this.avatar?.imageUrl;
  }

  get showInitials() {
    return !this.hasImage && !!this.avatar?.initials;
  }

  get showFallbackIcon() {
    return !this.hasImage && !this.showInitials && !!this.avatar?.fallbackIcon;
  }

  get fallbackIsMatIcon(): boolean {
    if (!this.avatar?.fallbackIcon) return false;
    return this.avatar.fallbackIcon.startsWith('mat-');
  }

  get fallbackIsInlineSvg(): boolean {
    if (!this.avatar?.fallbackIcon) return false;
    return this.avatar.fallbackIcon.trim().startsWith('<svg');
  }

  get altText() {
    return this.avatar?.alt || this.avatar?.ariaLabel || this.avatar?.label || this.avatar?.initials || 'avatar';
  }

  get customStyles() {
    const elevation = this.avatar?.shadow
      ? (this.avatar.elevation ?? 2)
      : undefined;

    return {
      background: this.avatar?.gradient
        ? undefined // gradient handled by class, allow override by style object
        : this.avatar?.backgroundColor,
      color: this.avatar?.textColor,
      fontFamily: this.avatar?.style?.['fontFamily'],
      borderColor: this.avatar?.borderColor,
      borderWidth: this.avatar?.borderWidth,
      width: this.avatar?.width,
      height: this.avatar?.height,
      minWidth: this.avatar?.minWidth,
      minHeight: this.avatar?.minHeight,
      maxWidth: this.avatar?.maxWidth,
      maxHeight: this.avatar?.maxHeight,
      zIndex: this.avatar?.zIndex,
      boxShadow: elevation !== undefined
        ? `0 ${elevation}px ${elevation * 4}px rgba(0,0,0,0.15)`
        : undefined,
      ...this.computedSizeStyle,
      ...this.avatar?.style
    };
  }
  get dataAttrs(): { [key: string]: string | number | boolean } {
    const obj: { [key: string]: string | number | boolean } = {};
    const add = (k: string, v: any) => {
      if (v !== undefined && v !== null) obj[k] = v;
    };

    add('size', this.avatar?.size);
    add('shape', this.avatar?.shape);
    add('rounded', this.avatar?.rounded);
    add('outlined', this.avatar?.outlined);
    add('gradient', this.avatar?.gradient);
    add('shadow', this.avatar?.shadow);
    add('elevation', this.avatar?.elevation);
    add('status', this.avatar?.status);
    add('status-color', this.avatar?.statusColor);
    add('show-status', this.avatar?.showStatus);
    add('badge-content', this.avatar?.badgeContent);
    add('badge-color', this.avatar?.badgeColor);
    add('badge-position', this.avatar?.badgePosition);
    add('group', this.avatar?.group);
    add('group-overlap', this.avatar?.groupOverlap);
    add('href', this.avatar?.href);
    add('icon-position', this.avatar?.iconPosition);

    // Merge user-provided dataAttributes (override internal if same key)
    if (this.avatar?.dataAttributes) {
      Object.entries(this.avatar.dataAttributes).forEach(([k, v]) => {
        if (v !== undefined && v !== null) obj[k] = v;
      });
    }
    return obj;
  }

  get badgeDisplayContent() {
    if (this.avatar?.badgeContent === 0) return '0';
    return this.avatar?.badgeContent ?? '';
  }
  get iconPosition() { return this.avatar?.iconPosition || 'center'; }
}