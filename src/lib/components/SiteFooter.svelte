<script lang="ts">
	import { PROFILE } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';

	let copiedId = $state<string | null>(null);

	async function copyValue(id: string, text: string) {
		try {
			await navigator.clipboard.writeText(text);
			copiedId = id;
			setTimeout(() => {
				if (copiedId === id) copiedId = null;
			}, 1800);
		} catch {
			// Fallback: user can still click mailto / tel / link
		}
	}
</script>

<footer id="contact" class="mt-16 border-t border-border bg-surface/80 py-12 backdrop-blur-sm">
	<div class="mx-auto max-w-[1080px] px-5">
		<div class="grid gap-8 md:grid-cols-12 md:items-center">
			<div class="md:col-span-6">
				<h2 class="font-display text-2xl font-bold tracking-tight text-ink">
					Get in Touch
				</h2>
				<p class="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
					Open to Hardware &amp; IoT prototyping, network engineering roles, and machine learning collaborations.
				</p>
				<p class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
					<Icon name="map-pin" class="h-4 w-4 text-accent-ink" />
					<span>{PROFILE.name} · {PROFILE.origin}</span>
				</p>
			</div>

			<div class="flex flex-col gap-2.5 md:col-span-6">
				<div class="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-2.5">
					<a
						href={`mailto:${PROFILE.email}`}
						class="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink no-underline hover:text-accent-ink"
					>
						<Icon name="mail" class="h-4 w-4 shrink-0 text-accent-ink" />
						<span class="truncate">{PROFILE.email}</span>
					</a>
					<button
						type="button"
						onclick={() => copyValue('email', PROFILE.email)}
						class="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-accent hover:text-ink"
					>
						<Icon name={copiedId === 'email' ? 'check' : 'copy'} class="h-3.5 w-3.5" />
						<span>{copiedId === 'email' ? 'Copied' : 'Copy'}</span>
					</button>
				</div>

				<div class="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-2.5">
					<a
						href={PROFILE.whatsappHref}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink no-underline hover:text-accent-ink"
					>
						<Icon name="phone" class="h-4 w-4 shrink-0 text-accent-ink" />
						<span class="truncate">{PROFILE.phone}</span>
					</a>
					<button
						type="button"
						onclick={() => copyValue('phone', '+6281268629442')}
						class="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-accent hover:text-ink"
					>
						<Icon name={copiedId === 'phone' ? 'check' : 'copy'} class="h-3.5 w-3.5" />
						<span>{copiedId === 'phone' ? 'Copied' : 'Copy'}</span>
					</button>
				</div>

				<div class="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-2.5">
					<a
						href={PROFILE.githubUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink no-underline hover:text-accent-ink"
					>
						<Icon name="github" class="h-4 w-4 shrink-0 text-accent-ink" />
						<span>github.com/{PROFILE.handle}</span>
					</a>
					<a
						href={PROFILE.githubUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-accent-ink no-underline hover:underline"
					>
						<span>Open</span>
						<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
					</a>
				</div>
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
