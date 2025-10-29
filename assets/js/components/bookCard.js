/**
 * Book Card Component
 * Creates and renders book cards
 * @module bookCard
 */

import { BOOK_CARD_ACTIONS } from '../utils/constants.js';
import { truncateText } from '../utils/helpers.js';

export class BookCard {
  constructor(book, options = {}) {
    this.book = book;
    this.options = {
      showAddButton: true,
      showCopyButton: true,
      showEditButton: false,
      showDeleteButton: false,
      showNotesButton: false,
      isInLibrary: false,
      ...options
    };
  }

  /**
   * Render book card
   * @returns {HTMLElement} Card element
   */
  render() {
    const card = document.createElement('article');
    card.className = 'book-card';
    card.setAttribute('data-book-id', this.book.id);
    
    card.innerHTML = this.template();
    return card;
  }

  /**
   * Get card HTML template
   * @returns {string} HTML string
   */
  template() {
    return `
      <div class="book-card__cover">
        <img 
          src="${this.book.coverUrl}" 
          alt="${this.book.title}" 
          loading="lazy"
          onerror="this.src='/assets/images/no-cover.png'"
        >
      </div>
      <div class="book-card__content">
        <h3 class="book-card__title">${this.book.title}</h3>
        <p class="book-card__author">${this.book.author}</p>
        ${this.book.publishYear ? `<p class="book-card__year">${this.book.publishYear}</p>` : ''}
        ${this.book.notes ? `<div class="book-card__notes">${truncateText(this.book.notes, 100)}</div>` : ''}
      </div>
      <div class="book-card__actions">
        ${this.renderButtons()}
      </div>
    `;
  }

  /**
   * Render action buttons
   * @returns {string} HTML string
   */
  renderButtons() {
    let buttons = '';

    if (this.options.showAddButton && !this.options.isInLibrary) {
      buttons += `<button 
        class="btn btn--primary book-card__action-btn" 
        data-action="${BOOK_CARD_ACTIONS.ADD}"
        aria-label="Add ${this.book.title} to library"
      >
        Add to Library
      </button>`;
    }

    if (this.options.showCopyButton) {
      buttons += `<button 
        class="btn btn--secondary book-card__action-btn" 
        data-action="${BOOK_CARD_ACTIONS.COPY}"
        aria-label="Copy details for ${this.book.title}"
      >
        Copy Details
      </button>`;
    }

    if (this.options.showEditButton) {
      buttons += `<button 
        class="btn btn--ghost book-card__action-btn" 
        data-action="${BOOK_CARD_ACTIONS.EDIT}"
        aria-label="Edit ${this.book.title}"
      >
        Edit
      </button>`;
    }

    if (this.options.showDeleteButton) {
      buttons += `<button 
        class="btn btn--ghost book-card__action-btn" 
        data-action="${BOOK_CARD_ACTIONS.DELETE}"
        aria-label="Delete ${this.book.title}"
      >
        Delete
      </button>`;
    }

    if (this.options.showNotesButton) {
      buttons += `<button 
        class="btn btn--ghost book-card__action-btn" 
        data-action="${BOOK_CARD_ACTIONS.NOTES}"
        aria-label="View notes for ${this.book.title}"
      >
        ${this.book.notes ? '📝' : '✏️'} Notes
      </button>`;
    }

    return buttons;
  }
}

/**
 * Create book card from data
 * @param {Object} bookData - Book data
 * @param {Object} options - Card options
 * @returns {HTMLElement} Card element
 */
export function createBookCard(bookData, options = {}) {
  const card = new BookCard(bookData, options);
  return card.render();
}
