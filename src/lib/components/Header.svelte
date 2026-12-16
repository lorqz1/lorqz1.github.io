<script lang="ts">
	import { NAV_ITEMS, PROFILE } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';
</script>

<a
	href="#main-content"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface-raised"
>
	Skip to main content
</a>

<div id="scroll-progress" aria-hidden="true"></div>

<header class="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-xs">
	<div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
		<a
			href="#home"
			class="group inline-flex items-baseline gap-2.5 text-ink no-underline"
		>
			<span class="font-display text-base font-bold tracking-tight sm:text-lg">
				{PROFILE.name}
			</span>
			<span class="font-mono text-xs text-ink-muted transition-colors group-hover:text-accent-ink">
				@{PROFILE.handle}
			</span>
		</a>

		<nav aria-label="Primary navigation" class="hidden items-center gap-7 md:flex">
			{#each NAV_ITEMS as item (item.id)}
				<a
					href={item.href}
					class="text-sm font-medium text-ink-muted no-underline transition-colors hover:text-ink"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-3">
			<a
				href="#contact"
				class="hidden rounded-full border border-ink bg-ink px-4 py-1.5 text-xs font-semibold text-surface-raised no-underline transition-colors hover:border-accent hover:bg-accent sm:inline-flex"
			>
				Contact
			</a>

			<button
				type="button"
				popovertarget="mobile-nav"
				aria-label="Open navigation menu"
				class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rule bg-surface-raised text-ink transition-colors hover:border-ink md:hidden"
			>
				<Icon name="menu" class="h-5 w-5" />
			</button>
		</div>
	</div>
</header>

<nav id="mobile-nav" popover aria-label="Mobile navigation">
	<div class="mb-3 flex items-center justify-between border-b border-rule pb-3">
		<span class="font-display text-sm font-bold text-ink">{PROFILE.name}</span>
		<button
			type="button"
			popovertarget="mobile-nav"
			popovertargetaction="hide"
			aria-label="Close navigation menu"
			class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule text-ink hover:border-ink"
		>
			<Icon name="x" class="h-4 w-4" />
		</button>
	</div>
	<ul class="flex flex-col gap-1">
		{#each NAV_ITEMS as item (item.id)}
			<li>
				<a
					href={item.href}
					class="block rounded-lg px-3 py-2.5 text-base font-medium text-ink no-underline transition-colors hover:bg-surface"
				>
					{item.label}
				</a>
			</li>
		{/each}
	</ul>
</nav>
