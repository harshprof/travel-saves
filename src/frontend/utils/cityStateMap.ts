/**
 * City to State mapping for Indian cities
 */
export const cityStateMap: Record<string, string> = {
  mumbai: 'Maharashtra',
  'mum': 'Maharashtra',
  delhi: 'Delhi',
  'del': 'Delhi',
  bangalore: 'Karnataka',
  'blr': 'Karnataka',
  hyderabad: 'Telangana',
  'hyd': 'Telangana',
  pune: 'Maharashtra',
  'pun': 'Maharashtra',
  kolkata: 'West Bengal',
  'kol': 'West Bengal',
  jaipur: 'Rajasthan',
  'jai': 'Rajasthan',
  lucknow: 'Uttar Pradesh',
  'luc': 'Uttar Pradesh',
  chandigarh: 'Chandigarh',
  'cha': 'Chandigarh',
  indore: 'Madhya Pradesh',
  'ind': 'Madhya Pradesh',
  ahmedabad: 'Gujarat',
  'ahm': 'Gujarat',
  surat: 'Gujarat',
  'sur': 'Gujarat',
  vadodara: 'Gujarat',
  'vad': 'Gujarat',
  kochi: 'Kerala',
  'koc': 'Kerala',
  trivandrum: 'Kerala',
  'tri': 'Kerala',
  coimbatore: 'Tamil Nadu',
  'coi': 'Tamil Nadu',
  chennai: 'Tamil Nadu',
  'che': 'Tamil Nadu',
  goa: 'Goa',
  panjim: 'Goa',
  panaji: 'Goa',
  'pan': 'Goa',
  nashik: 'Maharashtra',
  'nas': 'Maharashtra',
  nagpur: 'Maharashtra',
  'nag': 'Maharashtra',
  aurangabad: 'Maharashtra',
  'aur': 'Maharashtra',
  amritsar: 'Punjab',
  'amr': 'Punjab',
  ludhiana: 'Punjab',
  'lud': 'Punjab',
  jodhpur: 'Rajasthan',
  'jod': 'Rajasthan',
  udaipur: 'Rajasthan',
  'uda': 'Rajasthan',
  agra: 'Uttar Pradesh',
  'agr': 'Uttar Pradesh',
  varanasi: 'Uttar Pradesh',
  'var': 'Uttar Pradesh',
  mathura: 'Uttar Pradesh',
  'mat': 'Uttar Pradesh',
  shimla: 'Himachal Pradesh',
  'shim': 'Himachal Pradesh',
  manali: 'Himachal Pradesh',
  'man': 'Himachal Pradesh',
  darjeeling: 'West Bengal',
  'dar': 'West Bengal',
};

/**
 * Get city suggestions based on input
 */
export function getCitySuggestions(input: string): string[] {
  const lowerInput = input.toLowerCase();
  const suggestions = Object.keys(cityStateMap)
    .filter((city) => city.startsWith(lowerInput))
    .map((city) => {
      // Return proper case for full city names (not abbreviations)
      if (city.length > 3) {
        return city.charAt(0).toUpperCase() + city.slice(1);
      }
      return city.toUpperCase();
    });

  // Remove duplicates (states)
  return [...new Set(suggestions)];
}

/**
 * Get state for a given city
 */
export function getStateForCity(city: string): string | undefined {
  return cityStateMap[city.toLowerCase()];
}
