import { Meta, StoryObj } from '@storybook/angular';
import { ModalComponent } from '../lib/components/combined/modal/modal';

type Story = StoryObj<ModalComponent>;

const meta: Meta<ModalComponent> = {
  title: 'Components/Modal/Generic - Edge Cases & QA',
  component: ModalComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Generic Modal — Edge Cases & Full QA Showcase

This Storybook file demonstrates the modal across many edge-cases, UX permutations and accessibility checks:

- Positions: center, left, right, top, bottom (including off-canvas)
- Sizes: small, medium, large, fullscreen
- Animations: fade, slide, zoom, none
- Close behavior: overlay click, Escape key toggles
- Focus management: focus trap, autofocus by selector, restore focus
- Content variations: long/scrollable content, no-padding content
- Footer & actions: OK/Cancel combinations, loading state and disabled actions
- Nested modals, programmatic open/close, and multiple modals on same page
- Accessibility: aria-* usage and large focusable sets
- Custom style/class and overlay customization

Use the Controls panel to experiment with props (isOpen, title, size, position, animation, and more).
      `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean', description: 'Open state (two-way via isOpenChange)' },
    title: { control: 'text', description: 'Modal title' },
    position: {
      control: { type: 'select' },
      options: ['center', 'left', 'right', 'top', 'bottom'],
      description: 'Modal position'
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large', 'fullscreen'],
      description: 'Modal size preset'
    },
    animation: {
      control: { type: 'select' },
      options: ['fade', 'slide', 'zoom', 'none'],
      description: 'Open/close animation'
    },
    closeOnOverlay: { control: 'boolean' },
    closeOnEsc: { control: 'boolean' },
    trapFocus: { control: 'boolean' },
    loading: { control: 'boolean' },
    okText: { control: 'text' },
    cancelText: { control: 'text' },
    showHeader: { control: 'boolean' },
    showFooter: { control: 'boolean' },
    customClass: { control: 'text' },
    overlayStyle: { control: 'object' },
    overlayClass: { control: 'text' },
    closed: { action: 'closed' },
    ok: { action: 'ok' },
    cancel: { action: 'cancel' },
    afterOpen: { action: 'afterOpen' },
    afterClose: { action: 'afterClose' }
  }
};

export default meta;

/**
 * 1) Basic open modal — interactive
 */
export const DefaultOpen: Story = {
  render: (args) => ({
    template: `
      <aui-modal
        [isOpen]="isOpen"
        (isOpenChange)="isOpen = $event"
        [title]="title"
        [okText]="okText"
        [cancelText]="cancelText"
        [showFooter]="true"
        [animation]="animation"
        [size]="size"
        [position]="position"
        (ok)="ok($event)"
        (cancel)="cancel($event)"
        (closed)="closed($event)"
        (afterOpen)="afterOpen($event)"
        (afterClose)="afterClose($event)"
      >
        <p>This is a basic modal. Use controls to toggle props in the Docs panel.</p>
      </aui-modal>
    `,
    props: { ...args }
  }),
  args: {
    isOpen: true,
    title: 'Basic Modal',
    okText: 'Save',
    cancelText: 'Close',
    animation: 'fade',
    size: 'medium',
    position: 'center'
  },
  parameters: {
    docs: { description: { story: 'Default interactive modal for quick experimentation.' } }
  }
};

/**
 * 2) Positions: Left / Right / Top / Bottom (off-canvas)
 */
export const PositionLeft: Story = {
  args: {
    isOpen: true,
    position: "left",
    size: "fullscreen",
    animation: "fade",
    closeOnOverlay: true,
    closeOnEsc: true,
    trapFocus: true,
    loading: false,
    okText: "OK",
    cancelText: "Cancel",
    showHeader: true,
    showFooter: true,
    customClass: "fade",
    overlayStyle: {}
  },

  render: (args) => ({
    template: `
      <aui-modal [isOpen]="false" [position]="'left'" [size]="'medium'">
        <p>Off-canvas left panel. Height set to 100vh — suitable for side menus.</p>
      </aui-modal>
    `
  }),

  parameters: { docs: { description: { story: 'Left off-canvas modal (slide in from left).' } } }
};

export const PositionRight: Story = {
  render: (args) => ({
    template: `<aui-modal [isOpen]="true" [position]="'right'"><p>Right off-canvas modal.</p></aui-modal>`
  }),
  parameters: { docs: { description: { story: 'Right off-canvas modal (slide in from right).' } } }
};

export const PositionTop: Story = {
  render: () => ({
    template: `<aui-modal [isOpen]="true" [position]="'top'"><p>Top sheet (header-like panel).</p></aui-modal>`
  }),
  parameters: { docs: { description: { story: 'Top sheet (useful for notifications & quick actions).' } } }
};

export const PositionBottom: Story = {
  render: () => ({
    template: `<aui-modal [isOpen]="true" [position]="'bottom'"><p>Bottom sheet (mobile friendly).</p></aui-modal>`
  }),
  parameters: { docs: { description: { story: 'Bottom sheet (mobile-first patterns).' } } }
};

/**
 * 3) Sizes: small / medium / large / fullscreen
 */
export const SizeSmall: Story = {
  render: () => ({ template: `<aui-modal [isOpen]="true" [size]="'small'"><p>Small modal</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'Small modal variant.' } } }
};

