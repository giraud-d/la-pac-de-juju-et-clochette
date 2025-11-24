import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

interface FailEvent {
	id: string;
	timestamp: number;
}

// POST /fail - Enregistre un nouveau timestamp
export const POST: RequestHandler = async ({ platform }) => {
	try {
		const KV = platform?.env?.FAIL_LOGS;

		if (!KV) {
			return json({ error: 'KV namespace not configured' }, { status: 500 });
		}

		const event: FailEvent = {
			id: crypto.randomUUID(),
			timestamp: Date.now()
		};

		// Récupérer les logs existants
		const existingLogsJson = await KV.get('logs');
		const existingLogs: FailEvent[] = existingLogsJson ? JSON.parse(existingLogsJson) : [];

		// Ajouter le nouveau log
		existingLogs.push(event);

		// Limiter à 100 derniers logs pour éviter de trop stocker
		const limitedLogs = existingLogs.slice(-100);

		// Sauvegarder dans KV
		await KV.put('logs', JSON.stringify(limitedLogs));

		return json({ success: true, event }, { status: 201 });
	} catch (error) {
		console.error('Error saving fail event:', error);
		return json({ error: 'Failed to save event' }, { status: 500 });
	}
};

// GET /fail - Récupère tous les timestamps
export const GET: RequestHandler = async ({ platform }) => {
	try {
		const KV = platform?.env?.FAIL_LOGS;

		if (!KV) {
			return json({ error: 'KV namespace not configured' }, { status: 500 });
		}

		const logsJson = await KV.get('logs');
		const logs: FailEvent[] = logsJson ? JSON.parse(logsJson) : [];

		// Trier par date décroissante
		const sortedLogs = logs.sort((a, b) => b.timestamp - a.timestamp);

		return json({ logs: sortedLogs });
	} catch (error) {
		console.error('Error fetching fail events:', error);
		return json({ error: 'Failed to fetch events' }, { status: 500 });
	}
};
