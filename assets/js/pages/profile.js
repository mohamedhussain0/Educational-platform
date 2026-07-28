import { getIcon } from '../icons.js';
import { store } from '../data.js';

/**
 * Render Profile Page HTML
 * @returns {string} HTML string
 */
export function renderProfilePage() {
  const user = store.getProfile();

  return `
    <div class="space-y-6 max-w-5xl mx-auto">
      
      <!-- Page Header -->
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Account Profile</h1>
        <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">Manage your personal credentials, contact details, and account security</p>
      </div>

      <!-- Main Profile Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left: Profile Summary Card & Avatar Upload -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-center flex flex-col items-center">
          
          <div class="relative group mb-4">
            <img id="profile-avatar-preview" 
                 src="${user.avatar}" 
                 alt="${user.name}" 
                 class="w-28 h-28 rounded-full object-cover ring-4 ring-blue-500/20 shadow-md">
            
            <label for="avatar-file-input" 
                   title="Change Avatar"
                   class="absolute bottom-0 right-0 p-2 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 cursor-pointer transition-transform hover:scale-110">
              ${getIcon('camera', 'w-4 h-4')}
            </label>
            <input type="file" id="avatar-file-input" accept="image/*" class="hidden">
          </div>

          <h2 class="text-lg font-bold text-slate-900 dark:text-white">${user.name}</h2>
          <span class="inline-block px-3 py-1 mt-1 text-xs font-semibold bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 rounded-full">
            ${user.role}
          </span>

          <p class="text-xs text-slate-600 dark:text-slate-400 mt-4 leading-relaxed max-w-xs">
            ${user.bio}
          </p>

          <div class="w-full pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 space-y-3 text-left text-xs">
            <div class="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              ${getIcon('mail', 'w-4 h-4 text-slate-400')}
              <span class="truncate">${user.email}</span>
            </div>
            <div class="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              ${getIcon('phone', 'w-4 h-4 text-slate-400')}
              <span>${user.phone}</span>
            </div>
            <div class="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              ${getIcon('map-pin', 'w-4 h-4 text-slate-400')}
              <span>${user.location}</span>
            </div>
            <div class="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              ${getIcon('shield', 'w-4 h-4 text-slate-400')}
              <span>Member since ${user.joinedDate}</span>
            </div>
          </div>

        </div>

        <!-- Right: Editable Personal Info Form & Change Password -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Personal Information Form Card -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-1">Personal Information</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 mb-6">Update your public profile and communication channels</p>

            <form id="personal-info-form" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input type="text" 
                         id="profile-name-input" 
                         value="${user.name}" 
                         required
                         class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input type="email" 
                         id="profile-email-input" 
                         value="${user.email}" 
                         required
                         class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                  <input type="text" 
                         id="profile-phone-input" 
                         value="${user.phone}" 
                         class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Location</label>
                  <input type="text" 
                         id="profile-location-input" 
                         value="${user.location}" 
                         class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Bio Summary</label>
                <textarea id="profile-bio-input" 
                          rows="3" 
                          class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 resize-none">${user.bio}</textarea>
              </div>

              <div class="pt-2 flex justify-end">
                <button type="submit" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer">
                  Save Personal Info
                </button>
              </div>
            </form>
          </div>

          <!-- Change Password Form Card -->
          <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-1">Security & Password</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 mb-6">Ensure your account uses a strong, unique master password</p>

            <form id="change-password-form" class="space-y-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Current Password</label>
                <input type="password" 
                       id="current-password-input" 
                       required
                       placeholder="••••••••••••"
                       class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500">
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">New Password</label>
                  <input type="password" 
                         id="new-password-input" 
                         required
                         placeholder="Min 8 chars"
                         class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500">
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Confirm New Password</label>
                  <input type="password" 
                         id="confirm-password-input" 
                         required
                         placeholder="Re-enter password"
                         class="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500">
                </div>
              </div>

              <div class="pt-2 flex justify-end">
                <button type="submit" class="px-5 py-2.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer">
                  Update Password
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>

    </div>
  `;
}
