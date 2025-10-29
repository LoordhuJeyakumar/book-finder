/**
 * Theme Toggle Utility
 * Handles dark/light theme switching
 * @module theme
 */

const THEME_KEY = 'bookFinder_theme';
const THEME_DARK = 'dark';
const THEME_LIGHT = 'light';

/**
 * Initialize theme
 */
export function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? THEME_DARK : THEME_LIGHT);
  
  setTheme(theme);
  updateThemeToggleIcon(theme);
}

/**
 * Set theme
 * @param {string} theme - Theme to set
 */
export function setTheme(theme) {
  document.body.classList.remove('dark-theme', 'light-theme');
  document.body.classList.add(`${theme}-theme`);
  localStorage.setItem(THEME_KEY, theme);
  updateThemeToggleIcon(theme);
}

/**
 * Toggle theme
 */
export function toggleTheme() {
  const currentTheme = document.body.classList.contains('dark-theme') 
    ? THEME_DARK 
    : THEME_LIGHT;
  
  const newTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
  setTheme(newTheme);
}

/**
 * Update theme toggle icon
 * @param {string} theme - Current theme
 */
function updateThemeToggleIcon(theme) {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  
  toggle.textContent = theme === THEME_DARK ? '☀️' : '🌙';
  toggle.setAttribute('aria-label', theme === THEME_DARK 
    ? 'Switch to light mode' 
    : 'Switch to dark mode'
  );
}

/**
 * Setup theme toggle button
 */
export function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  
  toggle.addEventListener('click', () => {
    toggleTheme();
  });
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) {
      setTheme(e.matches ? THEME_DARK : THEME_LIGHT);
    }
  });
}

/**
 * Get current theme
 * @returns {string} Current theme
 */
export function getCurrentTheme() {
  return document.body.classList.contains('dark-theme') ? THEME_DARK : THEME_LIGHT;
}
