import { apiError, json, withApi } from '@/lib/api.server';
import { STATION } from '@/lib/station';

/**
 * Proxies the AzureCast "now playing" endpoint so the browser never makes a
 * cross-origin / mixed-content request (the upstream VPS is plain HTTP, which
 * browsers block from this HTTPS page). Server-side fetch also sidesteps CORS.
 * Returns the upstream JSON on success; a 502 lets the client degrade to
 * "metadata unavailable" when the encoder is offline.
 */
export const loader = withApi(async () => {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 5000);

	try {
		const res = await fetch(STATION.nowPlayingUrl, {
			signal: controller.signal,
			headers: { accept: 'application/json' },
		});

		if (!res.ok) {
			return apiError(502, 'Upstream now-playing unavailable');
		}

		const data = await res.json();
		return json(data);
	} catch {
		return apiError(502, 'Upstream now-playing unreachable');
	} finally {
		clearTimeout(timeout);
	}
});
