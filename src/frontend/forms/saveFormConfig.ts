import { CATEGORIES, CATEGORY_LABELS, BUDGET_LEVELS, MONTHS, CUISINES } from '@/backend/config/constants';

/**
 * Form configuration with options for dropdowns
 */
export const saveFormConfig = {
  categories: CATEGORIES.map((cat) => ({
    value: cat,
    label: CATEGORY_LABELS[cat],
  })),

  budgetLevels: BUDGET_LEVELS.map((level) => ({
    value: level,
    label: level.charAt(0).toUpperCase() + level.slice(1),
  })),

  months: MONTHS.map((month) => ({
    value: month,
    label: month,
  })),

  cuisines: CUISINES.map((cuisine) => ({
    value: cuisine,
    label: cuisine,
  })),

  ratings: Array.from({ length: 5 }, (_, i) => ({
    value: i + 1,
    label: `${'⭐'.repeat(i + 1)} ${i + 1}/5`,
  })),

  durationOptions: [
    { value: 1, label: 'Day Trip' },
    { value: 2, label: '2 Days' },
    { value: 3, label: '3 Days' },
    { value: 4, label: 'Weekend' },
    { value: 7, label: 'Week Long' },
    { value: 10, label: '10 Days' },
    { value: 14, label: '2 Weeks' },
  ],
};
