import { useTheme } from '../contexts/ThemeContext.jsx';

export default function ThemeToggle({ compact = false }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      className={`theme-toggle${compact ? ' theme-toggle--compact' : ''}`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span className="theme-toggle__track">
        <span className={`theme-toggle__thumb${isDark ? '' : ' is-light'}`} />
      </span>
      <span className="theme-toggle__icons" aria-hidden="true">
        <span className={isDark ? 'is-active' : ''}>☾</span>
        <span className={!isDark ? 'is-active' : ''}>☀</span>
      </span>
    </button>
  );
}
