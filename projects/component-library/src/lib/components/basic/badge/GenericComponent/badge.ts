import { Component, EventEmitter, Input, Output } from '@angular/core';
import { GenericBadgeModel } from '../../../../models/badge';
import { CommonModule } from '@angular/common';
import { AddDataAttrsDirective } from "../../../../directives/add-data-attrs.directive";
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'aui-badge',
  imports: [CommonModule, AddDataAttrsDirective, MatIconModule],
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
})
export class Badge {
  @Input() badge!: GenericBadgeModel;

  // For dismiss action
  @Output() dismiss = new EventEmitter<Event>();

  // Handle events for outputs and calling badge.on* if provided
  onClick(event: Event) {
    if (this.badge?.onClick) this.badge.onClick(event);
    if (this.badge?.href) return; // let default navigation work
    event.stopPropagation();
  }
  onDismiss(event: Event) {
    if (this.badge?.onDismiss) this.badge.onDismiss(event);
    this.dismiss.emit(event);
    event.stopPropagation();
  }
  onFocus(event: Event) {
    if (this.badge?.onFocus) this.badge.onFocus(event);
  }
  onBlur(event: Event) {
    if (this.badge?.onBlur) this.badge.onBlur(event);
  }
  onMouseEnter(event: Event) {
    if (this.badge?.onMouseEnter) this.badge.onMouseEnter(event);
  }
  onMouseLeave(event: Event) {
    if (this.badge?.onMouseLeave) this.badge.onMouseLeave(event);
  }

  // Computed label for max/count
  get displayLabel() {
    if (
      typeof this.badge?.label === 'number' &&
      typeof this.badge?.max === 'number'
    ) {
      if (this.badge.label > this.badge.max) return `${this.badge.max}+`;
      if (this.badge.label === 0 && !this.badge.showZero) return '';
    }
    return this.badge?.label ?? '';
  }

  get iconName() {
    if (!this.badge?.icon) return null;
    if (typeof this.badge.icon === 'string') return this.badge.icon;
    return this.badge.icon.name;
  }
  get iconPosition() {
    if (!this.badge?.icon) return null;
    if (typeof this.badge.icon === 'string')
      return this.badge.iconPosition ?? 'left';
    return this.badge.icon.position ?? this.badge.iconPosition ?? 'left';
  }
  get iconAriaLabel() {
    if (!this.badge?.icon) return null;
    if (typeof this.badge.icon === 'object') return this.badge.icon.ariaLabel;
    return undefined;
  }
  get customStyles() {
    return {
      background: this.badge?.backgroundColor,
      color: this.badge?.textColor,
      fontFamily: this.badge?.fontFamily,
      fontWeight: this.badge?.fontWeight,
      fontSize: this.badge?.fontSize,
      borderColor: this.badge?.borderColor,
      borderWidth: this.badge?.borderWidth,
      width: this.badge?.width,
      height: this.badge?.height,
      minWidth: this.badge?.minWidth,
      minHeight: this.badge?.minHeight,
      maxWidth: this.badge?.maxWidth,
      maxHeight: this.badge?.maxHeight,
      boxShadow: this.badge?.shadow
        ? `0 ${this.badge.elevation ?? 2}px 8px rgba(0,0,0,0.15)`
        : undefined,
      ...this.badge?.style,
    };
  }
  get dataAttrs() {
    return this.badge?.dataAttributes ?? {};
  }
}
