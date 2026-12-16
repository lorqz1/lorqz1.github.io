<script lang="ts">
	import {
		PROJECT_CATEGORIES,
		PROJECTS,
		type ProjectCategory,
		type ProjectStatusVariant
	} from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';

	let selectedCategory = $state<'all' | ProjectCategory>('all');

	const filteredProjects = $derived(
		selectedCategory === 'all'
			? PROJECTS
			: PROJECTS.filter((p) => p.category === selectedCategory)
	);

	const STATUS_STYLES: Record<ProjectStatusVariant, string> = {
		ongoing: 'border-amber-600/30 bg-amber-500/15 text-amber-800 dark:text-amber-300',
		live: 'border-emerald-600/30 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
		archive: 'border-border bg-surface-alt text-ink-muted'
	};
</script>

<svelte:head>
	<title>Projects — Thevan Erlangga</title>
</svelte:head>

<section class="pt-10 pb-6 sm:pt-14">
	<div class="mx-auto max-w-[1080px] px-5">
		<a
			href="/"
			class="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
		>
			<Icon name="chevron-left" class="h-4 w-4" />
			<span>Back to Home</span>
		</a>

		<h1 class="mt-4 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold tracking-tight text-ink">
			Projects &amp; Media
		</h1>
		<p class="mt-2 max-w-2xl text-base text-ink-muted">
			Detailed technical scope, live demos, repositories, and photo/video documentation slots for each build. Click any image to inspect full-size.
		</p>

		<div class="mt-6 flex flex-wrap items-center justify-between gap-4">
			<div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
				{#each PROJECT_CATEGORIES as cat (cat.id)}
					<button
						type="button"
						aria-pressed={selectedCategory === cat.id}
						onclick={() => (selectedCategory = cat.id)}
						class={selectedCategory === cat.id
							? 'cursor-pointer rounded-full border border-accent bg-accent px-4 py-1.5 text-xs font-semibold text-accent-contrast transition-colors'
							: 'cursor-pointer rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-alt'}
					>
						{cat.label}
					</button>
				{/each}
			</div>

			<p class="font-mono text-xs text-ink-muted" aria-live="polite">
				Showing {filteredProjects.length} of {PROJECTS.length} projects
			</p>
		</div>
	</div>
</section>

<section class="py-6">
	<div class="mx-auto max-w-[1080px] space-y-7 px-5">
		{#each filteredProjects as project (project.id)}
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
						class={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium ${STATUS_STYLES[project.statusVariant]}`}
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
					<ProjectMedia items={project.media} projectTitle={project.title} />
				</div>

				<div class="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
					<a
						href={project.demoUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast no-underline transition-colors hover:bg-accent-hover"
					>
						<span>{project.demoLabel}</span>
						<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
					</a>

					<a
						href={project.repoUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-4 py-2 text-xs font-semibold text-ink no-underline transition-colors hover:bg-surface-alt"
					>
						<Icon name="github" class="h-3.5 w-3.5" />
						<span>View GitHub Repository</span>
					</a>
				</div>
			</article>
		{/each}
	</div>
</section>
