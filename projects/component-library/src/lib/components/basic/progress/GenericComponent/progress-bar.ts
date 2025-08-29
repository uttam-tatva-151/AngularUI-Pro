import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddDataAttrsDirective } from "../../../../directives/add-data-attrs.directive";
import { GenericProgressBarModel, ProgressSegment } from '../../../../models/progress';

@Component({
  selector: 'aui-progress-bar',
  imports: [CommonModule, AddDataAttrsDirective],
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.css',
})
export class ProgressBar implements OnInit, OnChanges {
  @Input() progressBar!: GenericProgressBarModel;

  @Output() complete = new EventEmitter<Event>();
  @Output() change = new EventEmitter<{value: number, event: Event}>();

  private previousValue = 0;

  ngOnInit() {
    this.checkCompletion();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['progressBar'] && changes['progressBar'].currentValue) {
      this.checkCompletion();
    }
  }

  private checkCompletion() {
    const current = this.currentValue;
    if (current >= this.maxValue && this.previousValue < this.maxValue) {
      this.complete.emit();
    }
    this.previousValue = current;
  }

  // Event handlers
  onClick(event: Event) {
    if (this.progressBar?.onClick) this.progressBar.onClick(event);
    event.stopPropagation();
  }

  onFocus(event: Event) {
    if (this.progressBar?.onFocus) this.progressBar.onFocus(event);
  }

  onBlur(event: Event) {
    if (this.progressBar?.onBlur) this.progressBar.onBlur(event);
  }

  onMouseEnter(event: Event) {
    if (this.progressBar?.onMouseEnter) this.progressBar.onMouseEnter(event);
  }

  onMouseLeave(event: Event) {
    if (this.progressBar?.onMouseLeave) this.progressBar.onMouseLeave(event);
  }

  // Computed properties
  get currentValue(): number {
    return this.progressBar?.value ?? 0;
  }

  get minValue(): number {
    return this.progressBar?.min ?? 0;
  }

  get maxValue(): number {
    return this.progressBar?.max ?? 100;
  }

  get progressPercentage(): number {
    const range = this.maxValue - this.minValue;
    const value = this.currentValue - this.minValue;
    return Math.min(Math.max((value / range) * 100, 0), 100);
  }

  get displayValue(): string {
    if (this.progressBar?.customValueText) {
      return this.progressBar.customValueText;
    }

    switch (this.progressBar?.valueFormat) {
      case 'fraction':
        return `${this.currentValue}/${this.maxValue}`;
      case 'custom':
        return this.progressBar?.customValueText || '';
      case 'percentage':
      default:
        return `${Math.round(this.progressPercentage)}%`;
    }
  }

  get textPosition(): string {
    return this.progressBar?.textPosition ?? 'outside';
  }

  get labelPosition(): string {
    const pos = this.progressBar?.textPosition ?? 'top';
    return ['top', 'bottom', 'left', 'right'].includes(pos) ? pos : 'top';
  }

  get customStyles() {
    const styles: { [key: string]: string | number | undefined } = {
      width: this.progressBar?.width,
      height: this.progressBar?.height,
      color: this.progressBar?.textColor,
      ...this.progressBar?.style,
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

  get trackStyles() {
    return {
      backgroundColor: this.progressBar?.backgroundColor,
      height: this.progressBar?.height,
      '--progress-value': `${this.progressPercentage}%`,
    };
  }

  get fillStyles() {
    return {
      backgroundColor: this.progressBar?.progressColor,
      width: this.progressBar?.indeterminate ? '100%' : `${this.progressPercentage}%`,
    };
  }

  // Circular progress properties
  get circularSize(): number {
    const size = this.progressBar?.size;
    switch (size) {
      case 'xs': return 24;
      case 'sm': return 32;
      case 'md': return 40;
      case 'lg': return 48;
      case 'xl': return 56;
      default: return 40;
    }
  }

  get strokeWidth(): number {
    return this.progressBar?.strokeWidth ?? 4;
  }

  get circularRadius(): number {
    return this.progressBar?.radius ?? (this.circularSize - this.strokeWidth) / 2;
  }

  get circumference(): number {
    return 2 * Math.PI * this.circularRadius;
  }

  get strokeDashoffset(): number {
    return this.circumference - (this.progressPercentage / 100) * this.circumference;
  }

  get circularStyles() {
    return {
      width: `${this.circularSize}px`,
      height: `${this.circularSize}px`,
    };
  }

  get circularFillStyles() {
    return {
      stroke: this.progressBar?.progressColor,
    };
  }

  // Segment methods
  trackBySegment(index: number, segment: ProgressSegment): any {
    return segment.label || index;
  }

  getSegmentWidth(segment: ProgressSegment): number {
    const totalValue = this.progressBar?.segments?.reduce((sum, s) => sum + s.value, 0) || 1;
    return (segment.value / totalValue) * 100;
  }

  getSegmentColor(segment: ProgressSegment): string {
    if (segment.color) return segment.color;
    if (segment.variant) {
      const variantColors: { [key: string]: string } = {
        primary: '#1976d2',
        secondary: '#455a64',
        success: '#43a047',
        danger: '#e53935',
        warning: '#fbc02d',
        info: '#0288d1',
        neutral: '#bdbdbd',
      };
      return variantColors[segment.variant] || '#1976d2';
    }
    return '#1976d2';
  }

  get dataAttrs() {
    return this.progressBar?.dataAttributes ?? {};
  }
}