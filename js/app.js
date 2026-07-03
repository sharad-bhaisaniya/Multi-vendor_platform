/**
 * ============================================================
 * app.js — Application Entry Point
 * ============================================================
 *
 * PURPOSE: Bootstraps the entire application on every page load.
 * Runs in this order:
 *   1. Initialize LocalStorage collections
 *   2. Seed demo data (first time only)
 *   3. Apply dark mode preference
 *   4. Update cart count badges
 *   5. Set up global event listeners
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Step 1: Initialize DB collections ─────────────────────
  DB.initDB();

  // ── Step 2: Seed demo data on first visit ─────────────────
  seedDatabase();

  // ── Step 3: Apply dark mode ────────────────────────────────
  const settings = DB.getSettings();
  if (settings.darkMode) {
    document.documentElement.classList.add('dark');
  }

  // ── Step 4: Update cart badge count ───────────────────────
  updateCartBadge();

  // ── Step 5: Update notification badge ─────────────────────
  updateNotifBadge();

  // ── Step 6: Hide loader ────────────────────────────────────
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 300);
  }

  // ── Step 7: Page enter animation ──────────────────────────
  const main = document.querySelector('main') || document.querySelector('.page-content');
  if (main) main.classList.add('page-enter');

});

// ── Update cart badge on all pages ───────────────────────────
function updateCartBadge() {
  const user = Auth.currentUser();
  if (!user) return;
  
  const cartItems = DB.getCart(user.id);
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0);
  
  document.querySelectorAll('.cart-count').forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ── Update notification badge ─────────────────────────────────
function updateNotifBadge() {
  const user = Auth.currentUser();
  if (!user) return;
  
  const count = DB.getUnreadCount(user.id);
  document.querySelectorAll('.notif-count').forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ── Dark mode toggle ──────────────────────────────────────────
function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  DB.saveSettings({ darkMode: isDark });
  
  // Update all toggles on page
  document.querySelectorAll('.dark-toggle').forEach(toggle => {
    toggle.classList.toggle('on', isDark);
  });
}

// ── Toast Notification System ─────────────────────────────────
function showToast(message, type = 'success', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: `<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
    error:   `<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    info:    `<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    warning: `<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

// ── Modal System ──────────────────────────────────────────────
function showModal({ title, body, confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, danger = false }) {
  const existing = document.getElementById('global-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'global-modal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-box p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold text-gray-900">${title}</h3>
        <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600 transition-colors">
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="mb-6 text-gray-600 text-sm leading-relaxed">${body}</div>
      <div class="flex gap-3 justify-end">
        <button onclick="closeModal()" class="btn btn-secondary">${cancelText}</button>
        <button id="modal-confirm-btn" class="btn ${danger ? 'btn-danger' : 'btn-primary'}">${confirmText}</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.querySelector('#modal-confirm-btn').addEventListener('click', () => {
    if (onConfirm) onConfirm();
    closeModal();
  });

  // Close on overlay click
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
}

function closeModal() {
  const modal = document.getElementById('global-modal');
  if (modal) modal.remove();
}

// ── Render pagination controls ────────────────────────────────
function renderPagination(containerId, currentPage, totalPages, onPageChange) {
  const container = document.getElementById(containerId);
  if (!container || totalPages <= 1) {
    if (container) container.innerHTML = '';
    return;
  }

  let btns = '';
  
  // Previous
  btns += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="(${onPageChange.toString()})(${currentPage - 1})">
    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
  </button>`;

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      btns += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="(${onPageChange.toString()})(${i})">${i}</button>`;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      btns += `<span class="page-btn" style="cursor:default;border:none">…</span>`;
    }
  }

  // Next
  btns += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="(${onPageChange.toString()})(${currentPage + 1})">
    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
  </button>`;

  container.innerHTML = `<div class="flex items-center gap-1">${btns}</div>`;
}

// ── Render skeleton loading cards ─────────────────────────────
function renderSkeletonCards(count = 8) {
  return Array.from({ length: count }).map(() => `
    <div class="card p-4">
      <div class="skeleton rounded-xl mb-3" style="aspect-ratio:1"></div>
      <div class="skeleton h-4 mb-2 rounded"></div>
      <div class="skeleton h-4 w-2/3 mb-3 rounded"></div>
      <div class="skeleton h-8 rounded-lg"></div>
    </div>
  `).join('');
}

// ── Export globals ────────────────────────────────────────────
window.updateCartBadge = updateCartBadge;
window.updateNotifBadge = updateNotifBadge;
window.toggleDarkMode = toggleDarkMode;
window.showToast = showToast;
window.showModal = showModal;
window.closeModal = closeModal;
window.renderPagination = renderPagination;
window.renderSkeletonCards = renderSkeletonCards;
