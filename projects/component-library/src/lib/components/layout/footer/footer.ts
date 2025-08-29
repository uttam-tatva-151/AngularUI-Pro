import { Component, Input } from '@angular/core';
import { GenericFooterConfig, GenericFooterAction } from '../../../models/footer';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'aui-footer',
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss'],
  imports: [CommonModule],
})
export class GenericFooterComponent {
  @Input() config!: GenericFooterConfig;

  get styles() {
    return {
      height: this.config.height || '48px',
      borderTop: this.config.border ? '1px solid #ddd' : 'none',
    };
  }

  onActionClick(action: GenericFooterAction, event: Event) {
    if (!action.disabled && action.onClick) {
      action.onClick();
    }
    event.stopPropagation();
  }
}
