import { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { AvatarComponent} from '../lib/components/basic/avatar/GenericComponent/avatar';
import { GenericAvatarModel } from '../lib/models/avatar';


const meta: Meta<AvatarComponent> = {
  title: 'Components/Avatar/Generic - Customize Mode',
  component: AvatarComponent,
  decorators: [
    moduleMetadata({
      imports: [AvatarComponent]
    })
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Generic Avatar Component - Customize Mode

Highly flexible avatar that supports:
- Image / initials / fallback icon (Material icon, font icon class, or inline SVG)
- Shapes: circle, square, rounded, hex (or custom)
- Dynamic sizes (preset classes or explicit numeric / CSS sizes)
- Status indicators (online / offline / busy / away / custom)
- Badges (position + color + numeric/string content)
- Grouping / overlapping
- Elevation / shadow / gradient / outline / borders
- Full accessibility controls (role, aria-*, tabIndex)
- Link behavior (href/target/rel)
- Full styling overrides + extra data attributes for advanced theming

Created by: Uttam
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    avatar: {
      control: { type: 'object' },
      description: 'Avatar configuration object (GenericAvatarModel)',
      table: { category: 'Props' }
    },
    clicked: { action: 'clicked', description: 'Emits when avatar (or link wrapper) is clicked' }
  }
};

export default meta;
type Story = StoryObj<AvatarComponent>;

/* 1. Basic Image Avatar */
export const ImageAvatar: Story = {
  args: {
    avatar: {
      imageUrl: 'https://i.pravatar.cc/150?img=12',
      alt: 'Sarah Connor',
      label: 'Sarah Connor',
      size: 'lg',
      shape: 'circle',
      shadow: true,
      elevation: 3,
      backgroundColor: '#eceff1',
      textColor: '#374151',
      borderWidth: '2px',
      borderColor: '#ffffff',
      style: {
        borderStyle: 'solid'
      }
    } as GenericAvatarModel
  }
};

/* 2. Initials Avatar (Custom Size via number) */
export const InitialsAvatar: Story = {
  args: {
    avatar: {
      initials: 'JD',
      size: 72,
      backgroundColor: '#2563eb',
      textColor: '#ffffff',
      fontWeight: '600',
      style: {
        fontSize: '28px',
        letterSpacing: '0.04em'
      },
      gradient: false,
      shadow: true,
      elevation: 4
    } as GenericAvatarModel
  }
};

/* 3. Avatar with Status (online) */
export const StatusOnline: Story = {
  args: {
    avatar: {
      imageUrl: 'https://i.pravatar.cc/150?img=5',
      label: 'Online User',
      size: 'md',
      shape: 'rounded',
      showStatus: true,
      status: 'online',
      shadow: true,
      elevation: 2,
      backgroundColor: '#cbd5e1'
    } as GenericAvatarModel
  }
};

/* 4. Avatar with Custom Status Color (custom status) */
export const CustomStatusColor: Story = {
  args: {
    avatar: {
      initials: 'AI',
      size: 'lg',
      shape: 'square',
      showStatus: true,
      status: 'custom',
      statusColor: '#ff00aa',
      backgroundColor: '#111827',
      textColor: '#f9fafb',
      shadow: true,
      elevation: 5,
      style: {
        fontSize: '20px',
        fontWeight: '700'
      }
    } as GenericAvatarModel
  }
};

/* 5. Avatar with Badge (Notification Count) */
export const BadgeNotifications: Story = {
  args: {
    avatar: {
      imageUrl: 'https://i.pravatar.cc/150?img=18',
      label: 'Notifications',
      size: 'lg',
      shape: 'circle',
      badgeContent: 8,
      badgeColor: '#ef4444',
      badgePosition: 'top-right',
      shadow: true,
      elevation: 3,
      borderWidth: '2px',
      borderColor: '#ffffff',
      style: { borderStyle: 'solid' }
    } as GenericAvatarModel
  }
};

/* 6. Material Fallback Icon (no image / no initials) */
export const FallbackMaterialIcon: Story = {
  args: {
    avatar: {
      fallbackIcon: 'mat-person',
      iconPosition: 'center',
      size: 'xl',
      shape: 'circle',
      gradient: true,
      shadow: true,
      elevation: 4
    } as GenericAvatarModel
  }
};

/* 7. Font Icon Fallback at Top (simulate icon font class) */
export const FallbackFontIconTop: Story = {
  args: {
    avatar: {
      fallbackIcon: 'fa fa-user-astronaut',
      iconPosition: 'top',
      size: 'xxl',
      shape: 'rounded',
      backgroundColor: '#1e293b',
      textColor: '#38bdf8',
      shadow: true,
      elevation: 5,
      style: {
        fontSize: '14px'
      }
    } as GenericAvatarModel
  }
};

/* 8. Inline SVG Fallback (Hex Shape + Gradient) */
export const HexGradient: Story = {
  args: {
    avatar: {
      fallbackIcon: `<svg viewBox='0 0 24 24'><path d='M12 2 21 7v10l-9 5-9-5V7z' fill='currentColor'/></svg>`,
      iconPosition: 'center',
      size: 'lg',
      shape: 'hex',
      gradient: true,
      shadow: true,
      elevation: 3,
      textColor: '#ffffff',
      style: {
        background: 'linear-gradient(135deg,#ec4899 0%, #8b5cf6 50%, #6366f1 100%)'
      }
    } as GenericAvatarModel
  }
};

/* 9. Link Avatar (Anchor) */
export const LinkAvatar: Story = {
  args: {
    avatar: {
      imageUrl: 'https://i.pravatar.cc/150?img=30',
      label: 'Open Profile',
      href: 'https://example.com/profile',
      target: '_blank',
      rel: 'noopener noreferrer',
      size: 'lg',
      shape: 'circle',
      shadow: true,
      elevation: 2,
      outlined: true,
      textColor: '#111827',
      backgroundColor: '#f3f4f6'
    } as GenericAvatarModel
  }
};

/* 10. Explicit Width/Height + Badge bottom-left + custom border */
export const ExplicitDimensions: Story = {
  args: {
    avatar: {
      initials: 'UX',
      width: '88px',
      height: '104px',
      shape: 'square',
      backgroundColor: '#0f172a',
      textColor: '#f1f5f9',
      badgeContent: 'New',
      badgeColor: '#06b6d4',
      badgePosition: 'bottom-left',
      borderWidth: '3px',
      borderColor: '#38bdf8',
      shadow: true,
      elevation: 4,
      style: {
        borderStyle: 'solid',
        fontSize: '26px',
        fontWeight: '600'
      }
    } as GenericAvatarModel
  }
};

/* 11. Grouped Avatars (Overlap) - Render Function */
export const GroupedOverlap: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; padding:16px;">
        <aui-avatar
          [avatar]="{
            imageUrl: 'https://i.pravatar.cc/150?img=11',
            size: 'md',
            shape: 'circle',
            group: true,
            groupOverlap: true,
            zIndex: 3,
            borderWidth: '2px',
            borderColor: '#ffffff',
            shadow: true,
            elevation: 2,
            style: { borderStyle: 'solid' }
          }"
        ></aui-avatar>

        <aui-avatar
          [avatar]="{
            imageUrl: 'https://i.pravatar.cc/150?img=14',
            size: 'md',
            shape: 'circle',
            group: true,
            groupOverlap: true,
            zIndex: 2,
            borderWidth: '2px',
            borderColor: '#ffffff',
            shadow: true,
            elevation: 2,
            style: { borderStyle: 'solid' }
          }"
        ></aui-avatar>

        <aui-avatar
          [avatar]="{
            initials: 'ME',
            size: 'md',
            shape: 'circle',
            group: true,
            groupOverlap: true,
            zIndex: 1,
            backgroundColor: '#334155',
            textColor: '#f1f5f9',
            borderWidth: '2px',
            borderColor: '#ffffff',
            shadow: true,
            elevation: 2,
            style: { borderStyle: 'solid' }
          }"
        ></aui-avatar>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates grouping with overlapping avatars and explicit z-index.'
      }
    }
  }
};

