export interface ServiceAreaCity {
  name: string;
  slug: string;
}

export interface ServiceAreaGroup {
  heading: string;
  cities: ServiceAreaCity[];
}

/**
 * Remaining location pages, grouped for /service-areas/.
 * County/region mapping is based on standard Southern California geography:
 * High Desert cities are listed under their own region rather than repeated
 * under San Bernardino County. Arcade is mapped to San Bernardino County
 * (unincorporated community near San Bernardino) — flag if local data differs.
 */
export const SERVICE_AREA_GROUPS: ServiceAreaGroup[] = [
  {
    heading: 'San Bernardino County',
    cities: [
      { name: 'Upland', slug: 'upland' },
      { name: 'Montclair', slug: 'montclair' },
      { name: 'Chino', slug: 'chino' },
      { name: 'Chino Hills', slug: 'chinohills' },
      { name: 'Rancho Cucamonga', slug: 'rancho-cucamonga' },
      { name: 'Fontana', slug: 'fontana' },
      { name: 'Colton', slug: 'colton' },
      { name: 'Rialto', slug: 'rialto' },
      { name: 'San Bernardino', slug: 'san-bernardino' },
      { name: 'Loma Linda', slug: 'loma-linda' },
      { name: 'Redlands', slug: 'redlands' },
      { name: 'Arcade', slug: 'arcade' },
    ],
  },
  {
    heading: 'Los Angeles County',
    cities: [
      { name: 'Pomona', slug: 'pomona' },
      { name: 'Claremont', slug: 'claremont' },
      { name: 'Diamond Bar', slug: 'diamond-bar' },
      { name: 'Walnut', slug: 'walnut' },
      { name: 'Covina', slug: 'covina' },
      { name: 'West Covina', slug: 'west-covina' },
      { name: 'San Dimas', slug: 'san-dimas' },
      { name: 'La Verne', slug: 'la-verne' },
      { name: 'Glendora', slug: 'glendora' },
      { name: 'El Monte', slug: 'el-monte' },
      { name: 'Baldwin Park', slug: 'baldwin-park' },
      { name: 'Azusa', slug: 'azusa' },
      { name: 'Rowland Heights', slug: 'rowland-heights' },
      { name: 'Whittier', slug: 'whittier' },
      { name: 'La Puente', slug: 'la-puente' },
      { name: 'Monterey Park', slug: 'monterey-park' },
      { name: 'Alhambra', slug: 'alhambra' },
      { name: 'Pasadena', slug: 'pasadena' },
      { name: 'Eagle Rock', slug: 'eagle-rock' },
      { name: 'La Crescenta', slug: 'la-crescenta' },
      { name: 'Los Angeles', slug: 'los-angeles' },
      { name: 'Glendale', slug: 'glendale' },
      { name: 'Los Feliz', slug: 'los-feliz' },
      { name: 'Monrovia', slug: 'monrovia' },
      { name: 'Rosemead', slug: 'rosemead' },
      { name: 'San Gabriel', slug: 'san-gabriel' },
    ],
  },
  {
    heading: 'Riverside County',
    cities: [
      { name: 'Jurupa Valley', slug: 'jurupa-valley' },
      { name: 'Eastvale', slug: 'eastvale' },
      { name: 'Norco', slug: 'norco' },
      { name: 'Corona', slug: 'corona' },
      { name: 'Riverside', slug: 'riverside' },
    ],
  },
  {
    heading: 'Orange County',
    cities: [
      { name: 'Brea', slug: 'brea' },
      { name: 'La Habra', slug: 'la-habra' },
      { name: 'Yorba Linda', slug: 'yorba-linda' },
      { name: 'Anaheim', slug: 'anaheim' },
      { name: 'Garden Grove', slug: 'garden-grove' },
    ],
  },
  {
    heading: 'High Desert',
    cities: [
      { name: 'Victorville', slug: 'victorville' },
      { name: 'Apple Valley', slug: 'apple-valley' },
      { name: 'Hesperia', slug: 'hesperia' },
    ],
  },
];

export const REMAINING_SERVICE_AREA_CITIES = SERVICE_AREA_GROUPS.flatMap((g) => g.cities);

/** Smaller communities mentioned as plain text under "We also serve" (no links). */
export const SMALL_SERVICE_COMMUNITIES = [
  'Rollin Heights',
  'Pinon Hills',
  'Phelan',
  'Hunters Ridge',
  'Sierra Lakes',
  'Cajon Junction',
  'Wrightwood',
  'Nealeys',
  'Crestline',
  'Baldy Mesa',
  'Glen Helen',
  'Lugo',
  'Alray',
  'Helendale',
  'Muscoy',
  'Lytle Creek',
  'Lake Arrowhead',
  'Oak Hills',
  'Adelanto',
  'Etiwanda',
];
