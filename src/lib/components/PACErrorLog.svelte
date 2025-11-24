<script lang="ts">
	import { onMount } from 'svelte';

	interface ErrorEvent {
		id: string;
		timestamp: number;
	}

	let errors = $state<ErrorEvent[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);

	function formatTime(timestamp: number): string {
		return new Date(timestamp).toLocaleTimeString('fr-FR', {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});
	}

	function formatDate(timestamp: number): string {
		return new Date(timestamp).toLocaleDateString('fr-FR', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}

	async function fetchFailLogs() {
		try {
			loading = true;
			error = null;
			const response = await fetch('/fail');

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			const data = await response.json();
			errors = data.logs || [];
		} catch (e) {
			console.error('Error fetching fail logs:', e);
			error = 'Impossible de charger les logs';
			errors = [];
		} finally {
			loading = false;
		}
	}

	onMount(() => {
		fetchFailLogs();
		// Rafraîchir toutes les 30 secondes
		const interval = setInterval(fetchFailLogs, 30000);
		return () => clearInterval(interval);
	});

	// Grouper les erreurs par jour (computed)
	$effect(() => {
		errorsByDay = errors.reduce(
			(acc, error) => {
				const dateKey = formatDate(error.timestamp);
				if (!acc[dateKey]) {
					acc[dateKey] = [];
				}
				acc[dateKey].push(error);
				return acc;
			},
			{} as Record<string, ErrorEvent[]>
		);

		sortedDays = Object.keys(errorsByDay).sort((a, b) => {
			const dateA = new Date(a).getTime();
			const dateB = new Date(b).getTime();
			return dateB - dateA;
		});
	});

	let errorsByDay = $state<Record<string, ErrorEvent[]>>({});
	let sortedDays = $state<string[]>([]);
</script>

<div class="space-y-8">
	<div class="text-center">
		<p class="text-sm font-semibold tracking-widest text-blue-400 uppercase">
			Compteur de pannes en direct
		</p>
		{#if loading}
			<p class="mt-4 text-2xl text-blue-300">Chargement...</p>
		{:else if error}
			<p class="mt-4 text-xl text-red-400">{error}</p>
		{:else}
			<p class="mt-4 text-5xl font-bold text-blue-50">{errors.length}</p>
			<p class="mt-2 text-xl text-blue-200">redémarrages d'urgence</p>
		{/if}
	</div>

	{#if !loading && !error}
		<div class="space-y-6">
			{#if sortedDays.length === 0}
				<p class="text-center text-blue-300">Aucune panne enregistrée pour le moment</p>
			{:else}
				{#each sortedDays as day (day)}
					<div class="space-y-3">
						<h3 class="text-lg font-semibold text-blue-100">{day}</h3>
						<div class="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
							{#each errorsByDay[day] as error (error.id)}
								<div class="rounded-lg border border-blue-400/30 bg-blue-950/50 px-4 py-3 shadow-sm">
									<time class="block text-sm font-bold text-blue-300"
										>{formatTime(error.timestamp)}</time
									>
									<p class="mt-1 text-xs text-blue-400/70">PAC en panique</p>
								</div>
							{/each}
						</div>
					</div>
				{/each}
			{/if}
		</div>
	{/if}
</div>
