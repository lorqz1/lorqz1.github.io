<script lang="ts">
	import { PROJECT_FILTERS, PROJECTS, type ProjectStatusVariant } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';

	const STATUS_CLASSES: Record<ProjectStatusVariant, string> = {
		ongoing: 'bg-emerald-100 text-emerald-900 border-emerald-300',
		live: 'bg-sky-100 text-sky-900 border-sky-300',
		archive: 'bg-surface text-ink-muted border-rule'
	};
</script>

<section id="projects" class="border-b border-rule py-16 sm:py-24">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div class="max-w-2xl">
			<h2 class="font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
				Selected Projects
			</h2>
			<p class="mt-3 text-base text-ink-muted">
				Hardware prototypes, machine learning pipelines, and web applications built across academic partnerships and independent engineering work.
			</p>
		</div>

		<div id="projects-filter" class="mt-8">
			<div role="radiogroup" aria-label="Filter projects by domain" class="flex flex-wrap gap-2">
				{#each PROJECT_FILTERS as filter, index (filter.id)}
					<input
						class="sr-only filter-radio"
						type="radio"
						name="project-category"
						id={filter.inputId}
						checked={index === 0}
					/>
					<label
						for={filter.inputId}
						class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rule bg-surface-raised px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink"
					>
						<span>{filter.label}</span>
						<span class="font-mono text-xs tabular-nums opacity-75">{filter.count}</span>
					</label>
				{/each}
			</div>

			<div class="mt-8 space-y-6">
				{#each PROJECTS as project (project.id)}
					<article
						data-project
						data-category={project.category}
						data-reveal
						class={project.featured
							? 'rounded-2xl border border-ink bg-surface-raised p-6 sm:p-8'
							: 'rounded-2xl border border-rule bg-surface-raised p-6 sm:p-7'}
					>
						<div class="grid gap-6 lg:grid-cols-12 lg:gap-8">
							<div class="lg:col-span-8">
								<div class="flex flex-wrap items-center gap-2.5">
									<span class="font-mono text-xs font-medium text-accent-ink">
										{project.categoryLabel}
									</span>
									<span
										class={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${STATUS_CLASSES[project.statusVariant]}`}
									>
										{project.status}
									</span>
								</div>

								<h3 class="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
									{project.title}
								</h3>
								<p class="mt-1 text-sm font-medium text-ink-muted">
									{project.subtitle}
								</p>

								<p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
									{project.summary}
								</p>

								<ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
									{#each project.tags as tag (tag)}
										<li
											class="rounded-md border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink"
										>
											{tag}
										</li>
									{/each}
								</ul>
							</div>

							<div class="flex flex-col justify-between gap-5 border-t border-rule pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
								<details class="spec-details rounded-xl border border-rule bg-paper p-3.5">
									<summary class="flex cursor-pointer items-center justify-between gap-2 text-sm font-semibold text-ink">
										<span>Technical Scope</span>
										<Icon name="chevron-down" class="spec-chevron h-4 w-4 text-ink-muted" />
									</summary>
									<ul class="mt-3 space-y-2 border-t border-rule pt-3 text-sm leading-relaxed text-ink-muted">
										{#each project.scope as point (point)}
											<li class="flex gap-2">
												<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
												<span>{point}</span>
											</li>
										{/each}
									</ul>
								</details>

								<div class="flex flex-wrap items-center gap-3">
									<a
										href={project.demoUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-surface-raised no-underline transition-colors hover:bg-accent"
									>
										<span>{project.demoLabel}</span>
										<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
									</a>

									<a
										href={project.repoUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper px-4 py-2 text-xs font-semibold text-ink no-underline transition-colors hover:border-ink"
									>
										<Icon name="github" class="h-3.5 w-3.5" />
										<span>Repository</span>
									</a>
								</div>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>
