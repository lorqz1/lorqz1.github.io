<script lang="ts">
	import { PROFILE } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';
</script>

<section id="home" class="border-b border-rule pt-12 pb-14 sm:pt-20 sm:pb-20">
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div class="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
			<div class="lg:col-span-7">
				<h1
					class="font-display text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.35rem]"
				>
					{PROFILE.headline}
				</h1>

				<p class="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
					{PROFILE.summary}
				</p>

				<div class="mt-8 flex flex-wrap items-center gap-3.5">
					<a
						href="#projects"
						class="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-surface-raised no-underline transition-colors hover:bg-ink"
					>
						<span>Explore Projects</span>
						<Icon name="arrow-up-right" class="h-4 w-4" />
					</a>

					<a
						href="#contact"
						class="inline-flex items-center gap-2 rounded-full border border-rule bg-surface-raised px-5 py-2.5 text-sm font-semibold text-ink no-underline transition-colors hover:border-ink"
					>
						<span>Get in Touch</span>
					</a>

					<a
						href={PROFILE.githubUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-2.5 text-sm font-medium text-ink-muted no-underline transition-colors hover:text-ink"
					>
						<Icon name="github" class="h-4 w-4" />
						<span>GitHub</span>
					</a>
				</div>
			</div>

			<aside
				aria-label="Engineering systems pipeline overview"
				class="rounded-2xl border border-rule bg-surface-raised p-5 sm:p-6 lg:col-span-5"
			>
				<div class="flex items-center justify-between border-b border-rule pb-3">
					<span class="font-mono text-xs font-medium text-ink-muted">SYSTEMS ARCHITECTURE</span>
					<span class="inline-flex items-center gap-1.5 font-mono text-xs text-accent-ink">
						<span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
						<span>ACTIVE</span>
					</span>
				</div>

				<svg
					viewBox="0 0 400 220"
					class="mt-4 w-full"
					role="img"
					aria-label="Diagram connecting Field Hardware ESP32 to Cisco Network Infrastructure to Machine Learning and Web Dashboards"
				>
					<defs>
						<marker
							id="signal-arrow"
							viewBox="0 0 10 10"
							refX="8"
							refY="5"
							markerWidth="6"
							markerHeight="6"
							orient="auto-start-reverse"
						>
							<path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#B84421" />
						</marker>
					</defs>

					<!-- Connecting signal bus lines -->
					<path
						d="M 118 52 L 154 52"
						fill="none"
						stroke="#B84421"
						stroke-width="1.6"
						marker-end="url(#signal-arrow)"
					/>
					<path
						d="M 248 52 L 284 52"
						fill="none"
						stroke="#B84421"
						stroke-width="1.6"
						marker-end="url(#signal-arrow)"
					/>
					<path
						d="M 200 84 L 200 116"
						fill="none"
						stroke="#D8D2C5"
						stroke-width="1.5"
						stroke-dasharray="4 3"
					/>
					<path
						d="M 66 84 L 66 154 L 116 154"
						fill="none"
						stroke="#D8D2C5"
						stroke-width="1.5"
					/>
					<path
						d="M 334 84 L 334 154 L 284 154"
						fill="none"
						stroke="#D8D2C5"
						stroke-width="1.5"
					/>

					<!-- Node 1: Hardware & IoT -->
					<rect
						x="14"
						y="20"
						width="104"
						height="64"
						rx="8"
						fill="#F6F4EF"
						stroke="#17191C"
						stroke-width="1.4"
					/>
					<text x="26" y="42" fill="#993518" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">
						01 · EDGE
					</text>
					<text x="26" y="60" fill="#17191C" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="700">
						ESP32 &amp; IoT
					</text>
					<text x="26" y="74" fill="#4F545C" font-family="Hanken Grotesk, sans-serif" font-size="9.5">
						Sensors · Actuators
					</text>

					<!-- Node 2: Networking -->
					<rect
						x="156"
						y="20"
						width="92"
						height="64"
						rx="8"
						fill="#F6F4EF"
						stroke="#17191C"
						stroke-width="1.4"
					/>
					<text x="168" y="42" fill="#993518" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">
						02 · NET
					</text>
					<text x="168" y="60" fill="#17191C" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="700">
						Routing
					</text>
					<text x="168" y="74" fill="#4F545C" font-family="Hanken Grotesk, sans-serif" font-size="9.5">
						CCNA · CCNP
					</text>

					<!-- Node 3: ML & Web -->
					<rect
						x="286"
						y="20"
						width="100"
						height="64"
						rx="8"
						fill="#F6F4EF"
						stroke="#17191C"
						stroke-width="1.4"
					/>
					<text x="298" y="42" fill="#993518" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">
						03 · APP
					</text>
					<text x="298" y="60" fill="#17191C" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="700">
						ML &amp; Web
					</text>
					<text x="298" y="74" fill="#4F545C" font-family="Hanken Grotesk, sans-serif" font-size="9.5">
						CCTV · Streamlit
					</text>

					<!-- Bottom Synthesis Bus -->
					<rect
						x="118"
						y="118"
						width="164"
						height="76"
						rx="8"
						fill="#17191C"
					/>
					<circle cx="136" cy="138" r="3.5" fill="#B84421" />
					<text x="147" y="141" fill="#EEEAE1" font-family="JetBrains Mono, monospace" font-size="9.5">
						IPB · TRK-61
					</text>
					<text x="132" y="162" fill="#FAF9F6" font-family="Schibsted Grotesk, sans-serif" font-size="12.5" font-weight="700">
						Applied Engineering
					</text>
					<text x="132" y="179" fill="#D8D2C5" font-family="Hanken Grotesk, sans-serif" font-size="10">
						Telemetry · Inference · Ops
					</text>
				</svg>

				<dl class="mt-4 grid grid-cols-2 gap-3 border-t border-rule pt-4 text-xs">
					<div>
						<dt class="font-mono text-ink-muted">AFFILIATION</dt>
						<dd class="mt-0.5 font-medium text-ink">{PROFILE.university} · Batch 61</dd>
					</div>
					<div>
						<dt class="font-mono text-ink-muted">ORIGIN</dt>
						<dd class="mt-0.5 font-medium text-ink">{PROFILE.origin}</dd>
					</div>
				</dl>
			</aside>
		</div>
	</div>
</section>
