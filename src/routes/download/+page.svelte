<script lang="ts">
	import { onMount } from 'svelte';

	import { goto } from '$app/navigation';
	import { accent, sk, npub, ncryptsec, backupDownloaded, name, password } from '#lib/store';
	import { isMobile } from '#lib/mobile';
	import TwoColumnLayout from '#lib/TwoColumnLayout.svelte';
	import ClipToCopy from '#lib/ClipToCopy.svelte';
	import CheckboxWithLabel from '#lib/CheckboxWithLabel.svelte';
	import ContinueButton from '#lib/ContinueButton.svelte';
	import DoneIcon from '#lib/DoneIcon.svelte';
	import SeoHead from '#lib/SeoHead.svelte';
	import { backupFileContents, encodeNsec, previewSecretKey } from '#lib/keys';

	let backupInitialized = false;
	let backupDone = false;
	let backupPrivKey = '';
	let encrypt = false;

	onMount(() => {
		document.documentElement.style.setProperty('--accent-color', '#' + $accent);

		if ($name.length === 0) {
			goto('/');
		}

		if ($password) {
			encrypt = true;
		}
	});

	function downloadBackup() {
		backupPrivKey = $ncryptsec || encodeNsec($sk);
		const blob = new Blob([backupFileContents($npub, backupPrivKey)], {
			type: 'text/plain'
		});
		const link = document.createElement('a');
		link.href = URL.createObjectURL(blob);
		link.download = 'nostr-private-key.txt';
		link.style.display = 'none';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		backupInitialized = true;
	}

	function navigateContinue() {
		$backupDownloaded = true;
		goto('/email');
	}
</script>

<SeoHead
	title="Back up your keys — start.nostr.net"
	description="Download your Nostr nsec or encrypted ncryptsec and store it somewhere safe."
	path="/download"
	index={false}
/>

<TwoColumnLayout>
	<div slot="intro">
		<div class="w-full sm:mr-10 sm:max-w-[350px]">
			<div class="border-accent mb-8 border-l-[0.9rem] pl-4 sm:-ml-8">
				<h1 class="font-bold">
					<div
						class="text-[3rem] leading-[1em] text-neutral-500 sm:text-[3rem] dark:text-neutral-400"
					>
						YOUR KEYS
					</div>
					<div
						class="text-[3.5rem] leading-[1em] break-words text-black sm:h-auto sm:text-[3.5rem] dark:text-white"
						id="tw"
					>
						ARE READY
					</div>
				</h1>
			</div>

			<div class="leading-5 text-neutral-700 sm:w-[90%] dark:text-neutral-300">
				<p class="">
					Well done <strong>{$name}</strong>, your Nostr profile is ready! Yes, it was that easy.
				</p>
				<p class="mt-6">
					On Nostr your keypair is identified by a unique string that starts with <em class="italic"
						>npub</em
					>. this is your public profile code you can share with anyone.
				</p>
				<p class="mt-6">
					Then there is the private key. It starts with <em class="italic">nsec</em>, and is used to
					control your profile and to publish notes. This must be kept absolutely secret.
				</p>
				<p class="mt-6">
					Now please download your <em class="italic">nsec</em> (it's a text file) and save it in a safe
					place, for example your password manager.
				</p>
			</div>
		</div>
	</div>

	<div slot="interactive">
		{#if !backupInitialized}
			<div class="text-xl">
				<div class="text-neutral-400 dark:text-neutral-400">Your npub is</div>
				<div class="break-words">
					<ClipToCopy textToCopy={$npub} confirmMessage="Copied!" />
				</div>
			</div>
		{/if}

		<div class="mt-10 flex flex-col justify-end">
			{#if !backupInitialized}
				{#if !encrypt}
					<button
						type="button"
						on:click={downloadBackup}
						class="bg-accent inline-flex w-full items-center justify-center rounded px-8 py-3 text-[1.3rem] text-white"
					>
						Save my nsec <img
							src="/icons/arrow-right.svg"
							alt=""
							class="mr-2 ml-4 h-5 w-5 rotate-90"
						/>
					</button>

					<button
						type="button"
						on:click={() => {
							encrypt = true;
						}}
						class="mt-2 text-center text-sm text-neutral-400 hover:underline dark:text-neutral-400"
						>I want to download the encrypted version</button
					>
				{/if}

				{#if encrypt}
					<label for="backup-password" class="sr-only">Password for encrypted backup</label>
					<!-- svelte-ignore a11y_autofocus -->
					<input
						id="backup-password"
						type="text"
						bind:value={$password}
						placeholder="Pick a password"
						required
						autocomplete="new-password"
						autofocus={!$isMobile}
						autocapitalize="off"
						class="input-hover-enabled w-full rounded border-2 border-neutral-300 bg-white px-4 py-2 text-xl text-black focus:border-neutral-700 focus:outline-none dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:focus:border-neutral-400"
					/>
					<button
						type="button"
						class="bg-accent mt-6 inline-flex w-full items-center justify-center rounded px-8 py-3 text-[1.3rem] text-white disabled:cursor-not-allowed disabled:bg-neutral-400"
						disabled={$ncryptsec === ''}
						on:click={downloadBackup}
					>
						Save my ncryptsec <img
							src="/icons/arrow-right.svg"
							alt=""
							class="mr-2 ml-4 h-5 w-5 rotate-90"
						/>
					</button>

					<button
						type="button"
						on:click={() => {
							encrypt = false;
							$password = '';
						}}
						class="mt-2 text-center text-sm text-neutral-400 hover:underline dark:text-neutral-500"
						>Nevermind, I want to download the plain nsec</button
					>
				{/if}
				<div class="mt-8 text-neutral-600 dark:text-neutral-300">
					From your nsec you can generate your npub, so it is the only information you really need
					to keep safe.
				</div>
			{:else}
				<div class="flex h-24 justify-center text-neutral-700 dark:text-neutral-300">
					<DoneIcon />
				</div>
				<div class="mt-10 text-neutral-600 dark:text-neutral-300">
					Now please open the file and check that the long string after your npub matches these
					starting and finishing characters:
					<div
						class="my-4 rounded bg-yellow-100 px-6 py-4 dark:bg-yellow-500 dark:text-neutral-950"
					>
						{previewSecretKey(backupPrivKey)}
					</div>
					{#if encrypt}
						Finally, copy the file in another safe place as additional backup and separately save
						the chosen password (<strong>{$password}</strong>).
					{:else}
						Finally, copy the file in another safe place as additional backup.
					{/if}
				</div>
				<div class="mt-8">
					<CheckboxWithLabel bind:checked={backupDone}>
						{#if encrypt}
							I saved the file and the password in a couple of safe places
						{:else}
							I saved the file in a couple of safe places
						{/if}
					</CheckboxWithLabel>
				</div>
				<button
					type="button"
					on:click={() => {
						backupInitialized = false;
						backupDone = false;
					}}
					class="mt-6 text-left text-sm text-neutral-400 hover:underline dark:text-neutral-400"
					>Do you need to download it again?</button
				>
			{/if}
		</div>

		<div class="mt-16 flex justify-center sm:justify-end">
			<ContinueButton
				onClick={navigateContinue}
				disabled={!backupDone && !$backupDownloaded}
				text="Continue"
			/>
		</div>
	</div>
</TwoColumnLayout>