export const SizeLarge: Story = {
  render: () => ({ template: `<aui-modal [isOpen]="true" [size]="'large'"><p>Large modal</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'Large modal variant suitable for forms.' } } }
};

export const FullscreenModal: Story = {
  render: () => ({ template: `<aui-modal [isOpen]="true" [size]="'fullscreen'"><p>Fullscreen modal — immersive.</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'Fullscreen usage for immersive experiences.' } } }
};

/**
 * 4) Animations: fade / slide / zoom / none
 */
export const Animfade: Story = {
  render: () => ({ template: `<aui-modal [isOpen]="true" animation="fade"><p>fade animation</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'fade animation.' } } }
};

export const AnimSlide: Story = {
  render: () => ({ template: `<aui-modal [isOpen]="true" animation="slide"><p>Slide animation</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'Slide animation (good for emphasis).' } } }
};

export const AnimZoom: Story = {
  render: () => ({ template: `<aui-modal [isOpen]="true" animation="zoom"><p>Zoom animation</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'Zoom animation (subtle pop effect).' } } }
};

export const AnimNone: Story = {
  render: () => ({ template: `<aui-modal [isOpen]="true" animation="none"><p>No animation</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'No animation (instant appearance).' } } }
};

/**
 * 5) Close behaviors: overlay & Esc toggles
 */
export const CloseOnOverlayDisabled: Story = {
  args: {
    isOpen: true
  },

  render: () => ({ template: `<aui-modal [isOpen]="true" [closeOnOverlay]="false"><p>Overlay close disabled</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'Overlay click will NOT close the modal.' } } }
};

export const CloseOnEscDisabled: Story = {
  args: {
    isOpen: false
  },

  render: () => ({ template: `<aui-modal [isOpen]="true" [closeOnEsc]="false"><p>Esc close disabled</p></aui-modal>` }),
  parameters: { docs: { description: { story: 'Escape key will NOT close the modal.' } } }
};

/**
 * 6) Focus trap & large focusable sets (test keyboard navigation)
 */
export const FocusTrapWithManyControls: Story = {
  render: (args) => ({
    template: `
      <aui-modal
        [isOpen]="isOpen"
        (isOpenChange)="isOpen = $event"
        [trapFocus]="true"
        title="Focus-trap test"
      >
        <div style="display:flex;flex-direction:column;gap:12px;">
          <input placeholder="First input" />
          <a href="#">A link</a>
          <button>Clickable</button>
          <input placeholder="Second input" />
          <select>
            <option>Option A</option><option>Option B</option>
          </select>
          <textarea placeholder="Large content" rows="3"></textarea>
          <button (click)="isOpen=false">Close</button>
        </div>
      </aui-modal>
    `,
    props: { isOpen: true }
  }),
  parameters: { docs: { description: { story: 'Trap focus inside many focusable elements; Tab/Shift+Tab should loop.' } } }
};

/**
 * 7) Scrollable content / extremely long content (performance & scrollbar)
 */
export const ScrollableLongContent: Story = {
  render: () => ({
    template: `
      <aui-modal [isOpen]="true" title="Scrollable content" [size]="'large'">
        <div style="height: 1200px; padding: 8px;">
          <p>Start of very long scrollable content.</p>
          <p *ngFor="let i of longList">Line {{i}} — lorem ipsum dolor sit amet.</p>
          <p>End of content.</p>
        </div>
      </aui-modal>
    `,
    props: { longList: Array.from({length: 40}, (_,i)=>i+1) }
  }),
  parameters: { docs: { description: { story: 'Contains long content to validate modal scrollbar behavior.' } } }
};

/**
 * 8) No padding content — make the content flush (e.g. custom visual gallery, map)
 */
export const NoPaddingContent: Story = {
  render: () => ({
    template: `
      <aui-modal [isOpen]="true" [noPaddingContent]="true" title="Media / Canvas">
        <div style="width:100%;height:320px;background:linear-gradient(45deg,#667eea,#764ba2);display:flex;align-items:center;justify-content:center;color:white;">
          <strong>Media / Canvas goes edge-to-edge</strong>
        </div>
      </aui-modal>
    `
  }),
  parameters: { docs: { description: { story: 'Use-case: images, maps, or canvases that must be edge-to-edge.' } } }
};

/**
 * 9) Footer states: loading, disabled actions and conditional buttons
 */
export const FooterLoadingAndDisabled: Story = {
  render: (args) => ({
    template: `
      <aui-modal [isOpen]="isOpen"
                 [loading]="loading"
                 [disableOk]="disableOk"
                 [disableCancel]="disableCancel"
                 okText="Confirm"
                 cancelText="Back"
                 (ok)="ok($event)"
                 (cancel)="cancel($event)">
        <p>Actions are controlled by inputs (loading / disabled).</p>
      </aui-modal>
    `,
    props: { isOpen: true, loading: true, disableOk: true, disableCancel: false }
  }),
  parameters: { docs: { description: { story: 'When loading=true, OK shows spinner and actions disabled auiropriately.' } } }
};

/**
 * 10) Nested Modals — parent opens child modal
 */
export const NestedModals: Story = {
  render: () => ({
    template: `
      <button (click)="parentOpen = true">Open Parent Modal</button>

      <aui-modal [isOpen]="parentOpen" (isOpenChange)="parentOpen = $event" title="Parent">
        <p>Parent modal content. You can open a nested modal from here.</p>
        <button (click)="childOpen = true">Open Child Modal</button>
      </aui-modal>

      <aui-modal [isOpen]="childOpen" (isOpenChange)="childOpen = $event" title="Child" [size]="'small'">
        <p>Child modal stacked above parent. Verify keyboard focus and backdrop.</p>
        <button (click)="childOpen = false">Close Child</button>
      </aui-modal>
    `,
    props: { parentOpen: false, childOpen: false }
  }),
  parameters: { docs: { description: { story: 'Nested modal example — ensure focus stacking & backdrop interactions function correctly.' } } }
};

/**
 * 11) Programmatic control — open/close using external buttons (simulate app behavior)
 */
export const ProgrammaticControl: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:12px;align-items:center;">
        <button (click)="open()">'Open' via API</button>
        <button (click)="close()">'Close' via API</button>
      </div>

      <aui-modal [isOpen]="modalOpen" (isOpenChange)="modalOpen = $event" title="Programmatic">
        <p>Open/close controlled by host functions.</p>
      </aui-modal>
    `,
    props: {
      modalOpen: false,
      open() { this['modalOpen'] = true; },
      close() { this['modalOpen'] = false; }
    }
  }),
  parameters: { docs: { description: { story: 'Programmatic open/close via host functions bound into the story props.' } } }
};

