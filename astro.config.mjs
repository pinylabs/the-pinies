import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
	// The fonts are the @fontsource files that the lockfile installs, served from the site itself through Astro's fonts
	// option: no request to a font service, the first face preloaded, and fallbacks whose metrics match, so text does not move
	// when a face arrives. Each family keeps its licence, the SIL Open Font License; see the README.
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Fredoka",
			cssVariable: "--font-fredoka",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2"], weight: "400 700", style: "normal" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "Nunito",
			cssVariable: "--font-nunito",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2"], weight: "400 800", style: "normal" },
				],
			},
		},
	],
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	devToolbar: { enabled: false },
});
