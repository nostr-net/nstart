<script lang="ts">
	import {
		OG_IMAGE_ALT,
		OG_IMAGE_HEIGHT,
		OG_IMAGE_URL,
		OG_IMAGE_WIDTH,
		SITE_DESCRIPTION,
		SITE_NAME,
		SITE_TITLE,
		canonicalUrl,
		homeJsonLd,
		jsonLdScript
	} from '#lib/seo';

	export let title = SITE_TITLE;
	export let description = SITE_DESCRIPTION;
	export let path = '/';
	export let index = true;
	export let includeJsonLd = false;

	$: canonical = canonicalUrl(path);
	$: robots = index ? 'index,follow' : 'noindex,nofollow';
	$: jsonLd = includeJsonLd ? homeJsonLd() : null;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content={robots} />
	<link rel="canonical" href={canonical} />
	<link rel="describedby" href="/llms.txt" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={OG_IMAGE_URL} />
	<meta property="og:image:alt" content={OG_IMAGE_ALT} />
	<meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
	<meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={OG_IMAGE_URL} />
	<meta name="twitter:image:alt" content={OG_IMAGE_ALT} />
	{#if jsonLd}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- safe: content is JSON.stringify'd with `<` escaped -->
		{@html `<script type="application/ld+json">${jsonLdScript(jsonLd)}</` + `script>`}
	{/if}
</svelte:head>
