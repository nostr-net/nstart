export type NostrNetService = {
	id: string;
	name: string;
	href: string;
	label: string;
	description: string;
	primary?: boolean;
};

/** Services introduced after onboarding (PR #5). Keep URLs and labels stable. */
export const NOSTR_NET_SERVICES: NostrNetService[] = [
	{
		id: 'nostr-net',
		name: 'nostr.net',
		href: 'https://nostr.net',
		label: 'Primary directory',
		description: 'Primary Nostr directory & resources hub',
		primary: true
	},
	{
		id: 'my-nostr-net',
		name: 'my.nostr.net',
		href: 'https://my.nostr.net',
		label: 'Nostr Profile Manager',
		description: 'Nostr Profile Manager'
	},
	{
		id: 'relay-nostr-net',
		name: 'relay.nostr.net',
		href: 'https://relay.nostr.net',
		label: 'Nostr relay (strfry)',
		description: 'Nostr relay (strfry)'
	},
	{
		id: 'agorism-space',
		name: 'agorism.space',
		href: 'https://agorism.space',
		label: 'Nostr marketplace',
		description: 'Nostr marketplace'
	}
];

export const SUGGESTED_NOSTR_APPS = [
	{
		name: 'Coracle',
		href: 'https://coracle.social',
		icon: '/icons/coracle.svg',
		alt: 'Coracle',
		blurb: 'Social & Micro blogging',
		platform: 'Web app'
	},
	{
		name: 'Chachi',
		href: 'https://chachi.chat',
		icon: '/icons/chachi.svg',
		alt: 'Chachi',
		blurb: 'Group conversations',
		platform: 'Web app'
	},
	{
		name: 'Olas',
		href: 'https://olas.app',
		icon: '/icons/olas.svg',
		alt: 'Olas',
		blurb: 'Photo & video social',
		platform: 'Android / iOS'
	},
	{
		name: 'Nostur',
		href: 'https://nostur.com/',
		icon: '/icons/nostur.svg',
		alt: 'Nostur',
		blurb: 'Social & Micro blogging',
		platform: 'iOS / macOS'
	},
	{
		name: 'Jumble.social',
		href: 'https://jumble.social',
		icon: '/icons/jumble.svg',
		alt: 'Jumble.social',
		blurb: 'Social & Micro blogging',
		platform: 'Web app'
	}
] as const;

export function formatNostrNetServicesEmail(): string {
	const lines = ['More from nostr.net:'];
	for (const service of NOSTR_NET_SERVICES) {
		lines.push(`${service.name} — ${service.description}`);
		lines.push(service.href);
		lines.push('');
	}
	return lines.join('\n').trimEnd();
}
