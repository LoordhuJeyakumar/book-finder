/**
 * Modal Component
 * Handles modal dialogs
 * @module modal
 */

import { createElement, on, off } from '../utils/dom.js';

export class Modal {
  constructor() {
    this.overlay = null;
    this.modal = null;
    this.isOpen = false;
    this.onClose = null;
  }

  /**
   * Open modal
   * @param {Object} options - Modal options
   */
  open(options = {}) {
    const {
      title = 'Modal',
      content = '',
      footer = '',
      onClose = null
    } = options;

    this.onClose = onClose;

    // Create overlay
    this.overlay = createElement('div', { className: 'modal-overlay' });
    
    // Create modal
    this.modal = createElement('div', { className: 'modal', role: 'dialog', 'aria-labelledby': 'modal-title' });
    
    this.modal.innerHTML = `
      <div class="modal__header">
        <h3 class="modal__title" id="modal-title">${title}</h3>
        <button class="modal__close" aria-label="Close modal">&times;</button>
      </div>
      <div class="modal__body">
        ${content}
      </div>
      ${footer ? `<div class="modal__footer">${footer}</div>` : ''}
    `;

    this.overlay.appendChild(this.modal);
    document.body.appendChild(this.overlay);
    
    this.isOpen = true;
    
    // Add event listeners
    this.attachListeners();
    
    // Focus trap
    this.trapFocus();
    
    // Focus first input if exists
    const firstInput = this.modal.querySelector('input, textarea, button');
    if (firstInput) {
      firstInput.focus();
    }

    // Announce to screen readers
    this.announce(title);
  }

  /**
   * Close modal
   */
  close() {
    if (!this.isOpen) return;

    if (this.onClose) {
      this.onClose();
    }

    if (this.overlay) {
      this.overlay.remove();
    }

    this.isOpen = false;
    this.overlay = null;
    this.modal = null;
    this.onClose = null;
  }

  /**
   * Attach event listeners
   */
  attachListeners() {
    // Close button
    const closeBtn = this.modal.querySelector('.modal__close');
    if (closeBtn) {
      on(closeBtn, 'click', () => this.close());
    }

    // Overlay click
    on(this.overlay, 'click', (e) => {
      if (e.target === this.overlay) {
        this.close();
      }
    });

    // Escape key
    on(document, 'keydown', this.handleEscape.bind(this));
  }

  /**
   * Handle Escape key
   * @param {KeyboardEvent} e - Keyboard event
   */
  handleEscape(e) {
    if (e.key === 'Escape' && this.isOpen) {
      this.close();
      off(document, 'keydown', this.handleEscape);
    }
  }

  /**
   * Trap focus within modal
   */
  trapFocus() {
    const focusableElements = this.modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements.length === 0) return;

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    const handleTab = (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          lastFocusable.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          firstFocusable.focus();
          e.preventDefault();
        }
      }
    };

    on(document, 'keydown', handleTab);
  }

  /**
   * Announce to screen readers
   * @param {string} message - Message to announce
   */
  announce(message) {
    const announcer = document.getElementById('status-announcements');
    if (announcer) {
      announcer.textContent = message;
      setTimeout(() => {
        announcer.textContent = '';
      }, 1000);
    }
  }

  /**
   * Update modal content
   * @param {string} html - HTML content
   */
  updateContent(html) {
    const body = this.modal.querySelector('.modal__body');
    if (body) {
      body.innerHTML = html;
    }
  }
}

/**
 * Create and show modal
 * @param {Object} options - Modal options
 * @returns {Modal} Modal instance
 */
export function showModal(options) {
  const modal = new Modal();
  modal.open(options);
  return modal;
}
