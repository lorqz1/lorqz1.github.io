<script lang="ts">
	import { CONTACT_CHANNELS, PROFILE } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';

	let copiedLabel = $state<string | null>(null);
	let copiedId = $state<string | null>(null);

	async function copyValue(id: string, label: string, text: string) {
		try {
			await navigator.clipboard.writeText(text);
			copiedId = id;
			copiedLabel = `${label} copied to clipboard.`;
			setTimeout(() => {
				if (copiedId === id) {
					copiedId = null;
					copiedLabel = null;
				}
			}, 1800);
		} catch {
			copiedLabel = null;
		}
	}
</script>

<footer id="contact" class="mt-16 border-t border-border bg-surface/85 py-12 backdrop-blur-sm">
	<div class="mx-auto max-w-[1080px] px-5">
		<div class="grid gap-8 md:grid-cols-12 md:items-center">
			<div class="md:col-span-6">
				<h2 class="font-display text-2xl font-bold tracking-tight text-ink">
					Contact
				</h2>
				<p class="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
					Reach out for internships, IoT hardware builds, network engineering roles, or machine learning projects.
				</p>
				<p class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
					<Icon name="map-pin" class="h-4 w-4 shrink-0 text-accent-ink" />
					<span>{PROFILE.name} · {PROFILE.origin}</span>
				</p>
			</div>

			<div class="flex flex-col gap-2.5 md:col-span-6">
				{#each CONTACT_CHANNELS as channel (channel.id)}
					<div class="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-2.5">
						<a
							href={channel.href}
							target={channel.external ? '_blank' : undefined}
							rel={channel.external ? 'noopener noreferrer' : undefined}
							class="inline-flex min-h-10 min-w-0 items-center gap-2.5 text-sm font-medium text-ink no-underline hover:text-accent-ink sm:min-h-8"
						>
							<Icon name={channel.icon} class="h-4 w-4 shrink-0 text-accent-ink" />
							<span class="truncate">{channel.value}</span>
						</a>

						{#if channel.copyText}
							{@const copyText = channel.copyText}
							<button
								type="button"
								onclick={() => copyValue(channel.id, channel.label, copyText)}
								aria-label={`Copy ${channel.label}`}
								class="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-md border border-border-control bg-surface px-3 py-1 font-mono text-xs text-ink transition-colors hover:border-accent hover:bg-surface-alt sm:min-h-8"
							>
								<Icon name={copiedId === channel.id ? 'check' : 'copy'} class="h-3.5 w-3.5" />
								<span>{copiedId === channel.id ? 'Copied' : 'Copy'}</span>
							</button>
						{:else}
							<a
								href={channel.href}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-10 shrink-0 items-center gap-1 px-1 font-mono text-xs font-semibold text-accent-ink no-underline hover:underline sm:min-h-8"
							>
								<span>Open</span>
								<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
							</a>
						{/if}
					</div>
				{/each}
				<p class="sr-only" aria-live="polite">{copiedLabel ?? ''}</p>
			</div>
		</div>

		<div class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-xs text-ink-muted">
			<p>© 2026 {PROFILE.name} (@{PROFILE.handle})</p>
			<div class="flex items-center gap-4">
				<a href="/" class="text-ink-muted hover:text-ink">Home</a>
				<a href="/projects/" class="text-ink-muted hover:text-ink">Projects</a>
			</div>
		</div>
	</div>
</footer>
