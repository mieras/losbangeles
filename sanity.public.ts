/**
 * Public Sanity config — safe to commit.
 * Used in astro.config.mjs and sanity.config.ts (no .env at config load time).
 * Runtime app code should import from here too, not from process.env.
 */
export const sanityProjectId = '2n2a70pe';
export const sanityDataset = 'production';
export const sanityApiVersion = '2024-01-01';
export const sanityStudioBasePath = '/admin';
