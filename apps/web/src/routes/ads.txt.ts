import type { Route } from './+types/ads.txt';

export function loader(_args: Route.LoaderArgs) {
	return new Response('google.com, pub-1757570600672995, DIRECT, f08c47fec0942fa0\n', {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
