export const THEME_STORAGE_KEY = 'dev-dashboard-theme'

export const themes = {
  dark: {
    name: 'dark',
    colors: {
      bg: '#080912',
      panel: '#10111b',
      panelSoft: '#191b28',
      text: '#f6f7fb',
      muted: '#9aa0ad',
      border: '#252839',
      accent: '#7c74ff',
      accentStrong: '#8b84ff',
      success: '#3ed163',
      warning: '#f0bd33',
      danger: '#ff5c7c',
    },
    shadow: '0 22px 70px rgba(0, 0, 0, 0.42)',
  },
  light: {
    name: 'light',
    colors: {
      bg: '#f6f7fb',
      panel: '#ffffff',
      panelSoft: '#eef0f7',
      text: '#171923',
      muted: '#697080',
      border: '#dfe3ee',
      accent: '#746cff',
      accentStrong: '#5d54ee',
      success: '#25b95f',
      warning: '#d69a00',
      danger: '#d9304f',
    },
    shadow: '0 20px 60px rgba(24, 28, 43, 0.12)',
  },
}

export const radius = {
  sm: '6px',
  md: '8px',
  lg: '12px',
  pill: '999px',
}

export const spacing = {
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
}

export function applyTheme(themeName) {
  const selectedTheme = themes[themeName] ?? themes.dark
  const root = document.documentElement

  root.dataset.theme = selectedTheme.name
  root.style.setProperty('--bg', selectedTheme.colors.bg)
  root.style.setProperty('--panel', selectedTheme.colors.panel)
  root.style.setProperty('--panel-soft', selectedTheme.colors.panelSoft)
  root.style.setProperty('--text', selectedTheme.colors.text)
  root.style.setProperty('--muted', selectedTheme.colors.muted)
  root.style.setProperty('--border', selectedTheme.colors.border)
  root.style.setProperty('--accent', selectedTheme.colors.accent)
  root.style.setProperty('--accent-strong', selectedTheme.colors.accentStrong)
  root.style.setProperty('--green', selectedTheme.colors.success)
  root.style.setProperty('--amber', selectedTheme.colors.warning)
  root.style.setProperty('--danger', selectedTheme.colors.danger)
  root.style.setProperty('--shadow', selectedTheme.shadow)
}
