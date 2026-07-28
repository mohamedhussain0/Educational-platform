import { getIcon } from '../icons.js';
import { loginUser } from '../api.js';
import { showToast } from '../components/toast.js';

/**
 * Render Login Page HTML
 * @returns {string} HTML string
 */
export function renderLoginPage() {
  return `
    <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-6">
      
      <div class="w-full max-w-md space-y-6">
        
        <!-- Logo Header -->
        <div class="text-center space-y-2">
          <a href="#dashboard" class="inline-flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              ${getIcon('shield', 'w-6 h-6')}
            </div>
            <span class="font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight">NexusAdmin</span>
          </a>
          <h1 class="text-xl font-bold text-slate-900 dark:text-white pt-2">Welcome Back</h1>
          <p class="text-xs text-slate-600 dark:text-slate-400">Enter your administrative credentials to access your control panel</p>
        </div>

        <!-- Auth Card -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          <!-- Demo Auto-Fill Banner -->
          <div class="mb-6 p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
              <span class="text-xs font-semibold text-blue-800 dark:text-blue-300">Quick Demo Access</span>
            </div>
            <button id="fill-demo-login-btn" type="button" class="text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 cursor-pointer hover:underline">
              Auto-fill &rarr;
            </button>
          </div>

          <form id="login-form" class="space-y-4">
            
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  ${getIcon('mail', 'w-4 h-4')}
                </div>
                <input type="email" 
                       id="login-email" 
                       required 
                       placeholder="admin@nexus.io" 
                       class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                <a href="#login" onclick="alert('Demo reset link sent to registered email!')" class="text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400">Forgot password?</a>
              </div>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  ${getIcon('lock', 'w-4 h-4')}
                </div>
                <input type="password" 
                       id="login-password" 
                       required 
                       placeholder="••••••••••••" 
                       class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
              </div>
            </div>

            <div class="flex items-center justify-between pt-1">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="remember-me-checkbox" checked class="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500">
                <span class="text-xs text-slate-600 dark:text-slate-400">Remember session for 30 days</span>
              </label>
            </div>

            <button type="submit" 
                    id="login-submit-btn"
                    class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <span>Sign In to Dashboard</span>
              ${getIcon('chevron-right', 'w-4 h-4')}
            </button>

          </form>

          <div class="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
            <p class="text-xs text-slate-600 dark:text-slate-400">
              Don't have an admin account? 
              <a href="#signup" class="font-bold text-blue-600 hover:underline dark:text-blue-400">Create one here</a>
            </p>
          </div>

        </div>

      </div>

    </div>
  `;
}

/**
 * Attach event handlers for Login Page
 */
export function setupLoginPageEvents() {
  const fillBtn = document.getElementById('fill-demo-login-btn');
  if (fillBtn) {
    fillBtn.addEventListener('click', () => {
      document.getElementById('login-email').value = 'alex.morgan@nexus.io';
      document.getElementById('login-password').value = 'SuperSecret2026!';
    });
  }

  const form = document.getElementById('login-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;

      // Call placeholder API function loginUser()
      await loginUser({ email, password });

      showToast('Login successful! Redirecting...', 'success');
      setTimeout(() => {
        window.location.hash = '#dashboard';
      }, 500);
    });
  }
}
