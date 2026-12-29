import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	backupFileContents,
	decodeNpub,
	decodeNsec,
	encodeNpub,
	encodeNsec,
	generateAccountKeys,
	isHexPubkey,
	previewSecretKey
} from '../src/lib/keys.ts';

test('generateAccountKeys returns a 32-byte secret, matching pubkey, npub and nsec', () => {
	const keys = generateAccountKeys();
	assert.equal(keys.sk.byteLength, 32);
	assert.equal(isHexPubkey(keys.pk), true);
	assert.equal(keys.npub.startsWith('npub1'), true);
	assert.equal(keys.nsec.startsWith('nsec1'), true);
	assert.equal(decodeNpub(keys.npub), keys.pk);
	assert.deepEqual(decodeNsec(keys.nsec), keys.sk);
});

test('encode helpers round-trip and reject the wrong bech32 type', () => {
	const keys = generateAccountKeys();
	assert.equal(encodeNpub(keys.pk), keys.npub);
	assert.equal(encodeNsec(keys.sk), keys.nsec);
	assert.equal(decodeNpub(keys.nsec), null);
	assert.equal(decodeNsec(keys.npub), null);
	assert.equal(decodeNpub('not-a-key'), null);
	assert.equal(decodeNsec('nsec1zzzz'), null);
});

test('previewSecretKey keeps the nsec/ncryptsec prefix and last 8 characters', () => {
	assert.equal(previewSecretKey('nsec1abcdefghijklmnop'), 'nsec1abcde ... ijklmnop');
	assert.equal(previewSecretKey('ncryptsec1abcdefghijklmnop'), 'ncryptsec1abcde ... ijklmnop');
});

test('backupFileContents writes npub, a blank line, then the secret', () => {
	assert.equal(backupFileContents('npub1example', 'nsec1secret'), 'npub1example\n\nnsec1secret');
});

test('isHexPubkey accepts only 64 lowercase hex chars', () => {
	assert.equal(
		isHexPubkey('3bf0c63fcb93463407af97a5e5ee64fa883d107ef9e558472c4eb9aaaefa459d'),
		true
	);
	assert.equal(
		isHexPubkey('3BF0C63FCB93463407AF97A5E5EE64FA883D107EF9E558472C4EB9AAAEFA459D'),
		false
	);
	assert.equal(isHexPubkey('npub1abc'), false);
});
