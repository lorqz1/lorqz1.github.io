<script lang="ts">
	import {
		CV,
		filterProjects,
		PROFILE,
		PROFILE_SNAPSHOT,
		PROJECT_CATEGORIES,
		SKILL_GROUPS,
		type ProjectCategory
	} from '$lib/content/portfolio';
	import CredentialsSection from '$lib/components/CredentialsSection.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';

	let selectedCategory = $state<'all' | ProjectCategory>('all');
	const filteredProjects = $derived(filterProjects(selectedCategory));
</script>

<section id="home" class="pt-10 pb-12 sm:pt-14 sm:pb-16">
	<div class="mx-auto grid max-w-[1080px] gap-8 px-5 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
		<div>
			<h1
				class="font-display text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink"
			>
				{PROFILE.headline}
			</h1>

			<p class="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
				{PROFILE.bio}
			</p>

			<div class="mt-6 flex flex-wrap items-center gap-3">
				<a
					href="/projects/"
					class="inline-flex min-h-11 items-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast no-underline motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 hover:bg-accent-hover"
				>
					View All Projects
				</a>

				<a
					href={CV.pdfUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-control bg-surface px-5 py-2.5 text-sm font-semibold text-ink no-underline transition-colors hover:bg-surface-alt"
				>
					<Icon name="file-text" class="h-4 w-4" />
					<span>View CV (PDF)</span>
				</a>

				<a
					href={PROFILE.githubUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-control bg-surface px-5 py-2.5 text-sm font-semibold text-ink no-underline transition-colors hover:bg-surface-alt"
				>
					<Icon name="github" class="h-4 w-4" />
					<span>GitHub @{PROFILE.handle}</span>
				</a>
			</div>
		</div>

		<aside aria-label="Profile snapshot" class="folio-card rounded-[18px] p-5 sm:p-6">
			<h2 class="font-display text-base font-bold text-ink">Profile Snapshot</h2>
			<dl class="mt-3 divide-y divide-border text-sm">
				{#each PROFILE_SNAPSHOT as row (row.label)}
					<div class="flex items-baseline justify-between gap-4 py-2.5">
						<dt class="shrink-0 text-ink-muted">{row.label}</dt>
						<dd class="text-right font-semibold text-ink">{row.value}</dd>
					</div>
				{/each}
			</dl>
		</aside>
	</div>
</section>

<section id="projects" class="py-10 sm:py-12">
	<div class="mx-auto max-w-[1080px] px-5">
		<div class="flex flex-wrap items-end justify-between gap-4">
			<div>
				<h2 class="font-display text-[clamp(1.5rem,2.5vw,1.95rem)] font-bold tracking-tight text-ink">
					Featured Projects
				</h2>
				<p class="mt-1 text-sm text-ink-muted">
					Hardware prototypes, calibrated machine learning, and web applications.
				</p>
			</div>

			<a
				href="/projects/"
				class="text-sm font-semibold text-accent-ink hover:underline"
			>
				See all project details &amp; media
			</a>
		</div>

		<div class="mt-5">
			<FilterBar
				options={PROJECT_CATEGORIES}
				selected={selectedCategory}
				onSelect={(id) => (selectedCategory = id)}
				label="Filter featured projects"
			/>
		</div>

		<p class="sr-only" aria-live="polite">
			Showing {filteredProjects.length} projects.
		</p>

		{#if filteredProjects.length === 0}
			<p class="mt-6 rounded-xl border border-border bg-surface p-6 text-sm text-ink-muted">
				No projects match this category.
			</p>
		{:else}
			<div class="mt-6 grid gap-5 md:grid-cols-2">
				{#each filteredProjects as project (project.id)}
					<article class="folio-card flex flex-col justify-between gap-4 rounded-[18px] p-5">
						<div>
							<ProjectMedia items={project.media} projectTitle={project.title} compact={true} />

							<div class="mt-4 flex flex-wrap items-center justify-between gap-2">
								<span class="font-mono text-xs font-medium text-accent-ink">
									{project.categoryLabel}
								</span>
								<span
									class="status-badge px-2.5 py-0.5 text-[11px]"
									data-variant={project.statusVariant}
								>
									{project.status}
								</span>
							</div>

							<h3 class="mt-2 font-display text-lg font-bold leading-snug text-ink">
								<a href={`/projects/#${project.id}`} class="hover:text-accent-ink">
									{project.title}
								</a>
							</h3>

							<p class="mt-2 text-sm leading-relaxed text-ink-muted">
								{project.summary}
							</p>
						</div>

						<div class="space-y-3 border-t border-border pt-3.5">
							<ul class="flex flex-wrap gap-1.5" aria-label="Tech stack">
								{#each project.tags as tag (tag)}
									<li class="rounded-md border border-border bg-surface-alt/70 px-2 py-0.5 font-mono text-[11px] text-ink">
										{tag}
									</li>
								{/each}
							</ul>

							<div class="flex flex-wrap items-center gap-4 text-xs font-semibold">
								<a
									href={`/projects/#${project.id}`}
									class="inline-flex min-h-9 items-center text-accent-ink hover:underline"
								>
									Details &amp; media
								</a>
								<a
									href={project.demoUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex min-h-9 items-center gap-1 text-ink hover:text-accent-ink"
								>
									<span>{project.demoLabel}</span>
									<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
								</a>
								<a
									href={project.repoUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex min-h-9 items-center gap-1 text-ink-muted hover:text-ink"
								>
									<Icon name="github" class="h-3.5 w-3.5" />
									<span>Repo</span>
								</a>
							</div>
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</div>
</section>

<section id="skills" class="py-10 sm:py-12">
	<div class="mx-auto max-w-[1080px] px-5">
		<h2 class="font-display text-[clamp(1.5rem,2.5vw,1.95rem)] font-bold tracking-tight text-ink">
			Technical Skills
		</h2>
		<p class="mt-1 text-sm text-ink-muted">
			Disciplines applied across coursework, Cisco networking tracks, and deployed builds.
		</p>

		<div class="mt-6 grid gap-5 md:grid-cols-2">
			{#each SKILL_GROUPS as group (group.id)}
				<div class="folio-card rounded-[18px] p-5 sm:p-6">
					<h3 class="font-display text-lg font-bold text-ink">{group.title}</h3>
					<ul class="mt-3.5 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li class="rounded-lg border border-border bg-canvas px-3 py-1.5 text-sm font-medium text-ink">
								{item}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<CredentialsSection />
