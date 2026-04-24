/* =============================================
   SHARED UTILITIES
   Navbar, Toast, Modal, Helpers
   ============================================= */

// --- Navbar active link ---
(function () {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (href === '/projects' && path.startsWith('/projects'))) {
      link.classList.add('active');
    }
  });

  // Hamburger toggle
  const ham = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (ham && navLinks) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        ham.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }
})();

// --- Toast notifications ---
const Toast = (() => {
  let container = null;

  function getContainer() {
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  function show(message, type = 'info', duration = 3500) {
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span class="toast-msg">${message}</span>
    `;
    getContainer().appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      toast.addEventListener('animationend', () => toast.remove());
    }, duration);
  }

  return { show };
})();

// --- Modal ---
const Modal = (() => {
  let overlay = null;
  let confirmCallback = null;

  function build() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-icon">🗑️</div>
        <h3 class="modal-title">Delete Project?</h3>
        <p class="modal-text" id="modal-text">This action cannot be undone.</p>
        <div class="modal-actions">
          <button class="btn btn-secondary" id="modal-cancel">Cancel</button>
          <button class="btn btn-danger" id="modal-confirm">Delete</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    overlay.querySelector('#modal-cancel').addEventListener('click', close);
    overlay.querySelector('#modal-confirm').addEventListener('click', () => {
      if (typeof confirmCallback === 'function') confirmCallback();
      close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });
  }

  function open(title, onConfirm) {
    build();
    if (title) overlay.querySelector('#modal-text').textContent = `"${title}" will be permanently deleted.`;
    confirmCallback = onConfirm;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
    confirmCallback = null;
  }

  return { open };
})();

// --- Format date ---
function formatDate(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// --- Get initials ---
function getInitials(name) {
  return (name || '?')
    .split(' ')
    .slice(0, 2)
    .map(n => n[0]?.toUpperCase())
    .join('');
}

// --- Escape HTML ---
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}
