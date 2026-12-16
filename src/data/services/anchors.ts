// Anchors on the service pages that links and buttons point to.

/** Lead form, the target of every call to action. */
export const REQUEST_ID = 'request';

/**
 * The form on the home page serves both services: a link to this anchor
 * scrolls to the form and selects the service in it.
 */
export const requestAnchor = (service: string) => `${REQUEST_ID}-${service}`;

/** Price block of managed IT, on the hub and on the city and industry pages. */
export const PRICE_ID = 'price';
