<script lang="ts">
	import { CERTIFICATIONS, EDUCATION } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';
</script>

<section id="education" class="border-b border-rule py-16 sm:py-24">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div class="max-w-2xl">
			<h2 class="font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
				Education &amp; Certifications
			</h2>
			<p class="mt-3 text-base text-ink-muted">
				Academic foundation in applied computer engineering paired with industry networking and AI credentials.
			</p>
		</div>

		<div class="mt-10 grid gap-8 lg:grid-cols-12">
			<article class="rounded-2xl border border-rule bg-surface-raised p-6 sm:p-8 lg:col-span-5">
				<div class="flex items-center justify-between gap-3">
					<span class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-paper text-accent-ink">
						<Icon name="graduation-cap" class="h-5 w-5" />
					</span>
					<span class="font-mono text-xs font-medium text-accent-ink">
						{EDUCATION.period}
					</span>
				</div>

				<h3 class="mt-5 font-display text-2xl font-bold text-ink">
					{EDUCATION.institution}
				</h3>
				<p class="mt-1 text-sm font-medium text-ink-muted">
					{EDUCATION.faculty}
				</p>
				<p class="mt-3 text-base leading-relaxed text-ink">
					{EDUCATION.degree}
				</p>

				<div class="mt-6 border-t border-rule pt-5">
					<h4 class="font-mono text-xs font-medium text-ink-muted">RELEVANT COURSEWORK</h4>
					<ul class="mt-3 flex flex-wrap gap-2">
						{#each EDUCATION.coursework as course (course)}
							<li class="rounded-md border border-rule bg-paper px-2.5 py-1 text-xs font-medium text-ink">
								{course}
							</li>
						{/each}
					</ul>
				</div>
			</article>

			<div class="rounded-2xl border border-rule bg-surface-raised p-6 sm:p-8 lg:col-span-7">
				<div class="flex items-center justify-between gap-3 border-b border-rule pb-4">
					<div class="flex items-center gap-2.5">
						<Icon name="award" class="h-5 w-5 shrink-0 text-accent-ink" />
						<h3 class="font-display text-xl font-bold text-ink">Verified Certifications</h3>
					</div>
					<span class="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums text-ink-muted">
						{CERTIFICATIONS.length} CREDENTIALS
					</span>
				</div>

				<ul class="divide-y divide-rule">
					{#each CERTIFICATIONS as cert (cert.id)}
						<li class="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<p class="text-base font-semibold text-ink">{cert.title}</p>
								{#if cert.nativeTitle}
									<p class="mt-0.5 text-xs text-ink-muted">{cert.nativeTitle}</p>
								{/if}
								<p class="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
							</div>
							<span class="w-fit shrink-0 rounded-full border border-rule bg-paper px-3 py-1 font-mono text-xs font-medium text-ink">
								{cert.code}
							</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>
