<script lang="ts">
	import { onMount } from 'svelte';
	import QRCodeStyling from 'qr-code-styling';

	export let className = '';
	export let data = '';

	let qrCodeContainer: HTMLDivElement | undefined;

	onMount(() => {
		const qrCode = new QRCodeStyling({
			width: 160,
			height: 160,
			data: data,
			image: '/images/qrcode-nostr.png',
			dotsOptions: {
				color: '#000000',
				type: 'rounded'
			},
			backgroundOptions: {
				color: '#ffffff'
			},
			imageOptions: {
				crossOrigin: 'anonymous',
				margin: 4
			}
		});

		if (qrCodeContainer) {
			qrCode.append(qrCodeContainer);
		}
	});
</script>

<div
	bind:this={qrCodeContainer}
	class={className}
	role="img"
	aria-label="QR code for bunker login"
></div>
