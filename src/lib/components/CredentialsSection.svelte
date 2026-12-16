<script lang="ts">
	import {
		CERT_ISSUER_OPTIONS,
		CV,
		filterCertifications,
		PROFILE,
		type CertIssuer
	} from '$lib/content/portfolio';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Icon from '$lib/components/Icon.svelte';

	let selectedIssuer = $state<'all' | CertIssuer>('all');
	const filteredCerts = $derived(filterCertifications(selectedIssuer));
</script>

<section id="education" class="py-10 sm:py-12">
	<div class="mx-auto max-w-[1080px] px-5">
		<h2 class="font-display text-[clamp(1.5rem,2.5vw,1.95rem)] font-bold tracking-tight text-ink">
			Education &amp; Certifications
		</h2>
		<p class="mt-1 text-sm text-ink-muted">
			Academic background at IPB University alongside verified Cisco &amp; Google credentials.
		</p>

		<div class="mt-6 grid gap-5 md:grid-cols-2">
			<div class="flex flex-col gap-5">
				<article class="folio-card rounded-[18px] p-5 sm:p-6">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<h3 class="inline-flex items-center gap-2 font-display text-lg font-bold text-ink">
							<Icon name="graduation-cap" class="h-5 w-5 shrink-0 text-accent-ink" />
							<span>{PROFILE.university}</span>
						</h3>
						<span class="shrink-0 whitespace-nowrap font-mono text-xs text-accent-ink">
							{PROFILE.period}
						</span>
					</div>

					<p class="mt-3 text-sm font-semibold text-ink">{PROFILE.program}</p>
					<p class="mt-1 font-mono text-xs text-ink-muted">GPA: {PROFILE.gpa}</p>

					<div class="mt-5 border-t border-border pt-4">
						<h4 class="font-mono text-xs font-medium text-ink-muted">RELEVANT COURSEWORK</h4>
						<ul class="mt-2.5 flex flex-wrap gap-1.5">
							{#each PROFILE.coursework as course (course)}
								<li class="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-ink">
									{course}
								</li>
							{/each}
						</ul>
					</div>
				</article>

				<article class="folio-card rounded-[18px] p-5 sm:p-6">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<h3 class="inline-flex items-center gap-2 font-display text-lg font-bold text-ink">
							<Icon name="file-text" class="h-5 w-5 shrink-0 text-accent-ink" />
							<span>{CV.title}</span>
						</h3>
						<span class="font-mono text-xs text-ink-muted">PDF · 1 Page</span>
					</div>

					<p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
						{CV.summary}
					</p>

					<div class="mt-4 flex flex-wrap items-center gap-3">
						<a
							href={CV.pdfUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast no-underline transition-colors hover:bg-accent-hover sm:min-h-9"
						>
							<span>View CV (PDF)</span>
							<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
						</a>

						<a
							href={CV.pdfUrl}
							download={CV.downloadName}
							class="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-control bg-canvas px-4 py-2 text-xs font-semibold text-ink no-underline transition-colors hover:bg-surface-alt sm:min-h-9"
						>
							<Icon name="download" class="h-3.5 w-3.5" />
							<span>Download CV</span>
						</a>
					</div>
				</article>
			</div>

			<article class="folio-card rounded-[18px] p-5 sm:p-6">
				<div class="flex flex-wrap items-center justify-between gap-3">
					<h3 class="inline-flex items-center gap-2 font-display text-lg font-bold text-ink">
						<Icon name="award" class="h-5 w-5 shrink-0 text-accent-ink" />
						<span>Certifications</span>
					</h3>

					<FilterBar
						options={CERT_ISSUER_OPTIONS}
						selected={selectedIssuer}
						onSelect={(id) => (selectedIssuer = id)}
						label="Filter certifications by issuer"
						size="sm"
					/>
				</div>

				<ul class="mt-4 divide-y divide-border" aria-live="polite">
					{#each filteredCerts as cert (cert.id)}
						<li class="py-3.5 first:pt-0 last:pb-0">
							<div class="flex items-start justify-between gap-3">
								<div>
									<p class="text-sm font-semibold text-ink">{cert.title}</p>
									{#if cert.nativeTitle}
										<p class="mt-0.5 text-xs text-ink-muted">{cert.nativeTitle}</p>
									{/if}
									<p class="mt-0.5 text-xs text-ink-muted">
										{cert.issuer} · {cert.issued}
									</p>
									{#if cert.credentialId}
										<p class="mt-0.5 font-mono text-[11px] text-ink-muted">
											ID: {cert.credentialId}
										</p>
									{/if}
								</div>
								<span class="shrink-0 rounded-md border border-border bg-canvas px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-ink">
									{cert.code}
								</span>
							</div>

							<div class="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-semibold">
								<a
									href={cert.pdfUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex min-h-9 items-center gap-1 text-accent-ink hover:underline"
								>
									<span>View Certificate (PDF)</span>
									<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
								</a>

								<a
									href={cert.pdfUrl}
									download={cert.downloadName}
									class="inline-flex min-h-9 items-center gap-1 text-ink-muted hover:text-ink"
								>
									<Icon name="download" class="h-3.5 w-3.5" />
									<span>Download PDF</span>
								</a>
							</div>
						</li>
					{/each}
				</ul>
			</article>
		</div>
	</div>
</section>
