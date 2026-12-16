<script lang="ts" generics="T extends string">
	import type { FilterOption } from '$lib/content/portfolio';

	let {
		options,
		selected,
		onSelect,
		label,
		size = 'md'
	}: {
		options: readonly FilterOption<T>[];
		selected: T;
		onSelect: (id: T) => void;
		label: string;
		size?: 'sm' | 'md';
	} = $props();

	const sizing = $derived(
		size === 'sm'
			? 'min-h-10 sm:min-h-8 px-3 py-1 font-mono text-[11px]'
			: 'min-h-11 sm:min-h-9 px-3.5 py-1.5 text-xs'
	);
</script>

<div class="flex flex-wrap gap-2" role="group" aria-label={label}>
	{#each options as option (option.id)}
		{@const active = selected === option.id}
		<button
			type="button"
			aria-pressed={active}
			onclick={() => onSelect(option.id)}
			class={`${sizing} inline-flex items-center rounded-full border font-semibold transition-colors ${
				active
					? 'border-accent bg-accent text-accent-contrast'
					: 'border-border-control bg-surface text-ink hover:bg-surface-alt'
			}`}
		>
			{option.label}
		</button>
	{/each}
</div>
