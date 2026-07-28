import { getIcon } from '../icons.js';
import { store } from '../data.js';

/**
 * Render the top navbar component
 * @param {string} pageTitle
 * @returns {string} HTML string
 */
export function renderNavbar(pageTitle = 'Dashboard') {
  const currentUser = store.getProfile();
  const notifications = store.getNotifications();
  const unreadCount = notifications.filter(n => n.unread).length;

  const isDarkMode = document.documentElement.classList.contains('dark');

  return `
    <header id="app-navbar" class="sticky top-0 z-20 h-16 bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 glass-header px-4 lg:px-8 flex items-center justify-between gap-4">
      
      <!-- Left: Mobile Menu Toggle & Title / Breadcrumb -->
      <div class="flex items-center gap-3">
        <button id="open-sidebar-mobile" class="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none">
          ${getIcon('menu', 'w-5 h-5')}
        </button>

        <div class="hidden sm:flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <span class="font-medium text-slate-600 dark:text-slate-400">Admin</span>
          <span class="text-slate-600 dark:text-slate-400">/</span>
          <span class="font-semibold text-slate-900 dark:text-white capitalize">${pageTitle}</span>
        </div>
      </div>

      <!-- Center: Global Search Bar -->
      <div class="flex-1 max-w-md mx-2 hidden md:block">
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            ${getIcon('search', 'w-4 h-4')}
          </div>
          <input type="text" 
                 id="global-search-input"
                 placeholder="Search users, orders, settings... (Press '/' to search)" 
                 class="w-full pl-10 pr-10 py-1.5 text-xs bg-slate-100 dark:bg-slate-800/80 border border-transparent dark:border-slate-700/60 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-blue-500 transition-all">
          <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <kbd class="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-400 bg-slate-200 dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600">
              /
            </kbd>
          </div>
        </div>
      </div>

      <!-- Right Action Icons & User Dropdown -->
      <div class="flex items-center gap-2 sm:gap-3">

        <!-- Dark/Light Theme Toggle Button -->
        <button id="theme-toggle-btn" 
                title="Toggle Dark/Light Mode"
                class="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors relative cursor-pointer">
          <span id="theme-icon-container">
            ${isDarkMode ? getIcon('sun', 'w-5 h-5 text-amber-400') : getIcon('moon', 'w-5 h-5')}
          </span>
        </button>

        <!-- Notifications Dropdown Button -->
        <div class="relative">
          <button id="notifications-dropdown-btn" 
                  title="Notifications"
                  class="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors relative cursor-pointer">
            ${getIcon('bell', 'w-5 h-5')}
            ${unreadCount > 0 ? `
              <span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse-subtle"></span>
            ` : ''}
          </button>

          <!-- Notifications Popover Card -->
          <div id="notifications-popover" 
               class="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 hidden transition-all">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <h3 class="font-semibold text-sm text-slate-900 dark:text-white">Notifications</h3>
                ${unreadCount > 0 ? `<span class="px-2 py-0.5 text-[11px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded-full">${unreadCount} new</span>` : ''}
              </div>
              <button id="mark-all-read-btn" class="text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer">
                Mark all read
              </button>
            </div>

            <!-- List of notifications -->
            <div class="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60" id="notifications-list-container">
              ${notifications.length === 0 ? `
                <div class="p-8 text-center text-xs text-slate-600 dark:text-slate-400">
                  No notifications
                </div>
              ` : notifications.map(notif => `
                <div class="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex gap-3 ${notif.unread ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''}">
                  <div class="p-2 rounded-lg flex-shrink-0 ${
                    notif.type === 'warning' ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400' :
                    notif.type === 'success' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400' :
                    'bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
                  }">
                    ${getIcon(notif.type === 'warning' ? 'shield' : notif.type === 'success' ? 'check' : 'bell', 'w-4 h-4')}
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between">
                      <p class="text-xs font-semibold text-slate-900 dark:text-white truncate">${notif.title}</p>
                      <span class="text-[10px] text-slate-600 dark:text-slate-400 ml-1 flex-shrink-0">${notif.time}</span>
                    </div>
                    <p class="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2">${notif.message}</p>
                  </div>
                </div>
              `).join('')}
            </div>
            
            <div class="p-2.5 border-t border-slate-100 dark:border-slate-800 text-center">
              <a href="#settings" class="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                Configure Notification Preferences &rarr;
              </a>
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

        <!-- User Profile Dropdown Menu Button -->
        <div class="relative">
          <button id="user-menu-btn" class="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none cursor-pointer">
            <img src="${currentUser.avatar}" alt="${currentUser.name}" class="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/20">
            <span class="hidden md:inline-block text-xs font-semibold text-slate-700 dark:text-slate-200">${currentUser.name}</span>
            ${getIcon('chevron-down', 'w-3.5 h-3.5 text-slate-400')}
          </button>

          <!-- User Menu Popover -->
          <div id="user-menu-popover" class="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 hidden p-1">
            <div class="p-3 border-b border-slate-100 dark:border-slate-800">
              <p class="text-xs font-bold text-slate-900 dark:text-white">${currentUser.name}</p>
              <p class="text-[11px] text-slate-600 dark:text-slate-400 truncate">${currentUser.email}</p>
            </div>
            <div class="py-1">
              <a href="#profile" class="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
                ${getIcon('user', 'w-4 h-4')} View Profile
              </a>
              <a href="#settings" class="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
                ${getIcon('settings', 'w-4 h-4')} Account Settings
              </a>
            </div>
            <div class="pt-1 border-t border-slate-100 dark:border-slate-800">
              <a href="#login" class="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl">
                ${getIcon('log-out', 'w-4 h-4')} Sign Out
              </a>
            </div>
          </div>
        </div>

      </div>
    </header>
  `;
}
