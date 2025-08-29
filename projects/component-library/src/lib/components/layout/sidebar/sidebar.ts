import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { SidebarColorScheme, SidebarConfig, SidebarMenuItem } from '../../../models/sidebar';
import { RouterModule } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

const SIDEBAR_THEMES: any = {
  minimalist: {
    light: {
      background: "#FFFFFF",
      text: "#000000",
      secondaryText: "#444444",
      divider: "#E0E0E0",
      accent: "#A8DADC"
    },
    dark: {
      background: "#121212",
      text: "#E0E0E0",
      secondaryText: "#B0B0B0",
      divider: "#444444",
      accent: "#B39CD0"
    }
  },
  creative: {
    light: {
      background: "#FFFFFF",
      text: "#000000",
      secondaryText: "#F2F0EA",
      divider: "#A8D5E3",
      accent: "#FF78AC"
    },
    dark: {
      background: "#0D0D0D",
      text: "#FFFFFF",
      secondaryText: "#1E90FF",
      divider: "#00FF85",
      accent: "#FF0099"
    }
  },
  corporate: {
    light: {
      background: "#FFFFFF",
      text: "#00246B",
      secondaryText: "#004D61",
      divider: "#CADCFC",
      accent: "#B6C199"
    },
    dark: {
      background: "#1A1A1A",
      text: "#F0F0F0",
      secondaryText: "#004D61",
      divider: "#3E5641",
      accent: "#822659"
    }
  },
  media: {
    light: {
      background: "#C4DFE6",
      text: "#484B6A",
      secondaryText: "#66A5AD",
      divider: "#F9D5B3",
      accent: "#FFF2D7"
    },
    dark: {
      background: "#181818",
      text: "#F7F7F7",
      secondaryText: "#FF5722",
      divider: "#673AB7",
      accent: "#FFEB3B"
    }
  },
  blog: {
    light: {
      background: "#FFFFFF",
      text: "#484B6A",
      secondaryText: "#D2D3DB",
      divider: "#FCEED1",
      accent: "#7D3CFF"
    },
    dark: {
      background: "#1B3A57",
      text: "#F0F0F0",
      secondaryText: "#2C3E50",
      divider: "#A4C8E1",
      accent: "#7D3CFF"
    }
  }
};
@Component({
  selector: 'aui-sidebar',
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, MatIcon]
})
export class GenericSidebar implements OnInit {
  @Input() config!: SidebarConfig;
  @Input() menu!: SidebarMenuItem[];
  @Input() user: any;
  @Input() isLoadingMenu: boolean = false;

  collapsed: boolean = false;
  themeMode: 'light' | 'dark' = 'light';
  showThemeSwitcher = true;
  menuItems: SidebarMenuItem[] = [];

  async ngOnInit() {
    this.collapsed = this.config.collapsed;
    this.themeMode = this.config.themeMode || 'light';
    this.applyTheme();

    // 1. Loader for async menu (menuLoader)
    if (typeof this.config.menuLoader === 'function') {
      try {
        const loadedMenu = await this.config.menuLoader();
        // If the menu from props exists, merge or append; otherwise, use loaded
        this.menuItems = [...(this.menu || []), ...(loadedMenu || [])];
      } catch (err) {
        this.menuItems = this.menu || [];
      }
    } else {
      this.menuItems = this.menu || [];
    }

    // 2. Role-based menu (roleBasedMenu)
    if (typeof this.config.roleBasedMenu === 'function' && this.user?.role) {
      const roleMenu = this.config.roleBasedMenu(this.user.role);
      this.menuItems = [...this.menuItems, ...(roleMenu || [])];
    }
  }
  switchThemeMode(mode: string) {
    if (mode !== 'light' && mode !== 'dark') return;
    this.themeMode = mode;
    this.config.themeMode = mode;
    this.applyTheme();
  }

  private getCustomColorScheme(mode: 'light' | 'dark'): SidebarColorScheme | undefined {
    const scheme = this.config.colorScheme;
    if (scheme && typeof scheme === 'object' && 'light' in scheme && 'dark' in scheme) {
      // Dual mode color scheme
      return (scheme as { light: SidebarColorScheme; dark: SidebarColorScheme })[mode];
    } else if (scheme && typeof scheme === 'object') {
      // Single color scheme
      return scheme as SidebarColorScheme;
    }
    return undefined;
  }

  applyTheme() {
    const preset = this.config.themePreset || 'minimalist';
    const mode = this.themeMode;

    if (preset === 'custom' && this.config.colorScheme) {
      // Support both dual-mode and single colorScheme
      const cs = this.getCustomColorScheme(mode);
      document.documentElement.style.setProperty('--sidebar-bg', cs?.background || '#fff');
      document.documentElement.style.setProperty('--sidebar-text', cs?.text || '#222');
      document.documentElement.style.setProperty('--sidebar-secondary', cs?.secondary || '#424242');
      document.documentElement.style.setProperty('--sidebar-divider', cs?.secondary || '#424242');
      document.documentElement.style.setProperty('--sidebar-accent', cs?.primary || '#000');
      // Optionally also support hover/active as needed in your CSS
      document.documentElement.style.setProperty('--sidebar-hover', cs?.hover || '#f5f5f5');
      document.documentElement.style.setProperty('--sidebar-active', cs?.active || '#e3f2fd');
    } else if (SIDEBAR_THEMES[preset] && SIDEBAR_THEMES[preset][mode]) {
      const palette = SIDEBAR_THEMES[preset][mode];
      document.documentElement.style.setProperty('--sidebar-bg', palette.background);
      document.documentElement.style.setProperty('--sidebar-text', palette.text);
      document.documentElement.style.setProperty('--sidebar-secondary', palette.secondaryText);
      document.documentElement.style.setProperty('--sidebar-divider', palette.divider);
      document.documentElement.style.setProperty('--sidebar-accent', palette.accent);
      // Add defaults for hover/active if desired
      document.documentElement.style.setProperty('--sidebar-hover', '#f5f5f5');
      document.documentElement.style.setProperty('--sidebar-active', '#e3f2fd');
    }
  }

  filterTruthy(classes: (string | undefined | null | false)[]): string[] {
    return classes.filter(c => !!c) as string[];
  }
  toggleCollapse() {
    this.collapsed = !this.collapsed;
    if (this.config.rememberState) {
      window.localStorage.setItem('sidebar-collapsed', this.collapsed ? '1' : '0');
    }
  }
  toggleDropdown(item: SidebarMenuItem) {
    item.expanded = !item.expanded;
  }
  handleLinkClick(item: SidebarMenuItem, event: MouseEvent) {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    if (item.onClick) {
      item.onClick(item);
      event.preventDefault();
    }
    // For external links, let browser handle if no onClick
    // For routerLink, Angular handles navigation
  }

  canShow(item: SidebarMenuItem): boolean {
    if (typeof item.show === 'function') {
      return item.show(this.user);
    }
    if (typeof item.show === 'boolean') {
      return item.show;
    }
    if (item.role && this.user?.role) {
      return item.role.includes(this.user.role);
    }
    return true;
  }

  getLinkClass(item: SidebarMenuItem): any {
    return {
      active: !!item.active,
      disabled: !!item.disabled,
      [item.customClass || '']: !!item.customClass
    };
  }
  // 3. Custom renderer for menu items
  customRender(item: SidebarMenuItem): any {
    if (typeof this.config.customRenderer === 'function') {
      return this.config.customRenderer(item);
    }
    return null;
  }
}