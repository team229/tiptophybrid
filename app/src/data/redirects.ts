/** Old blog URL slug -> merged KEEP blog slug (edge 301s handled by Operations). */
export const MERGED_BLOG_REDIRECTS: Record<string, string> = {
  'how-long-do-hybrid-batteries-last': 'how-long-does-a-toyota-hybrid-battery-last',
  'how-long-does-a-hybrid-battery-really-last-signs-its-time-for-replacement': 'how-long-does-a-toyota-hybrid-battery-last',
  'how-to-extend-the-life-of-a-hybrid-car-battery': 'how-to-extend-the-life-of-your-hybrid-battery-and-avoid-expensive-repairs',
  'oem-vs-reconditioned-hybrid-batteries-which-one-should-you-choose': 'new-vs-reconditioned-hybrid-battery-which-one-should-you-choose',
  'hybrid-battery-reconditioning-vs-replacement-which-option-saves-you-more-money': 'new-vs-reconditioned-hybrid-battery-which-one-should-you-choose',
  'toyota-prius-hybrid-battery-replacement-cost-2026': 'hybrid-battery-replacement-cost',
  'where-to-get-affordable-hybrid-battery-replacement-near-you': 'hybrid-battery-replacement-cost',
  'what-is-a-hybrid-transaxle-and-why-does-it-fail': 'what-does-a-hybrid-transaxle-do-when-it-fails',
  'toyota-prius-not-starting-but-dashboard-lights-are-on-common-causes-and-what-to-do': 'why-your-toyota-prius-wont-start-7-hidden-hybrid-issues-explained',
  'can-a-prius-hybrid-battery-be-repaired-instead-of-replaced': 'how-to-tell-if-your-prius-needs-a-new-hybrid-battery-or-just-a-repair',
};

/** Retired weak location pages (slug names without prefix/suffix); edge 301 -> /service-areas/. */
export const RETIRED_LOCATION_SLUGS = [
  'rollin-heights',
  'pinon-hills',
  'phelan',
  'hunters-ridge',
  'sierra-lakes',
  'cajon-junction',
  'wrightwood',
  'nealeys',
  'crestline',
  'baldy-mesa',
  'glen-helen',
  'lugo',
  'alray',
  'helendale',
  'muscoy',
  'lytle-creek',
  'lake-arrowhead',
  'oak-hills',
  'adelanto',
  'etiwanda',
] as const;

export const RETIRED_LOCATION_PAGE_SLUGS = RETIRED_LOCATION_SLUGS.map(
  (s) => `hybrid-vehicle-specialist-${s}-ca`,
);

export const RETIRED_LOCATION_PATHS = RETIRED_LOCATION_SLUGS.map(
  (s) => `/hybrid-vehicle-specialist-${s}-ca/`,
);

/** Full old blog paths -> keep paths for internal link rewrites. */
export const MERGED_BLOG_PATHS = Object.fromEntries(
  Object.entries(MERGED_BLOG_REDIRECTS).map(([oldSlug, keepSlug]) => [`/${oldSlug}/`, `/${keepSlug}/`]),
) as Record<string, string>;

/** Consolidated duplicate pages: old slug -> destination path (edge 301s handled by Operations). */
export const CONSOLIDATED_PAGE_REDIRECTS: Record<string, string> = {
  'upland-auto-body-car-repair-shop-services': '/hybrid-vehicle-specialist-upland-ca/',
};
