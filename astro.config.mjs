// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import {
	sanityApiVersion,
	sanityDataset,
	sanityProjectId,
	sanityStudioBasePath,
} from './sanity.public.ts';

// https://astro.build/config
export default defineConfig({
    output: 'static',
    adapter: netlify(),
	integrations: [
		sanity({
			projectId: sanityProjectId,
			dataset: sanityDataset,
			studioBasePath: sanityStudioBasePath,
			apiVersion: sanityApiVersion,
			useCdn: false,
		}),
		react(),
	],
    vite: {
        plugins: [
            // Vite 7 creates the new server before closing the old one on restart,
            // so @netlify/vite-plugin's process-env duplicate guard fires as a false
            // positive.  Clear the stale flag first so the guard still catches genuine
            // duplicates within a single server instance.
            {
                name: 'netlify-restart-fix',
                enforce: 'pre',
                configureServer() {
                    delete process.env.__VITE_PLUGIN_NETLIFY_LOADED__;
                },
            },
            tailwindcss(),
        ],
    },
});