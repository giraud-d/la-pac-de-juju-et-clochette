<script lang="ts">
	interface ErrorEvent {
		id: string;
		timestamp: number;
	}

	function generateId(): string {
		return crypto.randomUUID();
	}

	function generateRandomErrors(): ErrorEvent[] {
		const errors: ErrorEvent[] = [];
		const now = Date.now();

		// Générer 10 erreurs aléatoires pour chacun des 3 derniers jours
		for (let day = 0; day < 3; day++) {
			const dayStart = now - day * 24 * 60 * 60 * 1000;

			for (let i = 0; i < 10; i++) {
				const randomTime = dayStart + Math.random() * 24 * 60 * 60 * 1000;

				errors.push({
					id: generateId(),
					timestamp: randomTime
				});
			}
		}

		// Trier par date décroissante
		return errors.sort((a, b) => b.timestamp - a.timestamp);
	}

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

	const errors = generateRandomErrors();

	// Grouper les erreurs par jour
	const errorsByDay = errors.reduce(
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

	const sortedDays = Object.keys(errorsByDay).sort((a, b) => {
		const dateA = new Date(a).getTime();
		const dateB = new Date(b).getTime();
		return dateB - dateA;
	});
</script>

<div class="space-y-8">
	<div class="text-center">
		<p class="text-sm font-semibold tracking-widest text-blue-400 uppercase">
			Compteur de pannes en direct
		</p>
		<p class="mt-4 text-5xl font-bold text-blue-50">{errors.length}</p>
		<p class="mt-2 text-xl text-blue-200">redémarrages d'urgence</p>
	</div>

	<div class="space-y-6">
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
	</div>
</div>
