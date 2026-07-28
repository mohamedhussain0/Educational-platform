import { getIcon } from '../icons.js';
import { store } from '../data.js';

/**
 * Render Settings Page HTML
 * @returns {string} HTML string
 */
export function renderSettingsPage() {
  const settings = store.getSettings();
  const currentMode = settings.theme.mode;

  return `
    <div class="space-y-6 max-w-4xl mx-auto">
      
      <!-- Page Header -->
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">System Settings</h1>
        <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">Customize appearance themes, notification preferences, and account defaults</p>
      </div>

      <!-- Settings Sections -->
      <div class="space-y-6">
        
        <!-- 1. Theme & Appearance Settings -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <div class="flex items-center gap-3 mb-4">
            <div class="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
              ${getIcon('sun', 'w-5 h-5')}
            </div>
            <div>
              <h2 class="text-base font-bold text-slate-900 dark:text-white">Theme & Appearance</h2>
              <p class="text-xs text-slate-600 dark:text-slate-400">Select how NexusAdmin looks on your browser</p>
            </div>
          </div>

          <div class="space-y-6 pt-2">
            
            <!-- Mode Radio Selector -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Color Mode</label>
              <div class="grid grid-cols-3 gap-4">
                
                <label class="cursor-pointer">
                  <input type="radio" name="theme-mode" value="light" ${currentMode === 'light' ? 'checked' : ''} class="peer hidden">
                  <div class="p-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 peer-checked:border-blue-600 peer-checked:bg-blue-50/30 dark:peer-checked:bg-blue-950/20 text-center transition-all">
                    <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                      ${getIcon('sun', 'w-4 h-4')}
                    </div>
                    <span class="text-xs font-bold text-slate-900 dark:text-white block">Light Mode</span>
                  </div>
                </label>

                <label class="cursor-pointer">
                  <input type="radio" name="theme-mode" value="dark" ${currentMode === 'dark' ? 'checked' : ''} class="peer hidden">
                  <div class="p-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 peer-checked:border-blue-600 peer-checked:bg-blue-50/30 dark:peer-checked:bg-blue-950/20 text-center transition-all">
                    <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-slate-800 flex items-center justify-center text-amber-400">
                      ${getIcon('moon', 'w-4 h-4')}
                    </div>
                    <span class="text-xs font-bold text-slate-900 dark:text-white block">Dark Mode</span>
                  </div>
                </label>

                <label class="cursor-pointer">
                  <input type="radio" name="theme-mode" value="system" ${currentMode === 'system' ? 'checked' : ''} class="peer hidden">
                  <div class="p-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 peer-checked:border-blue-600 peer-checked:bg-blue-50/30 dark:peer-checked:bg-blue-950/20 text-center transition-all">
                    <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200">
                      ${getIcon('globe', 'w-4 h-4')}
                    </div>
                    <span class="text-xs font-bold text-slate-900 dark:text-white block">System Preference</span>
                  </div>
                </label>

              </div>
            </div>

            <!-- Compact UI Density Toggle -->
            <div class="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <div>
                <p class="text-xs font-semibold text-slate-900 dark:text-white">Compact High-Density Display</p>
                <p class="text-[11px] text-slate-600 dark:text-slate-400">Reduces component padding to fit more table rows</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="compact-density-toggle" ${settings.theme.compactDensity ? 'checked' : ''} class="sr-only peer">
                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

          </div>
        </div>

        <!-- 2. Notification Preferences -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <div class="flex items-center gap-3 mb-4">
            <div class="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400">
              ${getIcon('bell', 'w-5 h-5')}
            </div>
            <div>
              <h2 class="text-base font-bold text-slate-900 dark:text-white">Notification Preferences</h2>
              <p class="text-xs text-slate-600 dark:text-slate-400">Control channels and frequencies for system dispatches</p>
            </div>
          </div>

          <div class="divide-y divide-slate-100 dark:divide-slate-800">
            
            <div class="py-3.5 flex items-center justify-between">
              <div>
                <p class="text-xs font-semibold text-slate-900 dark:text-white">Email Dispatch Alerts</p>
                <p class="text-[11px] text-slate-600 dark:text-slate-400">Receive critical system update notices via email</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="notif-email-toggle" ${settings.notifications.emailAlerts ? 'checked' : ''} class="sr-only peer">
                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div class="py-3.5 flex items-center justify-between">
              <div>
                <p class="text-xs font-semibold text-slate-900 dark:text-white">Browser Push Notifications</p>
                <p class="text-[11px] text-slate-600 dark:text-slate-400">Show desktop popups for real-time order events</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="notif-push-toggle" ${settings.notifications.pushNotifications ? 'checked' : ''} class="sr-only peer">
                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div class="py-3.5 flex items-center justify-between">
              <div>
                <p class="text-xs font-semibold text-slate-900 dark:text-white">Security & Audit Alerts</p>
                <p class="text-[11px] text-slate-600 dark:text-slate-400">Notify immediately on suspicious API authentication spikes</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="notif-security-toggle" ${settings.notifications.securityAlerts ? 'checked' : ''} class="sr-only peer">
                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div class="py-3.5 flex items-center justify-between">
              <div>
                <p class="text-xs font-semibold text-slate-900 dark:text-white">Weekly Executive Digest</p>
                <p class="text-[11px] text-slate-600 dark:text-slate-400">Receive automated Monday revenue summaries</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="notif-weekly-toggle" ${settings.notifications.weeklySummary ? 'checked' : ''} class="sr-only peer">
                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

          </div>
        </div>

        <!-- 3. Account & Regional Settings -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <div class="flex items-center gap-3 mb-4">
            <div class="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              ${getIcon('globe', 'w-5 h-5')}
            </div>
            <div>
              <h2 class="text-base font-bold text-slate-900 dark:text-white">Account & Localization</h2>
              <p class="text-xs text-slate-600 dark:text-slate-400">Regional formatting and security session settings</p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Language</label>
              <select id="account-language-select" class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 cursor-pointer">
                <option value="English (US)">English (US)</option>
                <option value="Spanish (ES)">Spanish (ES)</option>
                <option value="French (FR)">French (FR)</option>
                <option value="German (DE)">German (DE)</option>
                <option value="Japanese (JP)">Japanese (JP)</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">System Timezone</label>
              <select id="account-timezone-select" class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 cursor-pointer">
                <option value="UTC-07:00 (Pacific Time)">UTC-07:00 (Pacific Time)</option>
                <option value="UTC-05:00 (Eastern Time)">UTC-05:00 (Eastern Time)</option>
                <option value="UTC+00:00 (London, GMT)">UTC+00:00 (London, GMT)</option>
                <option value="UTC+01:00 (Paris, CET)">UTC+01:00 (Paris, CET)</option>
                <option value="UTC+09:00 (Tokyo, JST)">UTC+09:00 (Tokyo, JST)</option>
              </select>
            </div>
          </div>

          <div class="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-end">
            <button id="save-settings-btn" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer">
              Save All Settings
            </button>
          </div>
        </div>

      </div>

    </div>
  `;
}
