import { useEffect, useState } from 'react';
import {
	CookieConsentCategory,
	isConsentGranted,
} from '@/lib/cookie-consent';

const ADSENSE_CLIENT = 'ca-pub-1757570600672995';
const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

/**
 * Loads the Google AdSense script into <head> only after the visitor grants
 * marketing consent through the cookie banner. Re-checks on consent changes so
 * the script loads as soon as the visitor accepts.
 */
export function AdSenseLoader() {
	const [allowed, setAllowed] = useState(false);

	useEffect(() => {
		const sync = () => setAllowed(isConsentGranted(CookieConsentCategory.Marketing));
		sync();
		window.addEventListener('cc:onConsent', sync);
		window.addEventListener('cc:onChange', sync);
		return () => {
			window.removeEventListener('cc:onConsent', sync);
			window.removeEventListener('cc:onChange', sync);
		};
	}, []);

	useEffect(() => {
		if (!allowed) return;

		// Avoid double-injecting on re-renders / consent toggles.
		if (document.querySelector(`script[data-adsense="${ADSENSE_CLIENT}"]`)) return;

		const script = document.createElement('script');
		script.async = true;
		script.src = ADSENSE_SRC;
		script.crossOrigin = 'anonymous';
		script.dataset.adsense = ADSENSE_CLIENT;
		document.head.appendChild(script);
	}, [allowed]);

	return null;
}
