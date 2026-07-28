import { getIcon } from '../icons.js';
import { store } from '../data.js';

let currentSearchQuery = '';
let currentRoleFilter = 'ALL';
let currentStatusFilter = 'ALL';
let currentPage = 1;
const pageSize = 5;

/**
 * Render Users Page HTML with full filterable table and pagination
 * @returns {string} HTML string
 */
export function renderUsersPage() {
  let allUsers = store.getUsers();

  // Apply Search filter
  if (currentSearchQuery.trim()) {
    const q = currentSearchQuery.toLowerCase();
    allUsers = allUsers.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.location && u.location.toLowerCase().includes(q))
    );
  }

  // Apply Role filter
  if (currentRoleFilter !== 'ALL') {
    allUsers = allUsers.filter(u => u.role.toLowerCase() === currentRoleFilter.toLowerCase());
  }

  // Apply Status filter
  if (currentStatusFilter !== 'ALL') {
    allUsers = allUsers.filter(u => u.status.toLowerCase() === currentStatusFilter.toLowerCase());
  }

  // Calculate pagination
  const totalItems = allUsers.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedUsers = allUsers.slice(startIndex, startIndex + pageSize);

  const tableRowsHtml = paginatedUsers.length === 0 ? `
    <tr>
      <td colspan="6" class="px-6 py-12 text-center text-xs text-slate-600 dark:text-slate-400">
        <div class="max-w-xs mx-auto space-y-2">
          <p class="font-semibold text-slate-800 dark:text-slate-200 text-sm">No matching users found</p>
          <p>Try adjusting your search criteria or resetting filters.</p>
          <button id="reset-users-filters-btn" class="mt-2 text-xs font-semibold text-blue-600 hover:underline cursor-pointer">Reset Filters</button>
        </div>
      </td>
    </tr>
  ` : paginatedUsers.map(user => {
    const statusClass =
      user.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' :
      user.status === 'Pending' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' :
      'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300';

    const roleBadge =
      user.role === 'Admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' :
      user.role === 'Manager' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300' :
      'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

    return `
      <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center gap-3">
            <img src="${user.avatar}" alt="${user.name}" class="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-slate-700">
            <div>
              <p class="text-xs font-bold text-slate-900 dark:text-white">${user.name}</p>
              <p class="text-[11px] text-slate-600 dark:text-slate-400">${user.email}</p>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold ${roleBadge}">
            ${user.role}
          </span>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusClass}">
            <span class="w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : user.status === 'Pending' ? 'bg-amber-500' : 'bg-rose-500'}"></span>
            ${user.status}
          </span>
        </td>
        <td class="px-6 py-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
          ${user.joinedDate}
        </td>
        <td class="px-6 py-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
          ${user.location || 'N/A'}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-right text-xs">
          <div class="flex items-center justify-end gap-2">
            <button data-action="edit-user" data-user-id="${user.id}" title="Edit User" class="p-1.5 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
              ${getIcon('edit', 'w-4 h-4')}
            </button>
            <button data-action="delete-user" data-user-id="${user.id}" title="Delete User" class="p-1.5 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer">
              ${getIcon('trash', 'w-4 h-4')}
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="space-y-6">
      
      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">User Directory</h1>
          <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">Manage team members, roles, permissions, and account statuses</p>
        </div>
        <button id="add-user-btn" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto">
          ${getIcon('plus', 'w-4 h-4')}
          <span>Add New User</span>
        </button>
      </div>

      <!-- Search & Filters Toolbar -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        <!-- Search Input -->
        <div class="relative w-full md:w-80">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            ${getIcon('search', 'w-4 h-4')}
          </div>
          <input type="text" 
                 id="users-search-input" 
                 value="${currentSearchQuery}"
                 placeholder="Search by name, email, or location..." 
                 class="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800">
        </div>

        <!-- Role & Status Filters -->
        <div class="flex items-center gap-3 w-full md:w-auto">
          
          <div class="flex items-center gap-2 flex-1 md:flex-initial">
            <span class="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1 hidden sm:inline-flex">
              ${getIcon('filter', 'w-3.5 h-3.5')} Role:
            </span>
            <select id="users-role-filter" class="w-full md:w-auto px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 cursor-pointer">
              <option value="ALL" ${currentRoleFilter === 'ALL' ? 'selected' : ''}>All Roles</option>
              <option value="Admin" ${currentRoleFilter === 'Admin' ? 'selected' : ''}>Admin</option>
              <option value="Manager" ${currentRoleFilter === 'Manager' ? 'selected' : ''}>Manager</option>
              <option value="Developer" ${currentRoleFilter === 'Developer' ? 'selected' : ''}>Developer</option>
              <option value="Designer" ${currentRoleFilter === 'Designer' ? 'selected' : ''}>Designer</option>
              <option value="User" ${currentRoleFilter === 'User' ? 'selected' : ''}>User</option>
            </select>
          </div>

          <div class="flex items-center gap-2 flex-1 md:flex-initial">
            <span class="text-xs font-medium text-slate-600 dark:text-slate-400 hidden sm:inline-flex">Status:</span>
            <select id="users-status-filter" class="w-full md:w-auto px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 cursor-pointer">
              <option value="ALL" ${currentStatusFilter === 'ALL' ? 'selected' : ''}>All Statuses</option>
              <option value="Active" ${currentStatusFilter === 'Active' ? 'selected' : ''}>Active</option>
              <option value="Pending" ${currentStatusFilter === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Inactive" ${currentStatusFilter === 'Inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>

        </div>

      </div>

      <!-- Users Table Card -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <th class="px-6 py-3">User</th>
                <th class="px-6 py-3">Role</th>
                <th class="px-6 py-3">Status</th>
                <th class="px-6 py-3">Joined Date</th>
                <th class="px-6 py-3">Location</th>
                <th class="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800/60">
              ${tableRowsHtml}
            </tbody>
          </table>
        </div>

        <!-- Pagination Controls Footer -->
        <div class="px-6 py-4 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-xs text-slate-600 dark:text-slate-400">
            Showing <strong class="text-slate-900 dark:text-white">${totalItems === 0 ? 0 : startIndex + 1}</strong> to <strong class="text-slate-900 dark:text-white">${Math.min(startIndex + pageSize, totalItems)}</strong> of <strong class="text-slate-900 dark:text-white">${totalItems}</strong> entries
          </p>

          <div class="flex items-center gap-2">
            <button id="users-prev-page-btn" ${currentPage === 1 ? 'disabled' : ''} class="p-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
              ${getIcon('chevron-left', 'w-4 h-4')}
            </button>
            
            <span class="text-xs font-semibold text-slate-700 dark:text-slate-300 px-3">
              Page ${currentPage} of ${totalPages}
            </span>

            <button id="users-next-page-btn" ${currentPage === totalPages ? 'disabled' : ''} class="p-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
              ${getIcon('chevron-right', 'w-4 h-4')}
            </button>
          </div>
        </div>

      </div>

    </div>
  `;
}

/**
 * Bind interactive events on the Users page
 * @param {Function} reRenderCallback
 */
export function setupUsersPageEvents(reRenderCallback) {
  const searchInput = document.getElementById('users-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      currentPage = 1;
      reRenderCallback();
    });
  }

  const roleFilter = document.getElementById('users-role-filter');
  if (roleFilter) {
    roleFilter.addEventListener('change', (e) => {
      currentRoleFilter = e.target.value;
      currentPage = 1;
      reRenderCallback();
    });
  }

  const statusFilter = document.getElementById('users-status-filter');
  if (statusFilter) {
    statusFilter.addEventListener('change', (e) => {
      currentStatusFilter = e.target.value;
      currentPage = 1;
      reRenderCallback();
    });
  }

  const resetBtn = document.getElementById('reset-users-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      currentSearchQuery = '';
      currentRoleFilter = 'ALL';
      currentStatusFilter = 'ALL';
      currentPage = 1;
      reRenderCallback();
    });
  }

  const prevBtn = document.getElementById('users-prev-page-btn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        reRenderCallback();
      }
    });
  }

  const nextBtn = document.getElementById('users-next-page-btn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentPage++;
      reRenderCallback();
    });
  }
}
