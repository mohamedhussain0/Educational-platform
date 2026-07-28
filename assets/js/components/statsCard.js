import { getIcon } from '../icons.js';

/**
 * Render a single statistic card
 * @param {Object} stat - { title, value, change, isPositive, timeframe, icon, accentColor }
 * @returns {string} HTML string
 */
export function renderStatsCard(stat) {
  const colorStyles = {
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400',
      border: 'border-blue-100 dark:border-blue-900/30'
    },
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-100 dark:border-emerald-900/30'
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400',
      border: 'border-purple-100 dark:border-purple-900/30'
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400',
      border: 'border-amber-100 dark:border-amber-900/30'
    }
  }[stat.accentColor || 'blue'];

  return `
    <div class="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all">
      <div class="flex items-center justify-between mb-4">
        <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wide uppercase">${stat.title}</span>
        <div class="p-2.5 rounded-xl ${colorStyles.bg} border ${colorStyles.border}">
          ${getIcon(stat.icon, 'w-5 h-5')}
        </div>
      </div>
      
      <div class="flex items-baseline justify-between gap-2">
        <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">${stat.value}</h3>
        <div class="flex items-center text-xs font-bold ${stat.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">
          ${getIcon(stat.isPositive ? 'arrow-up' : 'arrow-down', 'w-3.5 h-3.5 mr-0.5')}
          <span>${stat.change}</span>
        </div>
      </div>

      <p class="text-[11px] text-slate-600 dark:text-slate-400 mt-2 font-medium">
        ${stat.timeframe}
      </p>
    </div>
  `;
}