/* 12. Custom Data Attributes + Accessibility */
export const AccessibleAvatar: Story = {
  args: {
    avatar: {
      initials: 'AR',
      size: 'lg',
      shape: 'circle',
      backgroundColor: '#4f46e5',
      textColor: '#ffffff',
      ariaLabel: 'Avatar representing Alice Roberts',
      role: 'img',
      tabIndex: 0,
      dataAttributes: {
        'user-id': 12345,
        premium: true,
        department: 'Design'
      },
      outlined: true,
      borderWidth: '2px',
      borderColor: '#312e81',
      style: { borderStyle: 'solid', fontWeight: '700' },
      shadow: true,
      elevation: 3
    } as GenericAvatarModel
  }
};

/* 13. Complex Themed Avatar (Many Props) */
export const ComplexThemed: Story = {
  args: {
    avatar: {
      imageUrl: 'https://i.pravatar.cc/150?img=44',
      label: 'Themed User',
      size: 'xl',
      shape: 'rounded',
      rounded: true,
      showStatus: true,
      status: 'busy',
      badgeContent: 12,
      badgeColor: '#f43f5e',
      badgePosition: 'bottom-right',
      backgroundColor: '#1e293b',
      textColor: '#e2e8f0',
      gradient: false,
      shadow: true,
      elevation: 5,
      outlined: true,
      borderWidth: '2px',
      borderColor: '#64748b',
      iconPosition: 'center',
      zIndex: 10,
      style: {
        borderStyle: 'solid',
        padding: '2px',
        filter: 'saturate(1.15)'
      },
      dataAttributes: {
        theme: 'slate',
        priority: 'high'
      },
      onClick: () => console.log('[ComplexThemed] onClick from avatar model'),
      onFocus: () => console.log('[ComplexThemed] onFocus'),
      onBlur: () => console.log('[ComplexThemed] onBlur'),
      onMouseEnter: () => console.log('[ComplexThemed] mouse enter'),
      onMouseLeave: () => console.log('[ComplexThemed] mouse leave')
    } as GenericAvatarModel
  }
};

