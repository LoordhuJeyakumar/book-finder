/**
 * Toast Notification Component
 * Displays temporary notifications
 * @module toast
 */

import { createElement } from '../utils/dom.js';
import { CONFIG, TOAST_TYPES } from '../utils/constants.js';

export class ToastManager {
  constructor() {
    this.container = null;
    this.toasts = [];
    this.init();
  }

  /**
   * Initialize toast container
   */
  init() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = createElement('div', { 
        id: 'toast-container',
        className: 'toast-container',
        role: 'region',
        'aria-live': 'polite',
        'aria-atomic': 'true'
      });
      document.body.appendChild(container);
    }
    this.container = container;
  }

  /**
   * Show toast notification
   * @param {string} message - Toast message
   * @param {string} type - Toast type (success, error, info, warning)
   * @param {number} duration - Display duration in ms
   */
  show(message, type = TOAST_TYPES.INFO, duration = CONFIG.TOAST_DURATION) {
    const toast = this.createToast(message, type);
    this.container.appendChild(toast);
    this.toasts.push(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.style.animation = 'slideInRight 0.3s ease forwards';
    });

    // Auto remove
    setTimeout(() => {
      this.remove(toast);
    }, duration);

    return toast;
  }

  /**
   * Create toast element
   * @param {string} message - Toast message
   * @param {string} type - Toast type
   * @returns {HTMLElement} Toast element
   */
  createToast(message, type) {
    const toast = createElement('div', {
      className: `toast toast--${type}`,
      role: 'alert',
      'aria-live': 'polite',
      'aria-atomic': 'true'
    });

    const icon = this.getIcon(type);
    const title = this.getTitle(type);

    toast.innerHTML = `
      <span class="toast__icon" aria-hidden="true">${icon}</span>
      <div class="toast__content">
        <p class="toast__message">${title}</p>
        <p class="toast__description">${message}</p>
      </div>
      <button 
        class="toast__close" 
        aria-label="Close notification"
        onclick="this.closest('.toast').remove()"
      >&times;</button>
    `;

    // Add click handler for close button
    const closeBtn = toast.querySelector('.toast__close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.remove(toast));
    }

    return toast;
  }

  /**
   * Get icon for toast type
   * @param {string} type - Toast type
   * @returns {string} Icon emoji
   */
  getIcon(type) {
    const icons = {
      [TOAST_TYPES.SUCCESS]: '✅',
      [TOAST_TYPES.ERROR]: '❌',
      [TOAST_TYPES.INFO]: 'ℹ️',
      [TOAST_TYPES.WARNING]: '⚠️'
    };
    return icons[type] || 'ℹ️';
  }

  /**
   * Get title for toast type
   * @param {string} type - Toast type
   * @returns {string} Title
   */
  getTitle(type) {
    const titles = {
      [TOAST_TYPES.SUCCESS]: 'Success',
      [TOAST_TYPES.ERROR]: 'Error',
      [TOAST_TYPES.INFO]: 'Info',
      [TOAST_TYPES.WARNING]: 'Warning'
    };
    return titles[type] || 'Info';
  }

  /**
   * Remove toast
   * @param {HTMLElement} toast - Toast element
   */
  remove(toast) {
    toast.style.animation = 'slideOutRight 0.3s ease forwards';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
        this.toasts = this.toasts.filter(t => t !== toast);
      }
    }, 300);
  }

  /**
   * Clear all toasts
   */
  clear() {
    this.toasts.forEach(toast => this.remove(toast));
  }
}

// Create global instance
const toastManager = new ToastManager();

/**
 * Show toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type
 * @param {number} duration - Duration
 */
export function showToast(message, type = TOAST_TYPES.INFO, duration) {
  return toastManager.show(message, type, duration);
}

/**
 * Show success toast
 * @param {string} message - Toast message
 */
export function showSuccess(message) {
  return showToast(message, TOAST_TYPES.SUCCESS);
}

/**
 * Show error toast
 * @param {string} message - Toast message
 */
export function showError(message) {
  return showToast(message, TOAST_TYPES.ERROR);
}

/**
 * Show info toast
 * @param {string} message - Toast message
 */
export function showInfo(message) {
  return showToast(message, TOAST_TYPES.INFO);
}