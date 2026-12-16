<script lang="ts">
	import {
		CERTIFICATIONS,
		PROFILE,
		PROFILE_SNAPSHOT,
		PROJECT_CATEGORIES,
		PROJECTS,
		SKILL_GROUPS,
		type CertIssuer,
		type ProjectCategory,
		type ProjectStatusVariant
	} from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';
	import ProjectMedia from '$lib/components/ProjectMedia.svelte';

	let selectedCategory = $state<'all' | ProjectCategory>('all');
	let selectedIssuer = $state<'all' | CertIssuer>('all');

	const filteredProjects = $derived(
		selectedCategory === 'all'
			? PROJECTS
			: PROJECTS.filter((p) => p.category === selectedCategory)
	);

	const filteredCerts = $derived(
		selectedIssuer === 'all'
			? CERTIFICATIONS
			: CERTIFICATIONS.filter((c) => c.issuer === selectedIssuer)
	);

	const STATUS_STYLES: Record<ProjectStatusVariant, string> = {
		ongoing: 'border-amber-600/30 bg-amber-500/15 text-amber-800 dark:text-amber-300',
		live: 'border-emerald-600/30 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
		archive: 'border-border bg-surface-alt text-ink-muted'
	};
</script>

<!-- Hero + Profile Snapshot -->
<section id="home" class="pt-10 pb-12 sm:pt-14 sm:pb-16">
	<div class="mx-auto grid max-w-[1080px] gap-8 px-5 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
		<div>
			<span
				class="inline-flex items-center gap-2 rounded-full border border-border bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-ink"
			>
				<span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
				Open to Hardware, IoT, Networking &amp; ML Opportunities
			</span>

			<h1
				class="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink"
			>
				{PROFILE.headline}
			</h1>

			<p class="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
				{PROFILE.bio}
			</p>

			<div class="mt-6 flex flex-wrap items-center gap-3">
				<a
					href="/projects/"
					class="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast no-underline transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
				>
					<span>Explore Projects</span>
					<Icon name="arrow-right" class="h-4 w-4" />
				</a>

				<a
					href={PROFILE.githubUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink no-underline transition-colors hover:bg-surface-alt"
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

<!-- Featured Projects -->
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
				class="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
			>
				<span>See all project details &amp; media</span>
				<Icon name="arrow-right" class="h-4 w-4" />
			</a>
		</div>

		<div class="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter featured projects">
			{#each PROJECT_CATEGORIES as cat (cat.id)}
				<button
					type="button"
					aria-pressed={selectedCategory === cat.id}
					onclick={() => (selectedCategory = cat.id)}
					class={selectedCategory === cat.id
						? 'cursor-pointer rounded-full border border-accent bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-contrast transition-colors'
						: 'cursor-pointer rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-alt'}
				>
					{cat.label}
				</button>
			{/each}
		</div>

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
								class={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${STATUS_STYLES[project.statusVariant]}`}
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

						<div class="flex flex-wrap items-center gap-3 text-xs font-semibold">
							<a
								href={`/projects/#${project.id}`}
								class="inline-flex items-center gap-1 text-accent-ink hover:underline"
							>
								<span>Details &amp; media</span>
								<Icon name="arrow-right" class="h-3.5 w-3.5" />
							</a>
							<a
								href={project.demoUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 text-ink hover:text-accent-ink"
							>
								<span>{project.demoLabel}</span>
								<Icon name="arrow-up-right" class="h-3.5 w-3.5" />
							</a>
							<a
								href={project.repoUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
							>
								<Icon name="github" class="h-3.5 w-3.5" />
								<span>Repo</span>
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- Technical Skills -->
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

<!-- Education & Certifications -->
<section id="education" class="py-10 sm:py-12">
	<div class="mx-auto max-w-[1080px] px-5">
		<h2 class="font-display text-[clamp(1.5rem,2.5vw,1.95rem)] font-bold tracking-tight text-ink">
			Education &amp; Certifications
		</h2>
		<p class="mt-1 text-sm text-ink-muted">
			Academic background at IPB University alongside verified Cisco &amp; Google credentials.
		</p>

		<div class="mt-6 grid gap-5 md:grid-cols-2">
			<article class="folio-card rounded-[18px] p-5 sm:p-6">
				<div class="flex items-center justify-between gap-2">
					<span class="inline-flex items-center gap-2 font-display text-lg font-bold text-ink">
						<Icon name="graduation-cap" class="h-5 w-5 text-accent-ink" />
						<span>{PROFILE.university}</span>
					</span>
					<span class="font-mono text-xs text-accent-ink">{PROFILE.period}</span>
				</div>

				<p class="mt-3 text-sm font-semibold text-ink">{PROFILE.program}</p>

				<div class="mt-5 border-t border-border pt-4">
					<p class="font-mono text-xs font-medium text-ink-muted">RELEVANT COURSEWORK</p>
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
				<div class="flex flex-wrap items-center justify-between gap-3">
					<span class="inline-flex items-center gap-2 font-display text-lg font-bold text-ink">
						<Icon name="award" class="h-5 w-5 text-accent-ink" />
						<span>Certifications</span>
					</span>

					<div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter certifications by issuer">
						{#each [
							{ id: 'all', label: 'All (4)' },
							{ id: 'Cisco Networking Academy', label: 'Cisco (3)' },
							{ id: 'Google', label: 'Google (1)' }
						] as tab (tab.id)}
							<button
								type="button"
								aria-pressed={selectedIssuer === tab.id}
								onclick={() => (selectedIssuer = tab.id as 'all' | CertIssuer)}
								class={selectedIssuer === tab.id
									? 'cursor-pointer rounded-full bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold text-accent-contrast'
									: 'cursor-pointer rounded-full border border-border bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted hover:text-ink'}
							>
								{tab.label}
							</button>
						{/each}
					</div>
				</div>

				<ul class="mt-4 divide-y divide-border">
					{#each filteredCerts as cert (cert.id)}
						<li class="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
							<div>
								<p class="text-sm font-semibold text-ink">{cert.title}</p>
								{#if cert.nativeTitle}
									<p class="mt-0.5 text-xs text-ink-muted">{cert.nativeTitle}</p>
								{/if}
								<p class="mt-0.5 text-xs text-ink-muted">{cert.issuer}</p>
							</div>
							<span class="shrink-0 rounded-md border border-border bg-canvas px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-ink">
								{cert.code}
							</span>
						</li>
					{/each}
				</ul>
			</article>
		</div>
	</div>
</section>
