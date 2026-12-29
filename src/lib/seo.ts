export const SITE_URL = 'https://start.nostr.net';
export const SITE_NAME = 'start.nostr.net';
export const SITE_TITLE = 'Nostr — Get Started: Create Your Free Nostr Account';
export const SITE_DESCRIPTION =
	"New to Nostr? It's an open, decentralized social network that no company controls. Create your free Nostr account, back up your keys and log in to any Nostr app.";
export const OG_IMAGE_PATH = '/images/relay.png';
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;
export const OG_IMAGE_ALT = 'Illustration of Nostr relays transmitting signed notes between users';
export const OG_IMAGE_WIDTH = 986;
export const OG_IMAGE_HEIGHT = 930;

export function canonicalUrl(path = '/'): string {
	if (!path || path === '/') return `${SITE_URL}/`;
	return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function jsonLdScript(data: unknown): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function homeJsonLd() {
	const url = canonicalUrl('/');
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				name: SITE_NAME,
				url,
				inLanguage: 'en',
				description: SITE_DESCRIPTION,
				publisher: { '@id': `${SITE_URL}/#organization` }
			},
			{
				'@type': 'Organization',
				'@id': `${SITE_URL}/#organization`,
				name: 'nostr.net',
				url: 'https://nostr.net',
				logo: `${SITE_URL}/favicon.png`
			},
			{
				'@type': 'WebApplication',
				'@id': `${SITE_URL}/#app`,
				name: SITE_NAME,
				url,
				description: SITE_DESCRIPTION,
				applicationCategory: 'SocialNetworkingApplication',
				operatingSystem: 'Any',
				browserRequirements: 'Requires JavaScript',
				inLanguage: 'en',
				isAccessibleForFree: true,
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD'
				},
				image: OG_IMAGE_URL,
				publisher: { '@id': `${SITE_URL}/#organization` }
			},
			{
				'@type': 'HowTo',
				'@id': `${SITE_URL}/#howto`,
				name: 'How to create a Nostr account on start.nostr.net',
				description:
					'Create a Nostr key pair in your browser, set up a profile, back up your secret key, and start using any Nostr app.',
				totalTime: 'PT10M',
				supply: [
					{ '@type': 'HowToSupply', name: 'A modern web browser' },
					{ '@type': 'HowToSupply', name: 'A safe place to store your secret key' }
				],
				step: [
					{
						'@type': 'HowToStep',
						position: 1,
						name: 'Start the wizard',
						url: `${SITE_URL}/`,
						text: 'Open start.nostr.net and choose Let’s Start. The wizard creates your Nostr key pair in the browser.'
					},
					{
						'@type': 'HowToStep',
						position: 2,
						name: 'Present yourself',
						url: `${SITE_URL}/yourself`,
						text: 'Choose a display name. A picture, bio, and website are optional. No email or phone number is required.'
					},
					{
						'@type': 'HowToStep',
						position: 3,
						name: 'Back up your keys',
						url: `${SITE_URL}/download`,
						text: 'Download your nsec or encrypted ncryptsec and store it somewhere safe. Your npub is the public profile code you can share.'
					},
					{
						'@type': 'HowToStep',
						position: 4,
						name: 'Optional extra backups',
						url: `${SITE_URL}/email`,
						text: 'You can email yourself an encrypted ncryptsec, then optionally create a multi-signer bunker URL for Nostr Connect.'
					},
					{
						'@type': 'HowToStep',
						position: 5,
						name: 'Follow a few people',
						url: `${SITE_URL}/follow`,
						text: 'Follow suggested profiles so your first feed is not empty. You can change follows later in any Nostr app.'
					},
					{
						'@type': 'HowToStep',
						position: 6,
						name: 'Explore Nostr and nostr.net',
						url: `${SITE_URL}/finish`,
						text: 'Open a Nostr app with your new account, then visit nostr.net and related services such as my.nostr.net and relay.nostr.net.'
					}
				]
			}
		]
	};
}
