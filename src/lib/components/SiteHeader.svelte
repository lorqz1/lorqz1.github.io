<script lang="ts">
	import { page } from '$app/state';
	import { NAV_ITEMS, PROFILE } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';

	let menuOpen = $state(false);
	let theme = $state<'light' | 'dark'>('light');

	$effect(() => {
		theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
	});

	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Ignore storage errors in private browsing
		}
	}

	function isActive(href: string): boolean {
		if (href === '/') return page.url.pathname === '/';
		if (href.startsWith('/projects')) return page.url.pathname.startsWith('/projects');
		return false;
	}
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && menuOpen) menuOpen = false;
	}}
/>

<a
	href="#main-content"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
>
	Skip to content
</a>

<header
	class="sticky top-0 z-40 border-b border-border backdrop-blur-md"
	style="background-color: var(--header-bg);"
>
	<div class="mx-auto flex min-h-[68px] max-w-[1080px] items-center justify-between gap-4 px-5">
		<a href="/" class="inline-flex items-center gap-2.5 text-ink no-underline">
			<span
				class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-display text-sm font-bold tracking-tight text-accent-contrast"
			>
				{PROFILE.initials}
			</span>
			<span class="font-display text-base font-bold tracking-tight sm:text-[1.05rem]">
				{PROFILE.name}
			</span>
		</a>

		<div class="flex items-center gap-2 sm:gap-5">
			<nav aria-label="Primary navigation" class="hidden items-center gap-6 md:flex">
				{#each NAV_ITEMS as item (item.id)}
					<a
						href={item.href}
						aria-current={isActive(item.href) ? 'page' : undefined}
						class={isActive(item.href)
							? 'text-sm font-semibold text-accent-ink no-underline'
							: 'text-sm font-medium text-ink-muted no-underline transition-colors hover:text-ink'}
					>
						{item.label}
					</a>
				{/each}
			</nav>

			<button
				type="button"
				onclick={toggleTheme}
				aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
				class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-control bg-surface text-ink transition-colors hover:bg-surface-alt sm:h-9 sm:w-9"
			>
				<Icon name={theme === 'dark' ? 'sun' : 'moon'} class="h-4 w-4" />
			</button>

			<button
				type="button"
				onclick={() => (menuOpen = !menuOpen)}
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				class="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border-control bg-surface px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-alt md:hidden"
			>
				<Icon name={menuOpen ? 'x' : 'menu'} class="h-4 w-4" />
				<span>{menuOpen ? 'Close' : 'Menu'}</span>
			</button>
		</div>
	</div>

	{#if menuOpen}
		<nav
			id="mobile-menu"
			aria-label="Mobile navigation"
			class="border-t border-border bg-surface px-5 py-3 md:hidden"
		>
			<ul class="flex flex-col gap-1">
				{#each NAV_ITEMS as item (item.id)}
					<li>
						<a
							href={item.href}
							onclick={() => (menuOpen = false)}
							aria-current={isActive(item.href) ? 'page' : undefined}
							class={isActive(item.href)
								? 'block rounded-lg bg-accent-soft px-3 py-3 text-sm font-semibold text-accent-ink no-underline'
								: 'block rounded-lg px-3 py-3 text-sm font-medium text-ink no-underline hover:bg-surface-alt'}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</header>
