<script lang="ts">
	import {
		filterProjects,
		PROJECT_CATEGORIES,
		PROJECTS,
		type ProjectCategory
	} from '$lib/content/portfolio';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';

	let selectedCategory = $state<'all' | ProjectCategory>('all');
	const filteredProjects = $derived(filterProjects(selectedCategory));
</script>

<svelte:head>
	<title>Projects: Thevan Erlangga</title>
</svelte:head>

<section class="pt-10 pb-6 sm:pt-14">
	<div class="mx-auto max-w-[1080px] px-5">
		<a
			href="/"
			class="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
		>
			<Icon name="chevron-left" class="h-4 w-4" />
			<span>Back to Home</span>
		</a>

		<h1 class="mt-4 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold tracking-tight text-ink">
			Projects &amp; Media
		</h1>
		<p class="mt-2 max-w-2xl text-base text-ink-muted">
			Technical scope, live demos, repositories, and photo or video documentation for each build. Click any image to inspect full-size.
		</p>

		<div class="mt-6 flex flex-wrap items-center justify-between gap-4">
			<FilterBar
				options={PROJECT_CATEGORIES}
				selected={selectedCategory}
				onSelect={(id) => (selectedCategory = id)}
				label="Filter projects by category"
			/>

			<p class="font-mono text-xs text-ink-muted" aria-live="polite">
				Showing {filteredProjects.length} of {PROJECTS.length} projects
			</p>
		</div>
	</div>
</section>

<section class="py-6">
	<div class="mx-auto max-w-[1080px] space-y-7 px-5">
		{#if filteredProjects.length === 0}
			<p class="folio-card rounded-[18px] p-6 text-sm text-ink-muted">
				No projects match this category.
			</p>
		{:else}
			{#each filteredProjects as project, index (project.id)}
				<article id={project.id} class="folio-card project-entry scroll-mt-24 rounded-[18px] p-5 sm:p-7">
					<div class="flex flex-wrap items-start justify-between gap-3">
						<div>
							<h2 class="font-display text-2xl font-bold tracking-tight text-ink">
								{project.title}
							</h2>
							<p class="mt-1 text-sm font-medium text-ink-muted">
								{project.categoryLabel} · {project.subtitle}
							</p>
						</div>

						<span
							class="status-badge px-3 py-1 text-xs"
							data-variant={project.statusVariant}
						>
							{project.status}
						</span>
					</div>

					<ul class="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
						{#each project.highlights as bullet (bullet)}
							<li class="flex gap-2.5">
								<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
								<span>{bullet}</span>
							</li>
						{/each}
					</ul>

					<ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
						{#each project.tags as tag (tag)}
							<li class="rounded-md border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-ink">
								{tag}
							</li>
						{/each}
					</ul>

					<div class="mt-5">
						<ProjectMedia items={project.media} projectTitle={project.title} priority={index === 0} />
					</div>

					<div class="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
						<a
							href={project.demoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast no-underline transition-colors hover:bg-accent-hover sm:min-h-9"
						>
							<span>{project.demoLabel}</span>
							<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
						</a>

						<a
							href={project.repoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-control bg-canvas px-4 py-2 text-xs font-semibold text-ink no-underline transition-colors hover:bg-surface-alt sm:min-h-9"
						>
							<Icon name="github" class="h-3.5 w-3.5" />
							<span>View GitHub Repository</span>
						</a>
					</div>
				</article>
			{/each}
		{/if}
	</div>
</section>
