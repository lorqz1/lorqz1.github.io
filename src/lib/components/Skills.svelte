<script lang="ts">
	import { LANGUAGES, SKILL_GROUPS } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';
</script>

<section id="skills" class="border-b border-rule py-16 sm:py-24">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<div class="max-w-2xl">
				<h2 class="font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
					Technical Capabilities
				</h2>
				<p class="mt-3 text-base text-ink-muted">
					Core disciplines developed through laboratory coursework, Cisco enterprise networking tracks, and deployed hardware-software projects.
				</p>
			</div>
		</div>

		<div class="mt-10 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-2">
			{#each SKILL_GROUPS as group (group.id)}
				<div class="bg-surface-raised p-6 sm:p-8">
					<div class="flex items-center justify-between gap-3">
						<div class="flex items-center gap-2.5">
							<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rule bg-paper text-accent-ink">
								<Icon name={group.icon} class="h-4 w-4" />
							</span>
							<h3 class="font-display text-xl font-bold text-ink">
								{group.title}
							</h3>
						</div>
						<span class="shrink-0 whitespace-nowrap font-mono text-xs text-ink-muted">
							{group.domainCode}
						</span>
					</div>

					<ul class="mt-5 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li class="rounded-md border border-rule bg-paper px-3 py-1.5 text-sm font-medium text-ink">
								{item}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div class="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-rule bg-surface px-5 py-4">
			<span class="font-mono text-xs font-medium text-ink-muted">LANGUAGES</span>
			<ul class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
				{#each LANGUAGES as lang (lang.name)}
					<li class="flex items-baseline gap-2">
						<span class="font-semibold text-ink">{lang.name}</span>
						<span class="font-mono text-xs text-ink-muted">{lang.level}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
