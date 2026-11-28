import type { Route } from './+types/home';
import { seo, siteOriginFrom, absoluteUrl } from '@/lib/seo';
import { LOGO, STATION } from '@/lib/station';
import HomePage from '@/components/HomePage';

export function meta({ matches, location }: Route.MetaArgs) {
	const origin = siteOriginFrom(matches);
	const url = absoluteUrl(origin, location.pathname);

	return seo({ matches, location }, {
		title: 'Rob Radio 204 — Live from the Peg | Winnipeg Internet Radio',
		description:
			'Rob Radio 204 streams live free internet radio from Winnipeg, Manitoba. Live from the Peg — bold rock energy, no ads, no sign-up.',
		image: LOGO,
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'WebSite',
				name: STATION.name,
				url,
			},
			{
				'@context': 'https://schema.org',
				'@type': 'Organization',
				name: STATION.name,
				url,
				logo: LOGO,
				description: STATION.tagline,
				areaServed: STATION.city,
			},
		],
	});
}

export default function Home() {
	return <HomePage />;
}
