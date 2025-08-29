import { Component, Input, Output, EventEmitter } from '@angular/core';
import { GenericHeaderAction, GenericHeaderConfig } from '../../../models/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'aui-header',
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
  imports: [CommonModule],
  standalone: true
})
export class GenericHeaderComponent {
  @Input() config!: GenericHeaderConfig;

  @Output() action = new EventEmitter<GenericHeaderAction>();

  get styles() {
    return {
      background: this.config.background || '',
      color: this.config.color || '',
      height: this.config.height
        ? typeof this.config.height === 'number'
          ? `${this.config.height}px`
          : this.config.height
        : '56px',
      borderBottom: this.config.divider || this.config.border ? '1px solid #e0e0e0' : 'none',
    };
  }

  onActionClick(act: GenericHeaderAction, event: Event) {
    event.stopPropagation();
    if (act.disabled) return;
    this.action.emit(act);
    act.onClick?.();
  }
}