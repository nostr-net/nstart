import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	NOSTR_NET_SERVICES,
	SUGGESTED_NOSTR_APPS,
	formatNostrNetServicesEmail
} from '../src/lib/nostrNetServices.ts';

test('nostr.net services catalog keeps the four post-onboarding destinations', () => {
	assert.deepEqual(
		NOSTR_NET_SERVICES.map((service) => service.href),
		[
			'https://nostr.net',
			'https://my.nostr.net',
			'https://relay.nostr.net',
			'https://agorism.space'
		]
	);
	assert.equal(NOSTR_NET_SERVICES[0].primary, true);
	assert.equal(NOSTR_NET_SERVICES.filter((service) => service.primary).length, 1);
	for (const service of NOSTR_NET_SERVICES) {
		assert.equal(service.href.startsWith('https://'), true, service.id);
		assert.ok(service.name.length > 0);
		assert.ok(service.description.length > 0);
	}
});

test('backup email lists every nostr.net service with its URL', () => {
	const email = formatNostrNetServicesEmail();
	assert.match(email, /^More from nostr\.net:/);
	for (const service of NOSTR_NET_SERVICES) {
		assert.equal(email.includes(service.name), true, service.name);
		assert.equal(email.includes(service.href), true, service.href);
		assert.equal(email.includes(service.description), true, service.description);
	}
});

test('suggested apps keep the original finish-page destinations and correct names', () => {
	assert.deepEqual(
		SUGGESTED_NOSTR_APPS.map((app) => app.href),
		[
			'https://coracle.social',
			'https://chachi.chat',
			'https://olas.app',
			'https://nostur.com/',
			'https://jumble.social'
		]
	);
	assert.equal(SUGGESTED_NOSTR_APPS.find((app) => app.name === 'Nostur')?.alt, 'Nostur');
	assert.equal(
		SUGGESTED_NOSTR_APPS.find((app) => app.name === 'Jumble.social')?.alt,
		'Jumble.social'
	);
});
