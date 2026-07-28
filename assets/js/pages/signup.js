import { getIcon } from '../icons.js';
import { signupUser } from '../api.js';
import { showToast } from '../components/toast.js';

/**
 * Render Signup Page HTML
 * @returns {string} HTML string
 */
export function renderSignupPage() {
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
          <h1 class="text-xl font-bold text-slate-900 dark:text-white pt-2">Create Admin Account</h1>
          <p class="text-xs text-slate-600 dark:text-slate-400">Join over 10,000+ teams using Nexus Control Center</p>
        </div>

        <!-- Auth Card -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          <form id="signup-form" class="space-y-4">
            
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  ${getIcon('user', 'w-4 h-4')}
                </div>
                <input type="text" 
                       id="signup-name" 
                       required 
                       placeholder="e.g. Jordan Lee" 
                       class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Work Email Address</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  ${getIcon('mail', 'w-4 h-4')}
                </div>
                <input type="email" 
                       id="signup-email" 
                       required 
                       placeholder="jordan@company.com" 
                       class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  ${getIcon('lock', 'w-4 h-4')}
                </div>
                <input type="password" 
                       id="signup-password" 
                       required 
                       placeholder="Min 8 characters" 
                       class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
              </div>
            </div>

            <div class="pt-1">
              <label class="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" id="terms-checkbox" required class="mt-0.5 w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500">
                <span class="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                  I agree to the <a href="#" onclick="alert('Terms & Privacy Policy'); return false;" class="text-blue-600 dark:text-blue-400 underline">Terms of Service</a> and Privacy Policy.
                </span>
              </label>
            </div>

            <button type="submit" 
                    id="signup-submit-btn"
                    class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <span>Create Account</span>
              ${getIcon('user-plus', 'w-4 h-4')}
            </button>

          </form>

          <div class="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
            <p class="text-xs text-slate-600 dark:text-slate-400">
              Already have an admin account? 
              <a href="#login" class="font-bold text-blue-600 hover:underline dark:text-blue-400">Sign in here</a>
            </p>
          </div>

        </div>

      </div>

    </div>
  `;
}

/**
 * Attach event handlers for Signup Page
 */
export function setupSignupPageEvents() {
  const form = document.getElementById('signup-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fullName = document.getElementById('signup-name').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;

      // Call placeholder API function signupUser()
      await signupUser({ fullName, email, password });

      showToast('Account created successfully! Please log in.', 'success');
      setTimeout(() => {
        window.location.hash = '#login';
      }, 600);
    });
  }
}
