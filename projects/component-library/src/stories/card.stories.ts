import { moduleMetadata, Meta, StoryFn } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { GenericCardComponent } from '../lib/components/combined/card/card';
import { GenericCardConfig } from '../lib/models/card';

export default {
  title: 'Components/GenericCard',
  component: GenericCardComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, GenericCardComponent],
    }),
  ],
  argTypes: {
    config: { control: 'object' },
    data: { control: 'object' },
  }
} as Meta<GenericCardComponent>;

const sharedData = {
  avatarUrl: 'https://i.pravatar.cc/120?img=8',
  altText: 'Demo Avatar',
  user: {
    name: 'Ada Lovelace',
    subtitle: 'Founder of Computer Science'
  }
};

const slotTemplate = `<div slot="customSlot"><em style="color:#0dcaf0;">Custom Projected Content! (Angular slot demo)</em></div>`;

const Template: StoryFn<GenericCardComponent> = (args) => ({
  props: args,
  template: `
    <app-card
      [config]="config"
      [data]="data"
      (cardClick)="onCardClick && onCardClick($event)"
      (cardSelect)="onCardSelect && onCardSelect($event)"
      (contentClick)="onContentClick && onContentClick($event)"
    >
      ${args.config.sections.some(s => s.content.some(c => c.type === 'slot')) ? slotTemplate : ''}
    </app-card>
  `
});

// ========== All Edge Cases Demo ==========

export const AllEdgeCases = Template.bind({});
AllEdgeCases.args = {
  config: {
    id: 'card1',
    ariaLabel: 'Profile Card',
    className: 'mb-3',
    theme: 'default',
    animation: { type: 'fadeIn', duration: 500 },
    dimensions: { width: 340 },
    spacing: { padding: '1.5rem', margin: '1rem' },
    border: { width: 2, style: 'solid', color: '#007bff', radius: '0.5rem' },
    shadow: { x: 2, y: 4, blur: 10, color: 'rgba(0,123,255,0.09)' },
    background: {
      color: '#fff',
      gradient: { type: 'linear', direction: '135deg', colors: ['#f8fafc', '#e3f0fb'] }
    },
    interaction: { clickable: true, selectable: true },
    sections: [
      {
        id: 'avatar-row',
        name: 'Avatar Row',
        layout: 'horizontal',
        align: 'center',
        spacing: { gap: 16 },
        content: [
          {
            id: 'avatar-img',
            type: 'image',
            imageConfig: {
              src: 'avatarUrl',
              alt: 'altText',
              width: 60,
              height: 60,
              objectFit: 'cover',
              lazy: true,
              fallback: 'https://dummyimage.com/60x60/cccccc/fff?text=NA'
            }
          },
          {
            id: 'user-name',
            type: 'text',
            textConfig: {
              content: 'user.name',
              tag: 'h3',
              truncate: true,
              maxLines: 1
            }
          },
          {
            id: 'user-badge',
            type: 'badge',
            badgeConfig: {
              text: 'Verified',
              type: 'success',
              variant: 'filled',
              size: 'medium'
            }
          },
          {
            id: 'user-icon',
            type: 'icon',
            iconConfig: {
              name: 'fa-solid fa-star',
              size: 24,
              color: '#ffc107',
              onClick: () => alert('Star icon clicked!')
            }
          }
        ]
      },
      {
        id: 'desc-row',
        name: 'Description Row',
        layout: 'vertical',
        spacing: { gap: 8 },
        content: [
          {
            id: 'subtitle',
            type: 'text',
            textConfig: {
              content: 'user.subtitle',
              tag: 'p',
              maxLines: 2,
              truncate: true
            }
          }
        ]
      },
      {
        id: 'btn-row',
        name: 'Button Row',
        layout: 'horizontal',
        align: 'center',
        spacing: { gap: 12 },
        content: [
          {
            id: 'follow-btn',
            type: 'button',
            buttonConfig: {
              text: 'Follow',
              type: 'primary',
              variant: 'filled',
              size: 'medium',
              icon: 'fa-solid fa-user-plus',
              iconPosition: 'left',
              onClick: () => alert('Followed!')
            }
          },
          {
            id: 'divider1',
            type: 'divider'
          },
          {
            id: 'msg-btn',
            type: 'button',
            buttonConfig: {
              text: 'Message',
              type: 'info',
              variant: 'outlined',
              size: 'medium',
              icon: 'fa-solid fa-paper-plane',
              iconPosition: 'right',
              disabled: false,
              onClick: () => alert('Message sent!')
            }
          }
        ]
      },
      {
        id: 'custom-slot-section',
        name: 'Slot Section',
        layout: 'vertical',
        content: [
          {
            id: 'custom-slot',
            type: 'slot',
            slotName: 'customSlot'
          }
        ]
      }
    ]
  } as GenericCardConfig,
  data: sharedData,
  onCardClick: (e: MouseEvent) => { alert('Card clicked!'); },
};

// ========== Loading State ==========

export const Loading = Template.bind({});
Loading.args = {
  config: {
    id: 'card2',
    theme: 'default',
    loading: true,
    ariaLabel: 'Loading Card',
    spacing: { padding: '2rem' },
    sections: [
      {
        id: 'loading-section',
        name: 'Loading Section',
        layout: 'vertical',
        content: []
      }
    ]
  } as GenericCardConfig,
  data: sharedData
};

// ========== Disabled State ==========

