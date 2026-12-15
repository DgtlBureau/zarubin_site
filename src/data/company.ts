// Name, address and phone of the company as shown to visitors and search
// engines. The same values go to the footer, JSON-LD, llms.txt and the Google
// Business Profile / Yelp listings (instructions/local-listings.md): keep them
// identical everywhere.
export const COMPANY = {
  name: 'The BrightByte',
  email: 'access@thebrightbyte.com',
  /** E.164, for tel: links and JSON-LD. */
  phone: '+13055282091',
  phoneDisplay: '+1 (305) 528-2091',
  city: 'Irvine',
  region: 'CA',
  postalCode: '92618',
  country: 'US',
  /** Street is published only in the Google Business Profile, not on the site. */
  addressLine: 'Irvine, CA, USA',
  county: 'Orange County',
  serviceCities: [
    'Irvine',
    'Costa Mesa',
    'Newport Beach',
    'Tustin',
    'Santa Ana',
    'Anaheim',
    'Orange',
    'Fullerton',
  ],
} as const;
