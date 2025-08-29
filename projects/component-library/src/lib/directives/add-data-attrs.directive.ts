import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[libAddDataAttrs]'
})
export class AddDataAttrsDirective implements OnChanges {
  @Input('libAddDataAttrs') dataAttrs!: { [key: string]: string | number | boolean };

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dataAttrs']) {
      const native = this.el.nativeElement;
      // Remove old attrs first for safety
      Array.from(native.attributes)
        .filter((attr: any) => attr.name.startsWith('data-'))
        .forEach((attr: any) => this.renderer.removeAttribute(native, attr.name));
      // Add new ones
      if (this.dataAttrs) {
        Object.keys(this.dataAttrs).forEach(key => {
          this.renderer.setAttribute(native, `data-${key}`, String(this.dataAttrs[key]));
        });
      }
    }
  }
}
