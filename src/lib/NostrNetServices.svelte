<script lang="ts">
	import { NOSTR_NET_SERVICES } from '#lib/nostrNetServices';

	const primary = NOSTR_NET_SERVICES.find((service) => service.primary);
	const others = NOSTR_NET_SERVICES.filter((service) => !service.primary);
</script>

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
		{#if primary}
			<a
				href={primary.href}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="{primary.name}: {primary.description} (opens in a new tab)"
				class="border-accent flex flex-col rounded-lg border-2 bg-white p-4 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:col-span-3 dark:bg-neutral-800 dark:hover:bg-neutral-700"
			>
				<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<span class="text-xl font-bold text-black dark:text-white">{primary.name}</span>
					<span class="text-accent text-sm">{primary.label}</span>
				</div>
				<div class="mt-1 text-neutral-700 dark:text-neutral-200">
					{primary.description}
				</div>
				<div class="text-accent mt-2 text-sm break-all">{primary.href}</div>
			</a>
		{/if}
		{#each others as service (service.id)}
			<a
				href={service.href}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="{service.name}: {service.description} (opens in a new tab)"
				class="flex flex-col rounded-lg border border-neutral-300 bg-white p-4 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-600 dark:bg-neutral-800 dark:hover:bg-neutral-700"
			>
				<div class="font-bold text-black dark:text-white">{service.name}</div>
				<div class="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
					{service.description}
				</div>
				<div class="text-accent mt-2 text-sm break-all">{service.href}</div>
			</a>
		{/each}
	</div>
</section>
