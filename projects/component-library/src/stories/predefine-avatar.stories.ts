import { Meta, StoryObj } from '@storybook/angular';
import { PredefinedAvatarModel } from '../lib/models/preset-avatar'; // adjust path
import { PredefinedAvatarComponent } from '../lib/components/basic/avatar/Variants/predefined/predefined.component';

type Story = StoryObj<PredefinedAvatarComponent>;

const VARIANT_OPTIONS = [
  'primary','secondary','success','danger','warning','info',
  'premium','glass','neon','outline','soft','inverted'
] as const;

const BADGE_POSITIONS = ['top-right','top-left','bottom-right','bottom-left'] as const;

const meta: Meta<PredefinedAvatarComponent> = {
  title: 'Components/Avatar/Predefined - Easy Mode',
  component: PredefinedAvatarComponent,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## Predefined Avatar Component (Easy Mode)

Opinionated, design-token powered avatar wrapper exposing only a minimal, **stable API** (imageUrl, initials, size, shape, status)
plus a separate visual **variant** input. Mirrors the philosophy of the Predefined Badge component for consistency.

**Author:** Uttam

### Goals
- 🧩 Consistent styling across the product
- 🎨 Rich visual variants (gradients, glassmorphism, neon glow)
- 🧱 Minimal consumer surface (reduced cognitive load)
- 🛡️ Safe theme evolution (centralized variant map)
- ♿ Accessible defaults (auto aria-label heuristics)

### Features
- 11 Variants: primary, secondary, success, danger, warning, info, premium, glass, neon, outline, soft, inverted
- 6 Size tokens (xs → xxl) + numeric + custom CSS size string
- 4 Shapes: circle, square, rounded, hex
- Status dot (online, offline, busy, away, custom)
- Optional badge overlay (count / indicator)
- Shadow, elevation & gradient built-in per variant

### Minimal Preset Model
\`PredefinedAvatarModel\` picks only: imageUrl, initials, size, shape, status

Everything else (styling, status visibility, badges, variant) is controlled via separate inputs for simplicity.
        `
      }
    }
  },
  argTypes: {
    preset: {
      control: { type: 'object' },
      description: 'Minimal avatar preset (imageUrl, initials, size, shape, status).',
      table: { category: 'Inputs' }
    },
    variant: {
      control: { type: 'select' },
      options: VARIANT_OPTIONS,
      description: 'Design variant token.',
      table: { category: 'Inputs' }
    },
    showStatus: {
      control: { type: 'boolean' },
      description: 'Toggle display of status dot (uses preset.status).',
      table: { category: 'Inputs' }
    },
    statusColor: {
      control: { type: 'color' },
      description: 'Custom color when status = custom.',
      table: { category: 'Inputs' }
    },
    badgeContent: {
      control: { type: 'text' },
      description: 'Optional badge content (string/number).',
      table: { category: 'Inputs' }
    },
    badgeColor: {
      control: { type: 'color' },
      description: 'Badge background color.',
      table: { category: 'Inputs' }
    },
    badgePosition: {
      control: { type: 'select' },
      options: BADGE_POSITIONS,
      description: 'Badge placement corner.',
      table: { category: 'Inputs' }
    },
    clicked: {
      action: 'clicked',
      description: 'Emitted when avatar is clicked.',
      table: { category: 'Events' }
    }
  },
  args: {
    variant: 'primary',
    showStatus: false,
    badgePosition: 'top-right'
  }
};

export default meta;

