import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import NostrNetServices from '../../src/lib/NostrNetServices.svelte';
import { NOSTR_NET_SERVICES } from '../../src/lib/nostrNetServices.ts';

describe('NostrNetServices', () => {
	it('renders the post-onboarding nostr.net services with accessible links', () => {
		render(NostrNetServices);

		expect(screen.getByRole('heading', { name: 'More from nostr.net' })).toBeTruthy();
		expect(
			screen.getByText(
				'Keep exploring with the nostr.net directory and a few of our other Nostr services.'
			)
		).toBeTruthy();

		for (const service of NOSTR_NET_SERVICES) {
			const link = screen.getByRole('link', {
				name: `${service.name}: ${service.description} (opens in a new tab)`
			});
			expect(link.getAttribute('href')).toBe(service.href);
			expect(link.getAttribute('target')).toBe('_blank');
			expect(link.getAttribute('rel')).toBe('noopener noreferrer');
		}
	});
});
