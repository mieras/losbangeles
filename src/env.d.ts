/// <reference types="astro/client" />
/// <reference types="@sanity/astro/module" />

interface ImportMetaEnv {
	/** Server-only — draft preview, webhooks, build scripts */
	readonly SANITY_API_TOKEN: string;
	readonly SANITY_PREVIEW_TOKEN: string;
	readonly NETLIFY_BUILD_HOOK?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