/* 1. All Variants */
export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center;justify-content:center;padding:24px;background:#f1f5f9;border-radius:12px;">
        <aui-predefined-avatar *ngFor="let v of variants"
          [preset]="{ initials: v.charAt(0), size: 'md' }"
          [variant]="v">
        </aui-predefined-avatar>
      </div>
    `,
    props: {
      variants: VARIANT_OPTIONS
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of every predefined avatar visual variant using initials fallback.'
      }
    }
  }
};

/* 2. Sizes */
export const Sizes: Story = {
  args: {
    badgeColor: "#7b3434"
  },

  render: () => ({
    template: `
      <div style="display:flex;gap:26px;align-items:flex-end;padding:28px;background:#fafafa;border:1px solid #e5e7eb;border-radius:12px;">
        <div style="text-align:center" *ngFor="let s of sizes">
          <aui-predefined-avatar [preset]="{ initials: 'UX', size: s }" variant="info"></aui-predefined-avatar>
          <div style="margin-top:8px;font:12px/1.1 system-ui;color:#475569">{{s}}</div>
        </div>
      </div>
    `,
    props: {
      sizes: ['xs','sm','md','lg','xl','xxl']
    }
  }),

  parameters: {
    docs: {
      description: { story: 'Token-based sizing from xs → xxl with responsive typography scaling.' }
    }
  }
};

/* 3. Shapes */
export const Shapes: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:22px;padding:24px;background:#f8fafc;border-radius:16px;">
        <div style="text-align:center">
          <aui-predefined-avatar [preset]="{ initials:'C', size:'lg', shape:'circle' }" variant="primary"></aui-predefined-avatar>
          <small style="display:block;margin-top:6px;color:#64748b;">circle</small>
        </div>
        <div style="text-align:center">
          <aui-predefined-avatar [preset]="{ initials:'S', size:'lg', shape:'square' }" variant="secondary"></aui-predefined-avatar>
          <small style="display:block;margin-top:6px;color:#64748b;">square</small>
        </div>
        <div style="text-align:center">
          <aui-predefined-avatar [preset]="{ initials:'R', size:'lg', shape:'rounded' }" variant="success"></aui-predefined-avatar>
          <small style="display:block;margin-top:6px;color:#64748b;">rounded</small>
        </div>
        <div style="text-align:center">
          <aui-predefined-avatar [preset]="{ initials:'H', size:'lg', shape:'hex' }" variant="warning"></aui-predefined-avatar>
          <small style="display:block;margin-top:6px;color:#64748b;">hex</small>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: { story: 'Built‑in shape tokens including a playful hexagon.' }
    }
  }
};

/* 4. Status Variants */
export const StatusStates: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:18px;padding:24px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;">
        <div style="display:flex;gap:16px;align-items:center;">
          <aui-predefined-avatar [preset]="{ initials:'ON', size:'md', status:'online' }" variant="success" [showStatus]="true"></aui-predefined-avatar>
          <span style="font:13px/1.2 system-ui;color:#334155">Online</span>
        </div>
        <div style="display:flex;gap:16px;align-items:center;">
          <aui-predefined-avatar [preset]="{ initials:'AW', size:'md', status:'away' }" variant="warning" [showStatus]="true"></aui-predefined-avatar>
          <span style="font:13px/1.2 system-ui;color:#334155">Away</span>
        </div>
        <div style="display:flex;gap:16px;align-items:center;">
          <aui-predefined-avatar [preset]="{ initials:'BS', size:'md', status:'busy' }" variant="danger" [showStatus]="true"></aui-predefined-avatar>
          <span style="font:13px/1.2 system-ui;color:#334155">Busy</span>
        </div>
        <div style="display:flex;gap:16px;align-items:center;">
          <aui-predefined-avatar [preset]="{ initials:'OF', size:'md', status:'offline' }" variant="secondary" [showStatus]="true"></aui-predefined-avatar>
          <span style="font:13px/1.2 system-ui;color:#334155">Offline</span>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: { story: 'Status dot visibility controlled via showStatus. Colors driven by status token mapping.' }
    }
  }
};

/* 5. Custom Status Color (custom) */
export const CustomStatusColor: Story = {
  args: {
    variant: "danger",
    badgeColor: "#ff0000"
  },

  render: () => ({
    template: `
      <aui-predefined-avatar
        [preset]="{ initials: 'AI', size: 'lg', status: 'custom' }"
        variant="outline"
        [showStatus]="true"
        statusColor="#8b5cf6">
      </aui-predefined-avatar>
    `
  }),

  parameters: {
    docs: {
      description: { story: 'When status is set to custom, supply statusColor to control the dot color (e.g., a brand color).' }
    }
  }
};

/* 6. Image + Initials Fallback */
export const ImageAndFallback: Story = {
  args: {
    badgeContent: "",
    badgeColor: "#802121",
    showStatus: true,
    variant: "inverted"
  },

  render: () => ({
    template: `
      <div style="display:flex;gap:20px;padding:24px;background:#f1f5f9;border-radius:12px;">
        <!-- Valid image -->
        <aui-predefined-avatar
          [preset]="{ imageUrl: validImg, initials: 'OK', size: 'lg', shape:'circle' }"
          variant="premium">
        </aui-predefined-avatar>

        <!-- Broken image -> initials fallback -->
        <aui-predefined-avatar
          [preset]="{ imageUrl: brokenImg, initials: 'FB', size: 'lg', shape:'circle' }"
          variant="warning">
        </aui-predefined-avatar>

        <!-- Initials only -->
        <aui-predefined-avatar
          [preset]="{ initials: 'AB', size: 'lg', shape:'circle' }"
          variant="danger">
        </aui-predefined-avatar>
      </div>
    `,
    props: {
      validImg: 'https://i.pravatar.cc/120?img=13',
      brokenImg: 'https://this-domain-does-not-exist.xyz/avatar.png'
    }
  }),

  parameters: {
    docs: {
      description: { story: 'Avatar gracefully falls back to initials when image fails or is absent.' }
    }
  }
};

/* 7. Special Visual Variants */
export const SpecialVisuals: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:28px;padding:32px;background:#111827;border-radius:16px;">
        <div>
          <h4 style="margin:0 0 12px;color:#f9fafb;font:600 14px/1.2 system-ui;">Premium Gradient</h4>
          <div style="display:flex;gap:16px;">
            <aui-predefined-avatar [preset]="{ initials:'PR', size:'md' }" variant="premium"></aui-predefined-avatar>
            <aui-predefined-avatar [preset]="{ initials:'PR', size:'lg' }" variant="premium"></aui-predefined-avatar>
          </div>
        </div>
        <div>
          <h4 style="margin:0 0 12px;color:#f9fafb;font:600 14px/1.2 system-ui;">Glass Morphism</h4>
          <div style="display:flex;gap:16px;">
            <aui-predefined-avatar [preset]="{ initials:'GL', size:'md' }" variant="glass"></aui-predefined-avatar>
            <aui-predefined-avatar [preset]="{ initials:'GL', size:'lg' }" variant="glass"></aui-predefined-avatar>
          </div>
        </div>
        <div>
          <h4 style="margin:0 0 12px;color:#f9fafb;font:600 14px/1.2 system-ui;">Neon Glow</h4>
            <div style="display:flex;gap:16px;">
              <aui-predefined-avatar [preset]="{ initials:'NX', size:'md' }" variant="neon"></aui-predefined-avatar>
              <aui-predefined-avatar [preset]="{ initials:'NX', size:'lg' }" variant="neon"></aui-predefined-avatar>
            </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of advanced styling variants: premium gradient, glassmorphism blur, and neon glow.'
      }
    }
  }
};

/* 8. Badges & Positions */
export const Badges: Story = {
  render: () => ({
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:26px;padding:28px;background:#f8fafc;border-radius:14px;">
        <div style="text-align:center;">
          <aui-predefined-avatar [preset]="{ initials:'NT', size:'lg' }" variant="info" [badgeContent]="3" badgeColor="#2563eb" badgePosition="top-right"></aui-predefined-avatar>
          <small style="display:block;margin-top:8px;color:#64748b;">top-right</small>
        </div>
        <div style="text-align:center;">
          <aui-predefined-avatar [preset]="{ initials:'NT', size:'lg' }" variant="info" [badgeContent]="12" badgeColor="#dc2626" badgePosition="top-left"></aui-predefined-avatar>
          <small style="display:block;margin-top:8px;color:#64748b;">top-left</small>
        </div>
        <div style="text-align:center;">
          <aui-predefined-avatar [preset]="{ initials:'NT', size:'lg' }" variant="info" [badgeContent]="'!'" badgeColor="#059669" badgePosition="bottom-right"></aui-predefined-avatar>
          <small style="display:block;margin-top:8px;color:#64748b;">bottom-right</small>
        </div>
        <div style="text-align:center;">
          <aui-predefined-avatar [preset]="{ initials:'NT', size:'lg' }" variant="info" [badgeContent]="'★'" badgeColor="#f59e0b" badgePosition="bottom-left"></aui-predefined-avatar>
          <small style="display:block;margin-top:8px;color:#64748b;">bottom-left</small>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: { story: 'Badge overlay positions and flexible content (numbers or symbols).' }
    }
  }
};

/* 9. Numeric & Custom Size */
export const CustomSizing: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:30px;padding:30px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;">
        <div style="text-align:center;">
          <aui-predefined-avatar [preset]="{ initials:'42', size: 42 }" variant="secondary"></aui-predefined-avatar>
          <small style="display:block;margin-top:6px;color:#64748b;">numeric 42</small>
        </div>
        <div style="text-align:center;">
          <aui-predefined-avatar [preset]="{ initials:'64', size: 64 }" variant="success"></aui-predefined-avatar>
          <small style="display:block;margin-top:6px;color:#64748b;">numeric 64</small>
        </div>
        <div style="text-align:center;">
          <aui-predefined-avatar [preset]="{ initials:'5R', size: '5rem' }" variant="outline"></aui-predefined-avatar>
          <small style="display:block;margin-top:6px;color:#64748b;">'5rem'</small>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: { story: 'Support for numeric pixel sizes and arbitrary CSS dimension strings.' }
    }
  }
};

/* 10. Interactive Playground */
export const Playground: Story = {
  args: {
    preset: {
      initials: 'PG',
      size: 'md',
      shape: 'circle',
      status: 'online'
    } as PredefinedAvatarModel,
    variant: 'primary',
    showStatus: true,
    badgeContent: 5,
    badgeColor: '#ef4444',
    badgePosition: 'top-right'
  },
  parameters: {
    docs: {
      description: {
        story: `
An interactive playground. Tweak:
- preset.size: xs | sm | md | lg | xl | xxl | number | custom string
- preset.shape: circle | square | rounded | hex
- preset.status + showStatus
- variant (visual style)
- badge props (content/color/position)
- statusColor (when status = custom)
        `
      }
    }
  }
};

/* 11. Click Event Demo */
export const ClickEvent: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="text-align:center;">
        <aui-predefined-avatar
          [preset]="{ initials:'CL', size:'lg', shape:'circle' }"
          variant="soft"
          (clicked)="clicked($event)">
        </aui-predefined-avatar>
        <p style="margin-top:12px;font:13px/1.3 system-ui;color:#475569;">
          Click the avatar & inspect the "Actions" panel.
        </p>
      </div>
    `
  }),
  args: {
    variant: "inverted"
  }
};