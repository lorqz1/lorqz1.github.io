<script lang="ts">
	import { CONTACT_CHANNELS, PROFILE } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';
</script>

<footer id="contact" class="bg-surface pt-16 pb-12 sm:pt-24">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div class="grid gap-10 lg:grid-cols-12 lg:items-start">
			<div class="lg:col-span-6">
				<h2 class="font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
					Let's build something reliable.
				</h2>
				<p class="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
					Open to internships, embedded &amp; IoT prototyping, network engineering roles, and applied machine learning collaborations.
				</p>

				<div class="mt-6 inline-flex items-center gap-2 text-sm text-ink-muted">
					<Icon name="map-pin" class="h-4 w-4 text-accent-ink" />
					<span>Originally from {PROFILE.origin} · Studying at {PROFILE.university}</span>
				</div>
			</div>

			<div class="lg:col-span-6">
				<ul class="divide-y divide-rule rounded-2xl border border-rule bg-surface-raised px-5 sm:px-6">
					{#each CONTACT_CHANNELS as channel (channel.id)}
						<li>
							<a
								href={channel.href}
								target={channel.external ? '_blank' : undefined}
								rel={channel.external ? 'noopener noreferrer' : undefined}
								class="group flex items-center justify-between gap-4 py-4 no-underline"
							>
								<div class="flex items-center gap-3.5">
									<span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule bg-paper text-ink transition-colors group-hover:border-accent group-hover:text-accent-ink">
										<Icon name={channel.icon} class="h-4 w-4" />
									</span>
									<div>
										<span class="block font-mono text-xs text-ink-muted">{channel.label}</span>
										<span class="mt-0.5 block text-sm font-semibold text-ink group-hover:text-accent-ink sm:text-base">
											{channel.value}
										</span>
									</div>
								</div>
								<Icon
									name="arrow-up-right"
									class="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
								/>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<div class="mt-14 flex flex-col items-start justify-between gap-3 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
			<p>© 2026 {PROFILE.name} (@{PROFILE.handle}). All rights reserved.</p>
			<p class="font-mono">Built with SvelteKit &amp; Tailwind CSS · 0 KB client-side JS</p>
		</div>
	</div>
</footer>
