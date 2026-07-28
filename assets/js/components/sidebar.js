import { getIcon } from '../icons.js';
import { store } from '../data.js';

/**
 * Render the main responsive sidebar component
 * @param {string} activeRoute - '#dashboard', '#users', '#profile', '#settings'
 * @returns {string} HTML string
 */
export function renderSidebar(activeRoute = '#dashboard') {
  const currentUser = store.getProfile();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', route: '#dashboard', icon: 'home' },
    { id: 'users', label: 'Users', route: '#users', icon: 'users' },
    { id: 'profile', label: 'Profile', route: '#profile', icon: 'user' },
    { id: 'settings', label: 'Settings', route: '#settings', icon: 'settings' }
  ];

  const navListHtml = navItems.map(item => {
    const isActive = activeRoute === item.route || (activeRoute === '' && item.route === '#dashboard');
    const activeClasses = isActive
      ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-500/20 dark:bg-blue-600 dark:text-white'
      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100 font-medium';

    return `
      <a href="${item.route}" 
         class="sidebar-nav-link flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 ${activeClasses}">
        ${getIcon(item.icon, 'w-5 h-5 flex-shrink-0')}
        <span class="text-sm tracking-wide">${item.label}</span>
      </a>
    `;
  }).join('');

  return `
    <aside id="app-sidebar" 
           class="fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out -translate-x-full lg:translate-x-0">
      
      <!-- Top Brand Header -->
      <div class="px-6 py-5 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
        <a href="#dashboard" class="flex items-center gap-3 group">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
            ${getIcon('shield', 'w-5 h-5')}
          </div>
          <div class="flex flex-col">
            <span class="font-bold text-slate-900 dark:text-white tracking-tight text-base leading-tight">NexusAdmin</span>
            <span class="text-[11px] text-slate-600 dark:text-slate-400 font-medium">Enterprise v2.4</span>
          </div>
        </a>

        <!-- Mobile Close Drawer Button -->
        <button id="close-sidebar-mobile" class="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
          ${getIcon('x', 'w-5 h-5')}
        </button>
      </div>

      <!-- Navigation Menu -->
      <div class="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        <div class="px-3 mb-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
          Main Navigation
        </div>
        <nav class="space-y-1.5">
          ${navListHtml}
        </nav>

        <div class="pt-6 px-3 mb-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
          Authentication
        </div>
        <nav class="space-y-1.5">
          <a href="#login" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100 text-sm font-medium transition-all">
            ${getIcon('log-in', 'w-5 h-5')}
            <span>Login Page</span>
          </a>
          <a href="#signup" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100 text-sm font-medium transition-all">
            ${getIcon('user-plus', 'w-5 h-5')}
            <span>Signup Page</span>
          </a>
        </nav>
      </div>

      <!-- Bottom User Profile Card -->
      <div class="p-4 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50">
        <div class="flex items-center justify-between gap-3 p-2 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 shadow-xs">
          <a href="#profile" class="flex items-center gap-3 min-w-0 flex-1 hover:opacity-80 transition-opacity">
            <img src="${currentUser.avatar}" alt="${currentUser.name}" class="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/20">
            <div class="min-w-0 flex-1">
              <p class="text-xs font-semibold text-slate-900 dark:text-white truncate">${currentUser.name}</p>
              <p class="text-[11px] text-slate-600 dark:text-slate-400 truncate">${currentUser.role}</p>
            </div>
          </a>
          <a href="#login" title="Logout" class="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors">
            ${getIcon('log-out', 'w-4 h-4')}
          </a>
        </div>
      </div>
    </aside>

    <!-- Backdrop overlay for mobile drawer -->
    <div id="sidebar-backdrop" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30 hidden lg:hidden transition-opacity"></div>
  `;
}
