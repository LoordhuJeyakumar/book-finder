/**
 * Main Entry Point
 * Initializes the application
 * @module main
 */

import { App } from './app.js';
import { initTheme, setupThemeToggle } from './utils/theme.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  console.log('Book Finder app initializing...');
  
  // Initialize theme
  initTheme();
  setupThemeToggle();
  
  // Initialize app
  const app = new App();
  window.app = app; // Make globally available
  
  console.log('Book Finder app initialized successfully!');
});