/**
 * 12) Accessibility checks — aria attributes, labelledby / describedby
 */
export const AccessibilityChecks: Story = {
  render: () => ({
    template: `
      <aui-modal [isOpen]="true"
                 title="Accessibility test"
                 ariaLabel="Accessibility test dialog"
                 ariaLabelledBy="modal-title"
                 ariaDescribedBy="modal-desc">
        <div id="modal-desc">
          <p>Screen reader description content. Ensure aria attributes convey the right semantics.</p>
        </div>
        <button>Focusable control</button>
      </aui-modal>
    `
  }),
  parameters: { docs: { description: { story: 'Verify screen reader announcements and aria attribute usage.' } } }
};

/**
 * 13) Custom overlay styling and classes
 */
export const CustomOverlayAndStyles: Story = {
  render: () => ({
    template: `
      <aui-modal [isOpen]="true"
                 title="Custom overlay"
                 [overlayStyle]="{ 'background': 'linear-gradient(180deg, rgba(10,10,10,0.5), rgba(24,36,52,0.7))' }"
                 overlayClass="demo-overlay-class"
                 [customStyle]="{ 'border': '2px solid rgba(0,0,0,0.06)' }">
        <p>Custom overlay gradient and modal border demonstrate styling hooks.</p>
      </aui-modal>
    `
  }),
  parameters: { docs: { description: { story: 'Use overlayStyle and overlayClass to customize mask appearance.' } } }
};

/**
 * 14) Edge-case: missing title / header hidden / footer hidden
 */
export const NoHeaderNoFooter: Story = {
  render: () => ({
    template: `
      <aui-modal [isOpen]="true" [showHeader]="false" [showFooter]="false">
        <div style="padding: 24px; text-align:center;">
          <strong>Minimal modal — no header, no footer</strong>
        </div>
      </aui-modal>
    `
  }),
  parameters: { docs: { description: { story: 'Modal used as a minimal container with no header/footer.' } } }
};

/**
 * 15) Playground — control everything via Controls panel
 */
export const Playground: Story = {
  render: (args) => ({
    template: `
      <aui-modal
        [isOpen]="isOpen"
        (isOpenChange)="isOpen = $event"
        [title]="title"
        [position]="position"
        [size]="size"
        [animation]="animation"
        [closeOnOverlay]="closeOnOverlay"
        [closeOnEsc]="closeOnEsc"
        [trapFocus]="trapFocus"
        [loading]="loading"
        [showHeader]="showHeader"
        [showFooter]="showFooter"
        [okText]="okText"
        [cancelText]="cancelText"
        (ok)="ok($event)"
        (cancel)="cancel($event)"
        (closed)="closed($event)"
        (afterOpen)="afterOpen($event)"
        (afterClose)="afterClose($event)"
      >
        <p>Interactive playground: change controls on the right to test behavior.</p>
      </aui-modal>
    `,
    props: { ...args }
  }),
  args: {
    isOpen: true,
    title: 'Playground Modal',
    position: 'center',
    size: 'medium',
    animation: 'fade',
    closeOnOverlay: true,
    closeOnEsc: true,
    trapFocus: true,
    loading: false,
    showHeader: true,
    showFooter: true,
    okText: 'OK',
    cancelText: 'Cancel'
  },
  parameters: { docs: { description: { story: 'Play with knobs to validate every input/property.' } } }
};