export const Disabled = Template.bind({});
Disabled.args = {
  config: {
    id: 'card3',
    ariaLabel: 'Disabled Card',
    disabled: true,
    theme: 'default',
    border: { width: 2, style: 'dashed', color: '#dc3545', radius: '1rem' },
    shadow: { x: 0, y: 8, blur: 16, color: 'rgba(220,53,69,0.14)' },
    spacing: { padding: '1.5rem' },
    interaction: { clickable: true, selectable: true },
    sections: [
      {
        id: 'disabled-section',
        name: 'Disabled Content',
        layout: 'vertical',
        spacing: { gap: 10 },
        content: [
          {
            id: 'disabled-text',
            type: 'text',
            textConfig: {
              content: 'This card is disabled. Interactions are blocked.',
              tag: 'p'
            }
          },
          {
            id: 'disabled-btn',
            type: 'button',
            buttonConfig: {
              text: 'Try Me',
              type: 'danger',
              variant: 'filled',
              size: 'medium',
              icon: 'fa-solid fa-ban'
            }
          }
        ]
      }
    ]
  } as GenericCardConfig,
  data: sharedData
};

// ========== Responsive Breakpoints ==========

export const Responsive = Template.bind({});
Responsive.args = {
  config: {
    id: 'card4',
    ariaLabel: 'Breakpoint Demo Card',
    theme: 'default',
    border: { width: 1, style: 'solid', color: '#17a2b8', radius: '0.5rem' },
    spacing: { padding: '1.2rem' },
    breakpoints: [
      { breakpoint: 'xs', sectionsVisible: ['xs-section'] },
      { breakpoint: 'sm', sectionsVisible: ['sm-section'] },
      { breakpoint: 'md', sectionsVisible: ['md-section'] },
      { breakpoint: 'lg', sectionsVisible: ['md-section', 'lg-section'] },
      { breakpoint: 'xl', sectionsVisible: ['md-section', 'lg-section', 'xl-section'] }
    ],
    sections: [
      {
        id: 'xs-section',
        name: 'XS Section',
        layout: 'vertical',
        content: [
          { id: 'xs-txt', type: 'text', textConfig: { content: 'XS Breakpoint: Only visible on extra small screens.', tag: 'p' } }
        ]
      },
      {
        id: 'sm-section',
        name: 'SM Section',
        layout: 'vertical',
        content: [
          { id: 'sm-txt', type: 'text', textConfig: { content: 'SM Breakpoint: Only visible on small screens.', tag: 'p' } }
        ]
      },
      {
        id: 'md-section',
        name: 'MD Section',
        layout: 'vertical',
        content: [
          { id: 'md-txt', type: 'text', textConfig: { content: 'MD+ Breakpoint: Visible on md/lg/xl screens.', tag: 'p' } }
        ]
      },
      {
        id: 'lg-section',
        name: 'LG Section',
        layout: 'vertical',
        content: [
          { id: 'lg-txt', type: 'text', textConfig: { content: 'LG+ Breakpoint: Visible on lg/xl screens.', tag: 'p' } }
        ]
      },
      {
        id: 'xl-section',
        name: 'XL Section',
        layout: 'vertical',
        content: [
          { id: 'xl-txt', type: 'text', textConfig: { content: 'XL Breakpoint: Only visible on xl screens.', tag: 'p' } }
        ]
      }
    ]
  } as GenericCardConfig,
  data: sharedData
};

// ========== Dark Theme ==========

export const DarkTheme = Template.bind({});
DarkTheme.args = {
  config: {
    id: 'card5',
    ariaLabel: 'Dark Theme Card',
    theme: 'dark',
    dimensions: { width: 350 },
    border: { width: 2, style: 'solid', color: '#0dcaf0', radius: '0.5rem' },
    background: { color: '#212529' },
    spacing: { padding: '1.5rem' },
    sections: [
      {
        id: 'dark-header',
        name: 'Dark Header',
        layout: 'horizontal',
        align: 'center',
        spacing: { gap: 12 },
        content: [
          { id: 'dark-title', type: 'text', textConfig: { content: 'Dark Mode Card', tag: 'h4', className: 'truncate' } },
          { id: 'dark-badge', type: 'badge', badgeConfig: { text: 'BETA', type: 'info', variant: 'outlined', size: 'small' } }
        ]
      },
      {
        id: 'dark-img',
        name: 'Dark Image',
        layout: 'vertical',
        content: [
          {
            id: 'dark-img-content',
            type: 'image',
            imageConfig: {
              src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=260&q=80',
              alt: 'Dark Demo',
              width: 260,
              height: 120,
              objectFit: 'cover',
              lazy: true,
              fallback: 'https://dummyimage.com/260x120/222/fff'
            }
          }
        ]
      },
      {
        id: 'dark-btn-row',
        name: 'Dark Button Row',
        layout: 'horizontal',
        align: 'center',
        spacing: { gap: 10 },
        content: [
          {
            id: 'dark-ok',
            type: 'button',
            buttonConfig: {
              text: 'Okay',
              type: 'success',
              variant: 'filled',
              size: 'small',
              icon: 'fa-solid fa-thumbs-up',
              iconPosition: 'left',
              onClick: () => alert('Dark Okay!')
            }
          },
          {
            id: 'dark-cancel',
            type: 'button',
            buttonConfig: {
              text: 'Cancel',
              type: 'danger',
              variant: 'outlined',
              size: 'small',
              icon: 'fa-solid fa-xmark',
              iconPosition: 'right',
              onClick: () => alert('Dark Cancel!')
            }
          }
        ]
      },
      {
        id: 'dark-divider',
        name: 'Dark Divider',
        layout: 'vertical',
        content: [
          { id: 'dark-divider1', type: 'divider' }
        ]
      },
      {
        id: 'dark-slot',
        name: 'Dark Slot',
        layout: 'vertical',
        content: [
          { id: 'custom-slot', type: 'slot', slotName: 'customSlot' }
        ]
      }
    ]
  } as GenericCardConfig,
  data: sharedData
};