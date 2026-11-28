import { useEffect, useState } from 'react';
import { STATION } from '@/lib/station';

/**
 * Polls the AzureCast now-playing endpoint. Falls back gracefully when the
 * VPS is unreachable (CORS, offline, or not yet configured).
 */
export default function useNowPlaying(intervalMs = 15000) {
    const [state, setState] = useState({ status: 'loading', data: null });

    useEffect(() => {
        let cancelled = false;
        let timer;

        const load = async () => {
            try {
                const res = await fetch('/api/nowplaying', { cache: 'no-store' });
                if (!res.ok) throw new Error('bad response');
                const json = await res.json();
                const payload = Array.isArray(json) ? json[0] : json;
                const song = payload?.now_playing?.song;
                if (cancelled) return;
                setState({
                    status: 'ready',
                    data: {
                        title: song?.title || payload?.now_playing?.streamer_name || 'Live broadcast',
                        artist: song?.artist || STATION.name,
                        art: song?.art || null,
                        listeners: payload?.listeners?.current ?? null,
                        live: Boolean(payload?.live?.is_live),
                        streamerName: payload?.live?.streamer_name || '',
                    },
                });
            } catch {
                if (!cancelled) setState({ status: 'offline', data: null });
            }
        };

        load();
        timer = setInterval(load, intervalMs);
        return () => {
            cancelled = true;
            clearInterval(timer);
        };
    }, [intervalMs]);

    return state;
}
