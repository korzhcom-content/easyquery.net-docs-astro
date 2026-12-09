// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeRapide from 'starlight-theme-rapide'
import starlightImageZoom from 'starlight-image-zoom'
import { rehypeLinks } from './plugins/rehype-links';
import { updateFrontmatter } from './plugins/update-frontmatter';
import getSidebar from "./tools/get-sidebar.js"
import analyticsHead from "./tools/analytics.js"
import starlightLinksValidator from 'starlight-links-validator'

const base = 'easyquery-net';
const site = 'https://docs.korzh.com';
const outDir = './dist/easyquery-net';

const plugins = [
	starlightThemeRapide(),
	starlightImageZoom(),
]

if (process.env.CHECK_LINKS) {
	plugins.push(starlightLinksValidator({
		errorOnFallbackPages: true,
		errorOnInconsistentLocale: false,
		errorOnRelativeLinks: true,
		errorOnInvalidHashes: true,
		errorOnLocalLinks: true,
		// The generated API reference (public/api/) is not a content page the validator knows. It sees article
		// links before rehype-links adds the base, so both forms.
		exclude: ["/api/**", `/${base}/api/**`],
		sameSitePolicy: "ignore",
	}));
}

// https://astro.build/config
export default defineConfig({
	site,
	base,
	outDir,
	trailingSlash: "never",
	integrations: [
		starlight({
			title: 'EasyQuery.NET',
			logo: {
				dark : './src/assets/korzh-docs-white.png',
				light: './src/assets/korzh-docs-black.png',
			},
			favicon: '/favicon.ico',
			head: analyticsHead,
			sidebar: [
				{ label: "Introduction", slug: "introduction" },
				...getSidebar("./src/content/docs/getting-started", true),
				...getSidebar("./src/content/docs/fundamentals", true),
				...getSidebar("./src/content/docs/tutorials", true),
				...getSidebar("./src/content/docs/how-to", true),
				...getSidebar("./src/content/docs/data-model-editor", true),
				{ label: "End-user's guide", slug: "end-user-guide" },
				...getSidebar("./src/content/docs/release-notes/", true),
				// Generated at build time into public/api/ by tools/apiref/build-api.mjs (docfx). The link names
				// index.html: docfx pages use relative asset links, and trailingSlash "never" would drop the slash.
				{ label: "API reference", link: "/api/index.html" },
				// The frozen 4.x / 5.x references (api-reference-4x/, -5x/, -previous-versions/) are still built,
				// so direct links to them keep working, but they are not listed.
			],
			customCss: [
				'./src/styles/index.css',
			],
			components: {
				Footer: './src/components/Footer.astro',
				SocialIcons: './src/components/SocialIcons.astro',
				Sidebar: './src/components/Sidebar.astro',
				SiteTitle: './src/components/SiteTitle.astro',
			},
			lastUpdated: true,
			plugins,
			expressiveCode: {
				themes: ['dark-plus', 'github-light']
			},
			tableOfContents: {
				minHeadingLevel: 2,
				maxHeadingLevel: 4,
			},
			credits: false,
		}),
	],
	markdown: {
		rehypePlugins: [[rehypeLinks, { base }]],
		remarkPlugins: [updateFrontmatter]
	}
});
