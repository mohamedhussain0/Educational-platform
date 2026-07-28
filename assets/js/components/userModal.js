import { getIcon } from '../icons.js';

/**
 * Render Add/Edit User Modal markup
 * @param {Object|null} user - User object if editing, null if creating
 * @returns {string} HTML string
 */
export function renderUserFormModal(user = null) {
  const isEdit = !!user;
  const title = isEdit ? 'Edit User' : 'Add New User';

  return `
    <div id="user-form-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs transition-opacity">
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all">
        
        <!-- Modal Header -->
        <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 class="text-base font-bold text-slate-900 dark:text-white">${title}</h3>
          <button id="close-user-modal-btn" class="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            ${getIcon('x', 'w-5 h-5')}
          </button>
        </div>

        <!-- Form Body -->
        <form id="user-modal-form" class="p-6 space-y-4">
          <input type="hidden" id="form-user-id" value="${user?.id || ''}">

          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
            <input type="text" 
                   id="form-user-name" 
                   required 
                   placeholder="e.g. Jane Doe"
                   value="${user?.name || ''}" 
                   class="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
            <input type="email" 
                   id="form-user-email" 
                   required 
                   placeholder="jane.doe@example.com"
                   value="${user?.email || ''}" 
                   class="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Role</label>
              <select id="form-user-role" class="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 cursor-pointer">
                <option value="Admin" ${user?.role === 'Admin' ? 'selected' : ''}>Admin</option>
                <option value="Manager" ${user?.role === 'Manager' ? 'selected' : ''}>Manager</option>
                <option value="Developer" ${user?.role === 'Developer' ? 'selected' : ''}>Developer</option>
                <option value="Designer" ${user?.role === 'Designer' ? 'selected' : ''}>Designer</option>
                <option value="User" ${!user || user?.role === 'User' ? 'selected' : ''}>User</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Status</label>
              <select id="form-user-status" class="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 cursor-pointer">
                <option value="Active" ${!user || user?.status === 'Active' ? 'selected' : ''}>Active</option>
                <option value="Pending" ${user?.status === 'Pending' ? 'selected' : ''}>Pending</option>
                <option value="Inactive" ${user?.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Location</label>
            <input type="text" 
                   id="form-user-location" 
                   placeholder="e.g. San Francisco, USA"
                   value="${user?.location || ''}" 
                   class="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
          </div>

          <!-- Modal Actions -->
          <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
            <button type="button" id="cancel-user-modal-btn" class="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer">
              Cancel
            </button>
            <button type="submit" class="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer">
              ${isEdit ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

/**
 * Render Delete User Confirmation Modal
 * @param {Object} user
 * @returns {string} HTML string
 */
export function renderDeleteConfirmModal(user) {
  return `
    <div id="delete-confirm-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs transition-opacity">
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-6 text-center">
        <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center">
          ${getIcon('trash', 'w-6 h-6')}
        </div>
        <h3 class="text-base font-bold text-slate-900 dark:text-white mb-2">Delete User Account</h3>
        <p class="text-xs text-slate-600 dark:text-slate-400 mb-6">
          Are you sure you want to delete <strong class="text-slate-900 dark:text-white">${user.name}</strong> (${user.email})? This action cannot be undone.
        </p>
        <div class="flex items-center justify-center gap-3">
          <button id="cancel-delete-btn" class="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer">
            Cancel
          </button>
          <button id="confirm-delete-btn" data-user-id="${user.id}" class="px-5 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-md shadow-rose-500/20 transition-all cursor-pointer">
            Yes, Delete User
          </button>
        </div>
      </div>
    </div>
  `;
}
