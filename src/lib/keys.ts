import { generateSecretKey, getPublicKey } from '@nostr/tools/pure';
import { decode, nsecEncode, npubEncode } from '@nostr/tools/nip19';

export type GeneratedAccountKeys = {
	sk: Uint8Array;
	pk: string;
	npub: string;
	nsec: string;
};

/** Create a fresh Nostr key pair using the same CSPRNG helper as the wizard. */
export function generateAccountKeys(): GeneratedAccountKeys {
	const sk = generateSecretKey();
	const pk = getPublicKey(sk);
	return {
		sk,
		pk,
		npub: npubEncode(pk),
		nsec: nsecEncode(sk)
	};
}

export function encodeNsec(sk: Uint8Array): string {
	return nsecEncode(sk);
}

export function encodeNpub(pk: string): string {
	return npubEncode(pk);
}

export function decodeNpub(npub: string): string | null {
	try {
		const decoded = decode(npub);
		return decoded.type === 'npub' ? decoded.data : null;
	} catch {
		return null;
	}
}

export function decodeNsec(nsec: string): Uint8Array | null {
	try {
		const decoded = decode(nsec);
		return decoded.type === 'nsec' ? decoded.data : null;
	} catch {
		return null;
	}
}

/** Truncated preview used on the backup step so users can confirm the downloaded file. */
export function previewSecretKey(str: string): string {
	let startCount = 10;
	if (str.startsWith('ncryptsec1')) {
		startCount = 15;
	}
	const firstPart = str.slice(0, startCount);
	const lastPart = str.slice(-8);
	return `${firstPart} ... ${lastPart}`;
}

export function backupFileContents(npub: string, secret: string): string {
	return `${npub}\n\n${secret}`;
}

export function isHexPubkey(value: string): boolean {
	return /^[a-f0-9]{64}$/.test(value);
}
