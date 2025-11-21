<script lang="ts">
	import PACErrorLog from '$lib/components/PACErrorLog.svelte';
</script>

<svelte:head>
	<title>La PAC de Juju & Clochette - Compteur de pannes</title>
	<meta
		name="description"
		content="Suivez en temps réel les pannes de la pompe à chaleur de Juju & Clochette. Un système Arduino la redémarre automatiquement quand elle décide de faire une sieste."
	/>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900">
	<div class="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:py-16 md:py-20">
		<!-- Header -->
		<header class="space-y-4 text-center">
			<div class="text-6xl sm:text-7xl">❄️</div>
			<h1 class="text-4xl font-bold sm:text-5xl md:text-6xl">
				<span
					class="bg-gradient-to-r from-blue-200 via-cyan-200 to-blue-100 bg-clip-text text-transparent"
				>
					La PAC de Juju & Clochette
				</span>
			</h1>
			<p class="text-xl text-blue-200 sm:text-2xl">
				Une histoire de froid, de panne... et de redémarrage
			</p>
		</header>

		<!-- Description section -->
		<section
			class="space-y-4 rounded-xl border border-blue-400/20 bg-blue-900/30 p-6 backdrop-blur-sm sm:p-8"
		>
			<p class="text-base leading-relaxed text-blue-100 sm:text-lg">
				Bienvenue dans le monde glacé et chaotique de la PAC. Ci-dessous, vous verrez chaque fois
				que cette petite merveille technologique décide de faire une sieste non programmée.
				Heureusement, grâce à un système Arduino ingénieux (merci à Juju pour le génie ! 🤖), la PAC
				se redémarre automatiquement avant que la maison ne se transforme en congélateur.
			</p>
			<p class="text-sm text-blue-300 sm:text-base">
				Chaque heure affichée ci-dessous représente un moment où la PAC a paniqué et a dû être
				ressuscitée. Bienvenue en 2024, où même le chauffage a besoin d'une thérapie.
			</p>
		</section>

		<!-- Error log -->
		<section class="space-y-6">
			<div class="space-y-2">
				<h2 class="text-2xl font-bold text-blue-50 sm:text-3xl">Le journal des pannes</h2>
				<p class="text-sm text-blue-300">
					Les moments où ça s'est vraiment bien passé (ou pas du tout)
				</p>
			</div>
			<PACErrorLog />
		</section>

		<!-- Footer -->
		<footer class="space-y-3 border-t border-blue-400/20 pt-8 text-center">
			<p class="text-sm text-blue-400">
				💡 Le système Arduino redémarre la PAC automatiquement quand elle se plaint
			</p>
			<p class="text-xs text-blue-500">
				Temps moyen avant panique : À peu près le temps que tu mets à trouver tes chaussettes
			</p>
		</footer>
	</div>
</div>
