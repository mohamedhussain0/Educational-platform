import Chart from 'chart.js/auto';
import { renderStatsCard } from '../components/statsCard.js';
import { getIcon } from '../icons.js';
import { store } from '../data.js';

let revenueChartInstance = null;
let categoryChartInstance = null;

/**
 * Render Dashboard Page HTML
 * @returns {string} HTML string
 */
export function renderDashboardPage() {
  const stats = store.state.stats;
  const recentActivities = store.state.recentActivities;
  const currentUser = store.getProfile();

  const statsGridHtml = stats.map(renderStatsCard).join('');

  const recentRowsHtml = recentActivities.map(act => {
    const statusBadgeClass =
      act.status === 'completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' :
      act.status === 'warning' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' :
      'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';

    return `
      <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center gap-3">
            <img src="${act.avatar}" alt="${act.user}" class="w-8 h-8 rounded-full object-cover">
            <div>
              <p class="text-xs font-semibold text-slate-900 dark:text-white">${act.user}</p>
              <p class="text-[11px] text-slate-600 dark:text-slate-400">${act.email}</p>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 text-xs font-medium text-slate-700 dark:text-slate-300">
          ${act.action}
        </td>
        <td class="px-6 py-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
          ${act.timestamp}
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusBadgeClass}">
            ${act.status}
          </span>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="space-y-6">
      
      <!-- Welcome Header Banner -->
      <div class="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Welcome back, ${currentUser.name}! 👋</h1>
          <p class="text-sm text-blue-100 mt-1 max-w-2xl">
            Here is your enterprise analytics overview for today. All cloud systems are operating at 99.98% uptime.
          </p>
        </div>
        <div class="flex items-center gap-3 flex-shrink-0">
          <a href="#users" class="px-4 py-2.5 bg-white text-blue-600 font-semibold text-xs rounded-xl shadow-md hover:bg-blue-50 transition-all flex items-center gap-2">
            ${getIcon('user-plus', 'w-4 h-4')}
            <span>Manage Users</span>
          </a>
          <button id="download-report-btn" class="px-4 py-2.5 bg-blue-700/60 hover:bg-blue-700/80 text-white font-semibold text-xs rounded-xl border border-white/20 transition-all flex items-center gap-2 cursor-pointer">
            ${getIcon('download', 'w-4 h-4')}
            <span>Export Report</span>
          </button>
        </div>
      </div>

      <!-- Statistics Metrics Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        ${statsGridHtml}
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Revenue Line Chart -->
        <div class="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="text-base font-bold text-slate-900 dark:text-white">Revenue & Growth Trajectory</h2>
              <p class="text-xs text-slate-600 dark:text-slate-400">Monthly breakdown for fiscal year 2026</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Revenue ($)
              </span>
              <span class="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 ml-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Users
              </span>
            </div>
          </div>
          <div class="h-72 w-full">
            <canvas id="revenueChartCanvas"></canvas>
          </div>
        </div>

        <!-- Sales Distribution Donut Chart -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 class="text-base font-bold text-slate-900 dark:text-white mb-1">Revenue by Category</h2>
            <p class="text-xs text-slate-600 dark:text-slate-400 mb-6">Subscription tier market split</p>
            <div class="h-56 w-full relative flex items-center justify-center">
              <canvas id="categoryChartCanvas"></canvas>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 text-xs">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              <span class="text-slate-600 dark:text-slate-400">Enterprise (45%)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span class="text-slate-600 dark:text-slate-400">Pro Sub (28%)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
              <span class="text-slate-600 dark:text-slate-400">Team (17%)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span class="text-slate-600 dark:text-slate-400">Add-ons (10%)</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Recent Activity Table -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 class="text-base font-bold text-slate-900 dark:text-white">Recent Activity Log</h2>
            <p class="text-xs text-slate-600 dark:text-slate-400">Real-time system events and audit records</p>
          </div>
          <a href="#users" class="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1">
            <span>View All Users</span>
            ${getIcon('chevron-right', 'w-4 h-4')}
          </a>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <th class="px-6 py-3">User</th>
                <th class="px-6 py-3">Action Description</th>
                <th class="px-6 py-3">Timestamp</th>
                <th class="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800/60">
              ${recentRowsHtml}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `;
}

/**
 * Initialize Chart.js charts after DOM element insertion
 */
export function initDashboardCharts() {
  const revenueCtx = document.getElementById('revenueChartCanvas')?.getContext('2d');
  const categoryCtx = document.getElementById('categoryChartCanvas')?.getContext('2d');

  if (revenueChartInstance) revenueChartInstance.destroy();
  if (categoryChartInstance) categoryChartInstance.destroy();

  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? '#1e293b' : '#f1f5f9';

  if (revenueCtx) {
    const revData = store.state.chartRevenueData;
    revenueChartInstance = new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: revData.labels,
        datasets: [
          {
            label: 'Revenue ($)',
            data: revData.revenue,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 6
          },
          {
            label: 'New Users',
            data: revData.users.map(u => u * 12), // Scale for dual visualization
            borderColor: '#10b981',
            backgroundColor: 'transparent',
            borderDash: [5, 5],
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            padding: 12,
            borderRadius: 8,
            titleFont: { size: 12, weight: 'bold' },
            bodyFont: { size: 12 }
          }
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11 } }
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              color: textColor,
              font: { size: 11 },
              callback: (val) => '$' + (val / 1000) + 'k'
            }
          }
        }
      }
    });
  }

  if (categoryCtx) {
    const catData = store.state.chartCategoryData;
    categoryChartInstance = new Chart(categoryCtx, {
      type: 'doughnut',
      data: {
        labels: catData.labels,
        datasets: [{
          data: catData.data,
          backgroundColor: catData.colors,
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { display: false }
        }
      }
    });
  }
}
