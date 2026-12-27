<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { bunkerURI } from '#lib/store';
	import BasicLayout from '#lib/BasicLayout.svelte';
	import { accent, name, npub } from '#lib/store';
	import QrCode from '#lib/QrCode.svelte';

	onMount(() => {
		document.documentElement.style.setProperty('--accent-color', '#' + $accent);

		if ($name.length === 0) {
			goto('/');
		}
	});
</script>

<BasicLayout>
	<div slot="content" class="animate-fade1">
		<!-- Welcome title -->
		<div class="relative mb-8 border-l-[0.9rem] border-accent pl-4 sm:-ml-8">
			<h1 class="font-bold">
				<div class="text-[3rem] leading-[1em] text-neutral-500 dark:text-neutral-400 sm:text-[6rem]">EXPLORE</div>
				<div class="break-words text-[3.5rem] leading-[1em] text-black dark:text-white sm:h-auto sm:text-[7rem]" id="tw">
					NOSTR
				</div>
			</h1>
			{#if $bunkerURI}
				<div
					class="absolute right-0 top-8 hidden w-48 rotate-6 flex-col items-center text-center sm:flex"
				>
					<QrCode className="" data={$bunkerURI} />
					<span class="mt-4 text-sm text-accent">Scan the QrCode for quick login from mobile!</span>
				</div>
			{/if}
		</div>

		<!-- Intro text -->
		<div class="text-neutral-700 dark:text-neutral-200 sm:w-[100%]">
			<p class="text-xl sm:w-[80%]">
				We're done, <strong>{$name}</strong>! Now you can start exploring Nostr, using a web
				application or by downloading an app. These are some suggestions for getting started
				immediately:
			</p>
			<div class="mt-8 grid grid-cols-2 gap-x-12 gap-y-6 sm:flex sm:flex-row sm:flex-wrap sm:gap-4">
				<a
					href="https://coracle.social"
					target="_blank"
					class="flex w-[8.5rem] flex-col justify-self-center rounded-lg p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700"
				>
					<img src="/icons/coracle.svg" alt="Coracle" class="h-24" />
					<div class="mt-2 text-center">Coracle</div>
					<div class="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">Social & Micro blogging</div>
					<div class="mt-2 text-center text-sm text-accent">Web app</div>
				</a>
				<a
					href="https://chachi.chat"
					target="_blank"
					class="flex w-[8.5rem] flex-col justify-self-center rounded-lg p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700"
				>
					<img src="/icons/chachi.svg" alt="Chachi" class="h-24" />
					<div class="mt-2 text-center">Chachi</div>
					<div class="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">Group conversations</div>
					<div class="mt-2 text-center text-sm text-accent">Web app</div>
				</a>
				<a
					href="https://olas.app"
					target="_blank"
					class="flex w-[8.5rem] flex-col justify-self-center rounded-lg p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700"
				>
					<img src="/icons/olas.svg" alt="Olas" class="h-24" />
					<div class="mt-2 text-center">Olas</div>
					<div class="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">Photo & video social</div>
					<div class="mt-2 text-center text-sm text-accent">Android / IOS</div>
				</a>
				<a
					href="https://nostur.com/"
					target="_blank"
					class="flex w-[8.5rem] flex-col justify-self-center rounded-lg p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700"
				>
					<img src="/icons/nostur.svg" alt="Wikistr" class="h-24" />
					<div class="mt-2 text-center">Nostur</div>
					<div class="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">Social & Micro blogging</div>
					<div class="mt-2 text-center text-sm text-accent">IOS / macOS</div>
				</a>
				<a
					href="https://jumble.social"
					target="_blank"
					class="flex w-[8.5rem] flex-col justify-self-center rounded-lg p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700"
				>
					<img src="/icons/jumble.svg" alt="Habla" class="h-24" />
					<div class="mt-2 text-center">Jumble.social</div>
					<div class="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">Social & Micro blogging</div>
					<div class="mt-2 text-center text-sm text-accent">Web app</div>
				</a>
			</div>
			<p class="mt-8 text-neutral-500 dark:text-neutral-400 sm:w-[80%]">
				This is only a quick selection of the 100+ applications that have already been built on
				Nostr, <a href="https://nostr.net" target="_blank" class="underline"
					>discover them all</a
				>!
			</p>

			<section class="mt-10 sm:w-[80%]" aria-labelledby="more-from-nostr-net">
				<div class="border-accent border-l-[0.9rem] pl-4">
					<h2
						id="more-from-nostr-net"
						class="text-[1.75rem] leading-[1.1em] font-bold text-black sm:text-[2.25rem] dark:text-white"
					>
						More from nostr.net
					</h2>
					<p class="mt-2 text-neutral-700 dark:text-neutral-200">
						Keep exploring with the nostr.net directory and a few of our other Nostr services.
					</p>
				</div>
				<div class="mt-6 grid gap-3 sm:grid-cols-3">
					<a
						href="https://nostr.net"
						target="_blank"
						class="border-accent flex flex-col rounded-lg border-2 bg-white p-4 hover:bg-neutral-200 sm:col-span-3 dark:bg-neutral-800 dark:hover:bg-neutral-700"
					>
						<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
							<span class="text-xl font-bold text-black dark:text-white">nostr.net</span>
							<span class="text-accent text-sm">Primary directory</span>
						</div>
						<div class="mt-1 text-neutral-700 dark:text-neutral-200">
							Primary Nostr directory &amp; resources hub
						</div>
						<div class="text-accent mt-2 text-sm">https://nostr.net</div>
					</a>
					<a
						href="https://my.nostr.net"
						target="_blank"
						class="flex flex-col rounded-lg p-4 hover:bg-neutral-200 dark:hover:bg-neutral-700"
					>
						<div class="font-bold text-black dark:text-white">my.nostr.net</div>
						<div class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
							Nostr Profile Manager
						</div>
						<div class="text-accent mt-2 text-sm">https://my.nostr.net</div>
					</a>
					<a
						href="https://relay.nostr.net"
						target="_blank"
						class="flex flex-col rounded-lg p-4 hover:bg-neutral-200 dark:hover:bg-neutral-700"
					>
						<div class="font-bold text-black dark:text-white">relay.nostr.net</div>
						<div class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
							Nostr relay (strfry)
						</div>
						<div class="text-accent mt-2 text-sm">https://relay.nostr.net</div>
					</a>
					<a
						href="https://agorism.space"
						target="_blank"
						class="flex flex-col rounded-lg p-4 hover:bg-neutral-200 dark:hover:bg-neutral-700"
					>
						<div class="font-bold text-black dark:text-white">agorism.space</div>
						<div class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Nostr marketplace</div>
						<div class="text-accent mt-2 text-sm">https://agorism.space</div>
					</a>
				</div>
			</section>

			<p class="mt-6 sm:w-[80%]">
				This is your web profile, you can share it anywhere and with anyone:<br />
				<a href="https://nostr.at/{$npub}" target="_blank" class="break-all underline"
					>nostr.at/{$npub}</a
				>
			</p>
		</div>
	</div>
</BasicLayout>
