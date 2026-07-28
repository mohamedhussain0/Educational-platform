import { renderSidebar } from './components/sidebar.js';
import { renderNavbar } from './components/navbar.js';
import { renderUserFormModal, renderDeleteConfirmModal } from './components/userModal.js';
import { showToast } from './components/toast.js';

import { renderDashboardPage, initDashboardCharts } from './pages/dashboard.js';
import { renderUsersPage, setupUsersPageEvents } from './pages/users.js';
import { renderProfilePage } from './pages/profile.js';
import { renderSettingsPage } from './pages/settings.js';
import { renderLoginPage, setupLoginPageEvents } from './pages/login.js';
import { renderSignupPage, setupSignupPageEvents } from './pages/signup.js';

import { store } from './data.js';
import { createUser, updateUser, deleteUser, updateProfile, changePassword } from './api.js';

class App {
  constructor() {
    this.appElement = document.getElementById('app');
    this.modalContainer = document.getElementById('modal-container');
    
    // Bind hash change listener
    window.addEventListener('hashchange', () => this.handleRoute());
    
    // Initialize Theme
    this.initTheme();

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        const searchInput = document.getElementById('global-search-input') || document.getElementById('users-search-input');
        if (searchInput) {
          e.preventDefault();
          searchInput.focus();
        }
      }
    });

    // Global click listener to close popovers on outside click
    document.addEventListener('click', (e) => {
      this.handleOutsideClicks(e);
    });
  }

  initTheme() {
    const savedTheme = localStorage.getItem('theme_mode') || store.getSettings().theme.mode || 'light';
    if (savedTheme === 'dark' || (savedTheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    const newMode = isDark ? 'dark' : 'light';
    localStorage.setItem('theme_mode', newMode);
    store.updateSettings('theme', { mode: newMode });
    
    showToast(`Switched to ${newMode} mode`, 'info');

    // If on dashboard, re-render charts to update axis colors
    if (window.location.hash === '#dashboard' || window.location.hash === '') {
      initDashboardCharts();
    }
  }

  handleRoute() {
    const hash = window.location.hash || '#dashboard';

    // Auth pages render standalone without layout
    if (hash === '#login') {
      this.appElement.innerHTML = renderLoginPage();
      setupLoginPageEvents();
      window.scrollTo(0, 0);
      return;
    }

    if (hash === '#signup') {
      this.appElement.innerHTML = renderSignupPage();
      setupSignupPageEvents();
      window.scrollTo(0, 0);
      return;
    }

    // Standard Layout Routes
    let pageContent = '';
    let pageTitle = 'Dashboard';

    switch (hash) {
      case '#users':
        pageTitle = 'Users Directory';
        pageContent = renderUsersPage();
        break;
      case '#profile':
        pageTitle = 'Profile';
        pageContent = renderProfilePage();
        break;
      case '#settings':
        pageTitle = 'Settings';
        pageContent = renderSettingsPage();
        break;
      case '#dashboard':
      default:
        pageTitle = 'Dashboard';
        pageContent = renderDashboardPage();
        break;
    }

    // Assemble Master Shell
    this.appElement.innerHTML = `
      <div class="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex transition-colors">
        ${renderSidebar(hash)}
        
        <div class="flex-1 lg:pl-64 flex flex-col min-w-0 min-h-screen">
          ${renderNavbar(pageTitle)}
          
          <main class="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            ${pageContent}
          </main>
        </div>
      </div>
    `;

    // Initialize Page-Specific Handlers
    this.bindLayoutEvents(hash);
    window.scrollTo(0, 0);
  }

  bindLayoutEvents(currentHash) {
    // 1. Sidebar Toggle Mobile
    const openSidebarBtn = document.getElementById('open-sidebar-mobile');
    const closeSidebarBtn = document.getElementById('close-sidebar-mobile');
    const sidebarEl = document.getElementById('app-sidebar');
    const backdropEl = document.getElementById('sidebar-backdrop');

    const toggleSidebar = (show) => {
      if (sidebarEl && backdropEl) {
        if (show) {
          sidebarEl.classList.remove('-translate-x-full');
          backdropEl.classList.remove('hidden');
        } else {
          sidebarEl.classList.add('-translate-x-full');
          backdropEl.classList.add('hidden');
        }
      }
    };

    if (openSidebarBtn) openSidebarBtn.addEventListener('click', () => toggleSidebar(true));
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', () => toggleSidebar(false));
    if (backdropEl) backdropEl.addEventListener('click', () => toggleSidebar(false));

    // 2. Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }

    // 3. Notifications Popover Toggle
    const notifBtn = document.getElementById('notifications-dropdown-btn');
    const notifPopover = document.getElementById('notifications-popover');
    if (notifBtn && notifPopover) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPopover.classList.toggle('hidden');
        document.getElementById('user-menu-popover')?.classList.add('hidden');
      });
    }

    const markReadBtn = document.getElementById('mark-all-read-btn');
    if (markReadBtn) {
      markReadBtn.addEventListener('click', () => {
        store.state.notifications.forEach(n => n.unread = false);
        store.save();
        showToast('All notifications marked as read', 'info');
        this.handleRoute(); // Refresh UI
      });
    }

    // 4. User Menu Popover Toggle
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userMenuPopover = document.getElementById('user-menu-popover');
    if (userMenuBtn && userMenuPopover) {
      userMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userMenuPopover.classList.toggle('hidden');
        document.getElementById('notifications-popover')?.classList.add('hidden');
      });
    }

    // 5. Page-Specific Handlers
    if (currentHash === '#dashboard' || currentHash === '') {
      initDashboardCharts();
      const exportBtn = document.getElementById('download-report-btn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          showToast('Downloading Fiscal Report (PDF)...', 'success');
        });
      }
    } else if (currentHash === '#users') {
      setupUsersPageEvents(() => {
        // Re-render page content dynamically
        const main = document.querySelector('main');
        if (main) main.innerHTML = renderUsersPage();
        this.bindLayoutEvents('#users');
      });

      // Bind Add User Modal Trigger
      const addUserBtn = document.getElementById('add-user-btn');
      if (addUserBtn) {
        addUserBtn.addEventListener('click', () => {
          this.openUserModal(null);
        });
      }

      // Bind Edit / Delete User Triggers (Event Delegation)
      document.querySelectorAll('[data-action="edit-user"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const userId = btn.getAttribute('data-user-id');
          const targetUser = store.getUsers().find(u => u.id === userId);
          if (targetUser) {
            this.openUserModal(targetUser);
          }
        });
      });

      document.querySelectorAll('[data-action="delete-user"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const userId = btn.getAttribute('data-user-id');
          const targetUser = store.getUsers().find(u => u.id === userId);
          if (targetUser) {
            this.openDeleteConfirmModal(targetUser);
          }
        });
      });
    } else if (currentHash === '#profile') {
      this.bindProfilePageEvents();
    } else if (currentHash === '#settings') {
      this.bindSettingsPageEvents();
    }
  }

  handleOutsideClicks(e) {
    const notifBtn = document.getElementById('notifications-dropdown-btn');
    const notifPopover = document.getElementById('notifications-popover');
    if (notifPopover && !notifPopover.classList.contains('hidden')) {
      if (!notifPopover.contains(e.target) && !notifBtn?.contains(e.target)) {
        notifPopover.classList.add('hidden');
      }
    }

    const userMenuBtn = document.getElementById('user-menu-btn');
    const userMenuPopover = document.getElementById('user-menu-popover');
    if (userMenuPopover && !userMenuPopover.classList.contains('hidden')) {
      if (!userMenuPopover.contains(e.target) && !userMenuBtn?.contains(e.target)) {
        userMenuPopover.classList.add('hidden');
      }
    }
  }

  openUserModal(user = null) {
    if (!this.modalContainer) return;
    this.modalContainer.innerHTML = renderUserFormModal(user);

    const closeModal = () => {
      this.modalContainer.innerHTML = '';
    };

    document.getElementById('close-user-modal-btn')?.addEventListener('click', closeModal);
    document.getElementById('cancel-user-modal-btn')?.addEventListener('click', closeModal);

    const form = document.getElementById('user-modal-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userId = document.getElementById('form-user-id').value;
        const name = document.getElementById('form-user-name').value;
        const email = document.getElementById('form-user-email').value;
        const role = document.getElementById('form-user-role').value;
        const status = document.getElementById('form-user-status').value;
        const location = document.getElementById('form-user-location').value;

        if (userId) {
          // Update User
          store.updateUser(userId, { name, email, role, status, location });
          await updateUser(userId, { name, email, role, status, location });
          showToast(`Updated user details for ${name}`, 'success');
        } else {
          // Create User
          const newUser = store.addUser({ name, email, role, status, location });
          await createUser(newUser);
          showToast(`Added new user ${name}`, 'success');
        }

        closeModal();
        this.handleRoute(); // Refresh Users table
      });
    }
  }

  openDeleteConfirmModal(user) {
    if (!this.modalContainer) return;
    this.modalContainer.innerHTML = renderDeleteConfirmModal(user);

    const closeModal = () => {
      this.modalContainer.innerHTML = '';
    };

    document.getElementById('cancel-delete-btn')?.addEventListener('click', closeModal);
    document.getElementById('confirm-delete-btn')?.addEventListener('click', async (e) => {
      const userId = e.target.getAttribute('data-user-id');
      store.deleteUser(userId);
      await deleteUser(userId);
      showToast(`User account deleted`, 'error');
      closeModal();
      this.handleRoute(); // Refresh Users table
    });
  }

  bindProfilePageEvents() {
    // Avatar file upload preview
    const avatarInput = document.getElementById('avatar-file-input');
    if (avatarInput) {
      avatarInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const preview = document.getElementById('profile-avatar-preview');
            if (preview) preview.src = event.target.result;
            store.updateProfile({ avatar: event.target.result });
            showToast('Avatar updated successfully', 'success');
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // Save Personal Info
    const infoForm = document.getElementById('personal-info-form');
    if (infoForm) {
      infoForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('profile-name-input').value;
        const email = document.getElementById('profile-email-input').value;
        const phone = document.getElementById('profile-phone-input').value;
        const location = document.getElementById('profile-location-input').value;
        const bio = document.getElementById('profile-bio-input').value;

        const updated = { name, email, phone, location, bio };
        store.updateProfile(updated);
        await updateProfile(updated);

        showToast('Profile information saved', 'success');
        this.handleRoute(); // Refresh Header & Profile
      });
    }

    // Change Password Form
    const pwdForm = document.getElementById('change-password-form');
    if (pwdForm) {
      pwdForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const currentPassword = document.getElementById('current-password-input').value;
        const newPassword = document.getElementById('new-password-input').value;
        const confirmPassword = document.getElementById('confirm-password-input').value;

        if (newPassword !== confirmPassword) {
          showToast('New passwords do not match', 'error');
          return;
        }

        await changePassword({ currentPassword, newPassword });
        showToast('Password updated successfully', 'success');
        pwdForm.reset();
      });
    }
  }

  bindSettingsPageEvents() {
    // Theme Mode Radios
    document.querySelectorAll('input[name="theme-mode"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        const mode = e.target.value;
        localStorage.setItem('theme_mode', mode);
        store.updateSettings('theme', { mode });
        this.initTheme();
        showToast(`Theme updated to ${mode} mode`, 'info');
      });
    });

    // Save All Settings Button
    const saveBtn = document.getElementById('save-settings-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const emailAlerts = document.getElementById('notif-email-toggle')?.checked;
        const pushNotifications = document.getElementById('notif-push-toggle')?.checked;
        const securityAlerts = document.getElementById('notif-security-toggle')?.checked;
        const weeklySummary = document.getElementById('notif-weekly-toggle')?.checked;

        const language = document.getElementById('account-language-select')?.value;
        const timezone = document.getElementById('account-timezone-select')?.value;

        store.updateSettings('notifications', { emailAlerts, pushNotifications, securityAlerts, weeklySummary });
        store.updateSettings('account', { language, timezone });

        showToast('System preferences saved successfully', 'success');
      });
    }
  }

  start() {
    this.handleRoute();
  }
}

// Instantiate and launch application
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.start();
});
