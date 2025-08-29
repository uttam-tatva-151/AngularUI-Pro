import { Meta, StoryObj } from '@storybook/angular';
import { ModalComponent } from '../lib/components/combined/modal/modal';

type Story = StoryObj<ModalComponent>;

const meta: Meta<ModalComponent> = {
  title: 'Debug/Modal - Simple Validation',
  component: ModalComponent,
  parameters: { layout: 'centered' },
  argTypes: {
    isOpen: { control: 'boolean' },
    trapFocus: { control: 'boolean' },
    animation: { control: { type: 'select' }, options: ['none', 'fade', 'slide', 'zoom'] },
    overlayStyle: { control: 'object' }
  }
};

export default meta;

export const Simple: Story = {
  render: (args) => ({
    template: `
      <div style="display:flex;gap:12px;align-items:center;">
        <button (click)="isOpen = true">Open Modal</button>
        <button (click)="isOpen = false">Close Modal</button>
        <label style="margin-left:12px;">
          <input type="checkbox" [(ngModel)]="trapFocus"/> Trap focus
        </label>
      </div>

      <aui-modal
        [isOpen]="isOpen"
        (isOpenChange)="isOpen = $event"
        [title]="'Simple Modal'"
        [trapFocus]="trapFocus"
        [animation]="animation"
        [closeOnEsc]="false"
        [overlayStyle]="overlayStyle"
      >
        <p style="max-width:420px;">Modal content here. Use the open/close buttons above. ESC is disabled for initial debug (closeOnEsc=false).</p>
      </aui-modal>
    `,
    props: { ...args }
  }),
  args: {
    isOpen: false,
    animation: 'none',
    overlayStyle: { zIndex: '20000' } // ensure overlay is above Storybook chrome
  }
};