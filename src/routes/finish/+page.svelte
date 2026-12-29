<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { bunkerURI } from '#lib/store';
	import BasicLayout from '#lib/BasicLayout.svelte';
	import { accent, name, npub } from '#lib/store';
	import QrCode from '#lib/QrCode.svelte';
	import SeoHead from '#lib/SeoHead.svelte';
	import NostrNetServices from '#lib/NostrNetServices.svelte';
	import { SUGGESTED_NOSTR_APPS } from '#lib/nostrNetServices';

	onMount(() => {
		document.documentElement.style.setProperty('--accent-color', '#' + $accent);

		if ($name.length === 0) {
			goto('/');
		}
	});
</script>

<SeoHead
	title="Explore Nostr — start.nostr.net"
	description="Your Nostr account is ready. Open a client, then continue with nostr.net and related services."
	path="/finish"
	index={false}
/>

<BasicLayout>
	<div slot="content" class="animate-fade1">
		<!-- Welcome title -->
		<div class="border-accent relative mb-8 border-l-[0.9rem] pl-4 sm:-ml-8">
			<h1 class="font-bold">
				<div
					class="text-[3rem] leading-[1em] text-neutral-500 sm:text-[6rem] dark:text-neutral-400"
				>
					EXPLORE
				</div>
				<div
					class="text-[3.5rem] leading-[1em] break-words text-black sm:h-auto sm:text-[7rem] dark:text-white"
					id="tw"
				>
					NOSTR
				</div>
			</h1>
			{#if $bunkerURI}
				<div
					class="absolute top-8 right-0 hidden w-48 rotate-6 flex-col items-center text-center sm:flex"
				>
					<QrCode className="" data={$bunkerURI} />
					<span class="text-accent mt-4 text-sm">Scan the QrCode for quick login from mobile!</span>
				</div>
			{/if}
		</div>

		<!-- Intro text -->
		<div class="text-neutral-700 sm:w-[100%] dark:text-neutral-200">
			<p class="text-xl sm:w-[80%]">
				We're done, <strong>{$name}</strong>! Now you can start exploring Nostr, using a web
				application or by downloading an app. These are some suggestions for getting started
				immediately:
			</p>
			<div class="mt-8 grid grid-cols-2 gap-x-12 gap-y-6 sm:flex sm:flex-row sm:flex-wrap sm:gap-4">
				{#each SUGGESTED_NOSTR_APPS as app (app.name)}
					<a
						href={app.href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="{app.name}: {app.blurb}, {app.platform} (opens in a new tab)"
						class="flex w-[8.5rem] flex-col justify-self-center rounded-lg p-2 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-neutral-700"
					>
						<img src={app.icon} alt="" class="h-24" />
						<div class="mt-2 text-center">{app.name}</div>
						<div class="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">
							{app.blurb}
						</div>
						<div class="text-accent mt-2 text-center text-sm">{app.platform}</div>
					</a>
				{/each}
			</div>
			<p class="mt-8 text-neutral-500 sm:w-[80%] dark:text-neutral-400">
				This is only a quick selection of the 100+ applications that have already been built on
				Nostr, <a
					href="https://nostr.net"
					target="_blank"
					rel="noopener noreferrer"
					class="underline">discover them all</a
				>!
			</p>

			<NostrNetServices />

			<p class="mt-6 sm:w-[80%]">
				This is your web profile, you can share it anywhere and with anyone:<br />
				<a
					href="https://nostr.at/{$npub}"
					target="_blank"
					rel="noopener noreferrer"
					class="break-all underline">nostr.at/{$npub}</a
				>
			</p>
		</div>
	</div>
</BasicLayout>
