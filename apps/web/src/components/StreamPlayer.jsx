import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { LOGO, STATION } from '@/lib/station';
import useNowPlaying from '@/hooks/useNowPlaying';

const BARS = [0.35, 0.7, 0.45, 0.9, 0.6, 1, 0.5, 0.8, 0.4, 0.65];

function Equalizer({ active }) {
    return (
        <div className="flex h-9 items-end gap-[3px]" aria-hidden="true">
            {BARS.map((h, i) => (
                <span
                    key={i}
                    className="w-[3px] origin-bottom rounded-full"
                    style={{
                        height: `${h * 100}%`,
                        background:
                            i % 3 === 0
                                ? 'hsl(var(--gold))'
                                : i % 3 === 1
                                  ? 'hsl(var(--signal))'
                                  : 'hsl(var(--hot-pink))',
                        animation: active ? `eq 900ms ${i * 80}ms ease-in-out infinite alternate` : 'none',
                        opacity: active ? 1 : 0.3,
                        transform: active ? undefined : 'scaleY(0.35)',
                    }}
                />
            ))}
        </div>
    );
}

export default function StreamPlayer() {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [buffering, setBuffering] = useState(false);
    const [error, setError] = useState('');
    const [volume, setVolume] = useState(0.8);
    const [muted, setMuted] = useState(false);
    const { status, data } = useNowPlaying();

    useEffect(() => {
        if (audioRef.current) audioRef.current.volume = muted ? 0 : volume;
    }, [volume, muted]);

    const toggle = async () => {
        const el = audioRef.current;
        if (!el) return;
        if (playing) {
            el.pause();
            el.removeAttribute('src');
            el.load();
            setPlaying(false);
            setBuffering(false);
            return;
        }
        setError('');
        setBuffering(true);
        el.src = `${STATION.streamUrl}?_=${Date.now()}`;
        try {
            await el.play();
            setPlaying(true);
        } catch {
            setError('Stream unavailable right now. Check the encoder or try again shortly.');
            setPlaying(false);
        } finally {
            setBuffering(false);
        }
    };

    const track = data?.title ?? (status === 'loading' ? 'Connecting to the studio…' : 'Rob Radio 204 — live stream');
    const artist = data?.artist ?? (status === 'offline' ? 'Metadata unavailable' : '');

    return (
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[hsl(var(--console))]/92 p-6 shadow-[0_30px_90px_-20px_hsla(28,96%,40%,0.45)] backdrop-blur-xl sm:p-8">
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                    background: 'linear-gradient(90deg, transparent, hsl(var(--gold)), hsl(var(--signal)), hsl(var(--hot-pink)), transparent)',
                }}
            />
            <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl"
                style={{ background: 'radial-gradient(circle, hsl(var(--flame) / 0.55), transparent 70%)' }}
            />
            <div
                className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full opacity-30 blur-3xl"
                style={{ background: 'radial-gradient(circle, hsl(var(--magenta) / 0.5), transparent 70%)' }}
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4 sm:contents">
                    <img
                        src={LOGO}
                        alt=""
                        className="hidden h-16 w-16 shrink-0 rounded-full object-cover ring-brand sm:block"
                    />
                    <button
                        type="button"
                        onClick={toggle}
                        aria-label={playing ? 'Stop the live stream' : 'Play the live stream'}
                        className="group flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full text-[hsl(var(--console))] transition-transform duration-200 hover:scale-[1.05] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--signal))]"
                        style={{
                            background: 'linear-gradient(145deg, hsl(var(--gold)) 0%, hsl(var(--signal)) 45%, hsl(var(--hot-pink)) 100%)',
                            boxShadow: '0 10px 40px -8px hsla(28, 96%, 50%, 0.7)',
                        }}
                    >
                        {buffering ? (
                            <Loader2 className="h-8 w-8 animate-spin" strokeWidth={2} />
                        ) : playing ? (
                            <Pause className="h-8 w-8" strokeWidth={2} fill="currentColor" />
                        ) : (
                            <Play className="ml-1 h-8 w-8" strokeWidth={2} fill="currentColor" />
                        )}
                    </button>
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-[hsl(var(--cream))]/70">
                        <span
                            className={`inline-block h-2 w-2 rounded-full ${playing ? 'animate-pulse bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-white/25'}`}
                        />
                        {playing ? 'On air' : 'Tap to listen'}
                        {data?.live && data.streamerName ? ` · ${data.streamerName}` : ''}
                    </div>
                    <p className="mt-2 truncate font-display text-3xl tracking-wide text-[hsl(var(--cream))] sm:text-4xl">
                        {track}
                    </p>
                    {artist ? <p className="truncate text-sm text-white/55">{artist}</p> : null}
                </div>

                <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                    <Equalizer active={playing} />
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setMuted((m) => !m)}
                            aria-label={muted ? 'Unmute' : 'Mute'}
                            className="text-white/60 transition-colors hover:text-[hsl(var(--signal))]"
                        >
                            {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                        </button>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={muted ? 0 : volume}
                            aria-label="Volume"
                            onChange={(e) => {
                                setMuted(false);
                                setVolume(Number(e.target.value));
                            }}
                            className="h-1 w-28 cursor-pointer appearance-none rounded-full bg-white/15 accent-[hsl(var(--signal))]"
                        />
                    </div>
                </div>
            </div>

            <div className="relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-xs text-white/50">
                <span className="font-medium text-[hsl(var(--gold))]/90">
                    {STATION.mountPoint} · {STATION.streamFormat}
                </span>
                <span>
                    Listeners:{' '}
                    {typeof data?.listeners === 'number' ? data.listeners : status === 'offline' ? '—' : '…'}
                </span>
                <a
                    href={STATION.streamUrl}
                    className="underline decoration-[hsl(var(--hot-pink))]/40 underline-offset-4 transition-colors hover:text-[hsl(var(--signal))]"
                >
                    Open raw stream (VLC / Winamp)
                </a>
            </div>

            {error ? <p className="relative mt-3 text-xs text-red-400">{error}</p> : null}

            <audio ref={audioRef} preload="none" onWaiting={() => setBuffering(true)} onPlaying={() => setBuffering(false)} />

            <style>{`@keyframes eq { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) { .origin-bottom { animation: none !important; } }`}</style>
        </div>
    );
}
