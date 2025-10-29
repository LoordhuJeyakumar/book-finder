/**
 * DOM Utility Functions
 * @module dom
 */

/**
 * Get element by ID
 * @param {string} id - Element ID
 * @returns {HTMLElement} DOM element
 */
export function getElement(id) {
  return document.getElementById(id);
}

/**
 * Get elements by selector
 * @param {string} selector - CSS selector
 * @param {Element} parent - Parent element (optional)
 * @returns {NodeList} Node list
 */
export function getElements(selector, parent = document) {
  return parent.querySelectorAll(selector);
}

/**
 * Create element with attributes
 * @param {string} tag - HTML tag name
 * @param {Object} attributes - Element attributes
 * @param {string} text - Text content
 * @returns {HTMLElement} Created element
 */
export function createElement(tag, attributes = {}, text = '') {
  const element = document.createElement(tag);
  
  Object.entries(attributes).forEach(([key, value]) => {
    if (key === 'className') {
      element.className = value;
    } else if (key === 'data') {
      Object.entries(value).forEach(([dataKey, dataValue]) => {
        element.dataset[dataKey] = dataValue;
      });
    } else {
      element.setAttribute(key, value);
    }
  });
  
  if (text) {
    element.textContent = text;
  }
  
  return element;
}

/**
 * Add class to element
 * @param {HTMLElement} element - DOM element
 * @param {string} className - Class name
 */
export function addClass(element, className) {
  element.classList.add(className);
}

/**
 * Remove class from element
 * @param {HTMLElement} element - DOM element
 * @param {string} className - Class name
 */
export function removeClass(element, className) {
  element.classList.remove(className);
}

/**
 * Toggle class on element
 * @param {HTMLElement} element - DOM element
 * @param {string} className - Class name
 */
export function toggleClass(element, className) {
  element.classList.toggle(className);
}

/**
 * Check if element has class
 * @param {HTMLElement} element - DOM element
 * @param {string} className - Class name
 * @returns {boolean} True if has class
 */
export function hasClass(element, className) {
  return element.classList.contains(className);
}

/**
 * Show element
 * @param {HTMLElement} element - DOM element
 */
export function show(element) {
  element.classList.remove('hidden');
}

/**
 * Hide element
 * @param {HTMLElement} element - DOM element
 */
export function hide(element) {
  element.classList.add('hidden');
}

/**
 * Empty element
 * @param {HTMLElement} element - DOM element
 */
export function empty(element) {
  element.innerHTML = '';
}

/**
 * Append element to parent
 * @param {HTMLElement} parent - Parent element
 * @param {HTMLElement} child - Child element
 */
export function append(parent, child) {
  parent.appendChild(child);
}

/**
 * Remove element
 * @param {HTMLElement} element - DOM element
 */
export function remove(element) {
  element.remove();
}

/**
 * Set text content
 * @param {HTMLElement} element - DOM element
 * @param {string} text - Text content
 */
export function setText(element, text) {
  element.textContent = text;
}

/**
 * Get text content
 * @param {HTMLElement} element - DOM element
 * @returns {string} Text content
 */
export function getText(element) {
  return element.textContent;
}

/**
 * Set innerHTML safely
 * @param {HTMLElement} element - DOM element
 * @param {string} html - HTML content
 */
export function setHTML(element, html) {
  element.innerHTML = html;
}

/**
 * Get innerHTML
 * @param {HTMLElement} element - DOM element
 * @returns {string} HTML content
 */
export function getHTML(element) {
  return element.innerHTML;
}

/**
 * Add event listener
 * @param {HTMLElement} element - DOM element
 * @param {string} event - Event type
 * @param {Function} handler - Event handler
 * @param {Object} options - Event options
 */
export function on(element, event, handler, options) {
  element.addEventListener(event, handler, options);
}

/**
 * Remove event listener
 * @param {HTMLElement} element - DOM element
 * @param {string} event - Event type
 * @param {Function} handler - Event handler
 */
export function off(element, event, handler) {
  element.removeEventListener(event, handler);
}

/**
 * Dispatch custom event
 * @param {HTMLElement} element - DOM element
 * @param {string} eventName - Event name
 * @param {Object} detail - Event detail
 */
export function dispatchEvent(element, eventName, detail = {}) {
  const event = new CustomEvent(eventName, { detail });
  element.dispatchEvent(event);
}