/* 14. Playground (Interactive) */
export const Playground: Story = {
  args: {
    avatar: {
      initials: 'PG',
      size: 'lg',
      shape: 'circle',
      backgroundColor: '#0ea5e9',
      textColor: '#ffffff',
      shadow: true,
      elevation: 3
    } as GenericAvatarModel
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground. Adjust the avatar object in Controls to experiment with all features.'
      }
    }
  }
};

/* 15. All Showcases Grid (Static Render) */
export const AllShowcases: Story = {
  render: () => ({
    template: `
      <div style="display:grid; gap:24px; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); padding:24px; background:linear-gradient(135deg,#667eea 0%,#764ba2 100%); border-radius:16px;">

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ imageUrl:'https://i.pravatar.cc/150?img=12', size:'lg', shape:'circle', shadow:true, elevation:3 }"></aui-avatar>
          <small style="color:#fff;">Image</small>
        </div>

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ initials:'JD', size:'lg', backgroundColor:'#2563eb', textColor:'#fff', shadow:true, elevation:2 }"></aui-avatar>
          <small style="color:#fff;">Initials</small>
        </div>

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ fallbackIcon:'mat-person', size:'lg', gradient:true, shadow:true, elevation:4 }"></aui-avatar>
          <small style="color:#fff;">Material Icon</small>
        </div>

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ imageUrl:'https://i.pravatar.cc/150?img=5', size:'lg', showStatus:true, status:'online', shape:'rounded', shadow:true }"></aui-avatar>
          <small style="color:#fff;">Status</small>
        </div>

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ imageUrl:'https://i.pravatar.cc/150?img=18', size:'lg', badgeContent:8, badgeColor:'#ef4444', shadow:true }"></aui-avatar>
          <small style="color:#fff;">Badge</small>
        </div>

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ fallbackIcon:'<svg viewBox=\\'0 0 24 24\\'><circle cx=\\'12\\' cy=\\'12\\' r=\\'10\\' fill=\\'currentColor\\'/></svg>', shape:'hex', size:'lg', gradient:true, shadow:true }"></aui-avatar>
          <small style="color:#fff;">Hex SVG</small>
        </div>

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ initials:'UX', width:'88px', height:'104px', backgroundColor:'#0f172a', textColor:'#f1f5f9', badgeContent:'New', badgeColor:'#06b6d4', badgePosition:'bottom-left', shadow:true, elevation:4 }"></aui-avatar>
          <small style="color:#fff;">Custom WxH</small>
        </div>

        <div style="text-align:center;">
          <aui-avatar [avatar]="{ imageUrl:'https://i.pravatar.cc/150?img=44', size:'lg', showStatus:true, status:'busy', badgeContent:12, badgeColor:'#f43f5e', shadow:true, elevation:5, outlined:true, borderWidth:'2px', borderColor:'#64748b', style:{borderStyle:'solid'} }"></aui-avatar>
          <small style="color:#fff;">Complex</small>
        </div>

      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual gallery of different avatar modes.'
      }
    }
  }
};