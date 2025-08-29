import { Component, Input, Output, EventEmitter } from '@angular/core';
import { GenericAccordionConfig, GenericAccordionItem } from '../../../models/accordion';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'aui-accordion',
  templateUrl: './accordion.html',
  styleUrls: ['./accordion.scss'],
  imports: [CommonModule],
  standalone: true
})
export class GenericAccordionComponent {
  @Input() config!: GenericAccordionConfig;
  @Output() toggle = new EventEmitter<GenericAccordionItem>();

  /** Local state for open panels if not controlled by parent */
  expandedIds = new Set<string | number>();

  ngOnInit() {
    if (this.config?.items) {
      this.expandedIds = new Set(
        this.config.items.filter(i => i.expanded).map(i => i.id ?? i.title)
      );
    }
  }

  getChildConfig(item: any): GenericAccordionConfig {
    return {
      ...this.config,
      items: item.children
    };
  }
  isExpanded(item: GenericAccordionItem): boolean {
    if (item.expanded !== undefined) return item.expanded;
    return this.expandedIds.has(item.id ?? item.title);
  }

  onToggle(item: GenericAccordionItem) {
    if (item.disabled) return;
    const id = item.id ?? item.title;
    const isOpen = this.expandedIds.has(id);

    if (this.config?.multi) {
      if (isOpen) {
        this.expandedIds.delete(id);
      } else {
        this.expandedIds.add(id);
      }
    } else {
      this.expandedIds.clear();
      if (!isOpen) this.expandedIds.add(id);
    }
    this.toggle.emit(item);
  }
}