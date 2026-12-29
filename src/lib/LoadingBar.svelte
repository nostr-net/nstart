<script lang="ts">
	export let progress = 0; // Progress percentage (0-100)
</script>

<div
	class="relative h-2 w-full rounded bg-gray-200"
	role="progressbar"
	aria-valuemin="0"
	aria-valuemax="100"
	aria-valuenow={Math.round(progress)}
	aria-label="Progress"
>
	<div
		class="loading-indicator bg-accent absolute h-full rounded transition-all"
		style="width: {progress}%; transition-duration: 1s"
	></div>
</div>
