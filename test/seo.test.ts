import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	SITE_DESCRIPTION,
	SITE_TITLE,
	SITE_URL,
	canonicalUrl,
	homeJsonLd,
	jsonLdScript
} from '../src/lib/seo.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

test('canonical URLs stay on start.nostr.net', () => {
	assert.equal(canonicalUrl('/'), `${SITE_URL}/`);
	assert.equal(canonicalUrl('/yourself'), `${SITE_URL}/yourself`);
});

test('homepage JSON-LD includes WebApplication and HowTo', () => {
	const data = homeJsonLd();
	const types = data['@graph'].map((node: { '@type': string }) => node['@type']);
	assert.equal(types.includes('WebApplication'), true);
	assert.equal(types.includes('HowTo'), true);
	assert.equal(types.includes('WebSite'), true);

	const app = data['@graph'].find(
		(node: { '@type': string }) => node['@type'] === 'WebApplication'
	) as { url: string; isAccessibleForFree: boolean } | undefined;
	assert.ok(app);
	assert.equal(app.url, `${SITE_URL}/`);
	assert.equal(app.isAccessibleForFree, true);

	const howTo = data['@graph'].find((node: { '@type': string }) => node['@type'] === 'HowTo') as
		| { step: { position: number; text: string }[] }
		| undefined;
	assert.ok(howTo);
	assert.equal(howTo.step.length, 6);
	assert.equal(howTo.step[0].position, 1);
	assert.match(howTo.step[5].text, /nostr\.net/);
});

test('JSON-LD serializer escapes < so it cannot break out of a script tag', () => {
	const serialized = jsonLdScript({ html: '</script><script>alert(1)</script>' });
	assert.equal(serialized.includes('<'), false);
	assert.equal(serialized.includes('\\u003c'), true);
});

test('static SEO files describe start.nostr.net and the onboarding flow', () => {
	const robots = readFileSync(join(root, 'static/robots.txt'), 'utf8');
	const sitemap = readFileSync(join(root, 'static/sitemap.xml'), 'utf8');
	const llms = readFileSync(join(root, 'static/llms.txt'), 'utf8');

	assert.match(robots, /Sitemap: https:\/\/start\.nostr\.net\/sitemap\.xml/);
	assert.match(sitemap, /<loc>https:\/\/start\.nostr\.net\/<\/loc>/);
	assert.match(llms, /^# start\.nostr\.net/m);
	assert.match(llms, /Onboarding flow/);
	assert.match(llms, /https:\/\/nostr\.net/);
	assert.match(llms, /https:\/\/my\.nostr\.net/);
	assert.equal(SITE_TITLE.includes('Nostr'), true);
	assert.equal(SITE_DESCRIPTION.includes('Nostr'), true);
});
