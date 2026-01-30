/**
 * Travel Save Categories
 */
export const CATEGORIES = [
  'itinerary',
  'cafe',
  'restaurant',
  'place',
  'hidden-gem',
  'seasonal',
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  itinerary: 'Itinerary',
  cafe: 'Cafe',
  restaurant: 'Restaurant',
  place: 'Place',
  'hidden-gem': 'Hidden Gem',
  seasonal: 'Seasonal',
};

/**
 * Budget Levels
 */
export const BUDGET_LEVELS = ['low', 'medium', 'high', 'luxury'] as const;

export const BUDGET_RANGES: Record<string, { min: number; max: number; label: string }> = {
  low: { min: 0, max: 5000, label: 'Low (₹0 - ₹5,000)' },
  medium: { min: 5000, max: 15000, label: 'Medium (₹5,000 - ₹15,000)' },
  high: { min: 15000, max: 50000, label: 'High (₹15,000 - ₹50,000)' },
  luxury: { min: 50000, max: Infinity, label: 'Luxury (₹50,000+)' },
};

/**
 * Months
 */
export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/**
 * Rating values
 */
export const MIN_RATING = 1;
export const MAX_RATING = 5;

/**
 * Duration ranges
 */
export const DURATION_RANGES = [
  { label: 'Day Trip', min: 1, max: 1 },
  { label: 'Weekend (2-3 days)', min: 2, max: 3 },
  { label: 'Short Trip (4-7 days)', min: 4, max: 7 },
  { label: 'Long Trip (8-14 days)', min: 8, max: 14 },
  { label: 'Extended (15+ days)', min: 15, max: Infinity },
] as const;

/**
 * Common tags for travel saves
 */
export const COMMON_TAGS = [
  'adventure',
  'beach',
  'mountains',
  'heritage',
  'spiritual',
  'foodie',
  'photography',
  'wildlife',
  'trekking',
  'luxury',
  'budget-friendly',
  'family-friendly',
  'solo-travel',
  'couples',
  'offbeat',
  'popular',
  'instagram-worthy',
  'hidden-gem',
] as const;

/**
 * Popular cuisines
 */
export const CUISINES = [
  'North Indian',
  'South Indian',
  'Italian',
  'Chinese',
  'Continental',
  'Mexican',
  'Japanese',
  'Thai',
  'Mughlai',
  'Bengali',
  'Rajasthani',
  'Punjabi',
  'Street Food',
  'Coastal',
  'Multi-Cuisine',
  'Cafe',
  'Bakery',
  'Desserts',
] as const;

/**
 * Indian states for quick reference
 */
export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
  'Jammu & Kashmir',
  'Ladakh',
  'Puducherry',
] as const;

/**
 * TypeScript type exports
 */
export type Category = (typeof CATEGORIES)[number];
export type BudgetLevel = (typeof BUDGET_LEVELS)[number];
export type Month = (typeof MONTHS)[number];
export type MonthShort = (typeof MONTHS_SHORT)[number];
export type CommonTag = (typeof COMMON_TAGS)[number];
export type Cuisine = (typeof CUISINES)[number];
export type IndianState = (typeof INDIAN_STATES)[number];
