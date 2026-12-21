import React from 'react';
import { Flame, Mic2, Radio, Waves, Zap } from 'lucide-react';
import Reveal from '@/components/Reveal';
import StreamPlayer from '@/components/StreamPlayer';
import MyTunerWidget from '@/components/MyTunerWidget';
import { LOGO, STATION, WINNIPEG_SKYLINE } from '@/lib/station';
import { openCookiePreferences } from '@/lib/cookie-consent';

const SCHEDULE = [
    {
        day: 'Weekdays',
        time: '6:00am – 4:00am CT',
        show: 'Daily broadcasts',
        note: 'Multiple broadcasts may be made each day, with the signal running between 6:00am and 4:00am.',
    },
    {
        day: 'Weekends',
        time: '6:00am – 3:00am CT',
        show: 'Weekend broadcasts',
        note: 'Multiple broadcasts may be made on the weekends, with the signal running between 6:00am and 3:00am.',
    },
    {
        day: 'Special appearances',
        time: 'From time to time',
        show: 'DJ Mar',
        note: 'DJ Mar drops in on the show from time to time — keep it locked for her guest sets.',
        featured: true,
    },
];

const LISTEN_APPS = [
    {
        name: 'myTuner',
        logo: '/apps/mytuner.jpg',
        blurb: 'Smart speakers, phones and smart TVs',
        href: 'https://mytuner-radio.com/radio/rob-radio-204-canada-523992/',
    },
    {
        name: 'TuneIn',
        logo: '/apps/tunein.png',
        blurb: 'Smart speakers, phones and smart TVs',
        href: 'https://tunein.com/radio/Rob-Radio-204-s362504/',
    },
    {
        name: 'Google Play',
        logo: '/apps/google-play.png',
        blurb: 'Grab the Android app on the Play Store',
        href: 'https://play.google.com/store/apps/details?id=com.robradio204.app',
    },
];

const TICKER = [
    'Live from the Peg',
    'Winnipeg, MB',
    'Rob Radio 204',
    'No ads. No paywall.',
    'Manitoba independent radio',
    STATION.streamFormat,
];

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[hsl(var(--stage))] text-[hsl(var(--cream))]">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
                <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-5 py-3">
                    <a href="#top" className="flex items-center gap-3">
                        <img
                            src={LOGO}
                            alt="Rob Radio 204 logo"
                            className="h-12 w-12 rounded-full object-cover ring-brand sm:h-14 sm:w-14"
                        />
                        <div className="leading-none">
                            <span className="font-display block text-2xl text-[hsl(var(--cream))] sm:text-3xl">
                                {STATION.name}
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[hsl(var(--signal))]">
                                {STATION.slogan}
                            </span>
                        </div>
                    </a>
                    <nav className="hidden items-center gap-7 text-sm font-medium text-white/65 md:flex">
                        <a href="#listen" className="transition-colors hover:text-[hsl(var(--signal))]">
                            Listen
                        </a>
                        <a href="#schedule" className="transition-colors hover:text-[hsl(var(--signal))]">
                            Schedule
                        </a>
                        <a href="#about" className="transition-colors hover:text-[hsl(var(--hot-pink))]">
                            About
                        </a>
                        <a href="#contact" className="transition-colors hover:text-[hsl(var(--gold))]">
                            Contact
                        </a>
                    </nav>
                    <a
                        href="#listen"
                        className="inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 font-display text-lg text-black transition-transform hover:scale-[1.03] active:scale-[0.98]"
                        style={{
                            background: 'linear-gradient(105deg, hsl(var(--gold)), hsl(var(--signal)), hsl(var(--hot-pink)))',
                        }}
                    >
                        Play live
                    </a>
                </div>
            </header>

            {/* Hero — Winnipeg skyline + brand energy */}
            <section id="top" className="relative flex min-h-[100dvh] items-end overflow-hidden pb-16 pt-28 sm:items-center sm:pb-24">
                <img
                    src={WINNIPEG_SKYLINE}
                    alt="Winnipeg skyline and Canadian Museum for Human Rights at dusk"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-40 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[hsl(var(--stage))]" />
                <div
                    className="absolute inset-0 opacity-80"
                    style={{
                        background:
                            'radial-gradient(ellipse 70% 50% at 20% 40%, hsla(28,96%,50%,0.35), transparent 55%), radial-gradient(ellipse 50% 45% at 90% 20%, hsla(330,85%,50%,0.28), transparent 50%)',
                    }}
                />
                {/* Bottom skyline silhouette glow */}
                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
                    style={{
                        background: 'linear-gradient(to top, hsl(var(--stage)), transparent)',
                    }}
                />

                <div className="relative mx-auto grid w-full max-w-[90rem] gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                    <div>
                        <Reveal>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.35em] text-[hsl(var(--gold))] backdrop-blur">
                                <Zap className="h-3.5 w-3.5 text-[hsl(var(--signal))]" strokeWidth={2.5} />
                                {STATION.city}
                            </div>
                        </Reveal>
                        <Reveal delay={0.06}>
                            <h1 className="mt-6 font-display text-[clamp(4rem,14vw,9.5rem)] leading-[0.88] text-[hsl(var(--cream))]">
                                Rob
                                <span className="text-gradient-flame"> Radio 204</span>
                            </h1>
                        </Reveal>
                        <Reveal delay={0.12}>
                            <p className="mt-2 font-display text-[clamp(1.75rem,5vw,3.25rem)] tracking-[0.08em] text-[hsl(var(--signal))]">
                                {STATION.slogan}
                            </p>
                        </Reveal>
                        <Reveal delay={0.18}>
                            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
                                Independent internet radio blasting out of Winnipeg. Guitar-driven energy, prairie grit, and
                                daily broadcasts with zero ads — press play and ride the Peg.
                            </p>
                        </Reveal>
                        <Reveal delay={0.24}>
                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href="#listen"
                                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 font-display text-xl text-black transition-transform hover:scale-[1.03] active:scale-[0.98]"
                                    style={{
                                        background:
                                            'linear-gradient(105deg, hsl(var(--gold)) 0%, hsl(var(--signal)) 50%, hsl(var(--hot-pink)) 100%)',
                                        boxShadow: '0 12px 40px -10px hsla(28, 96%, 50%, 0.65)',
                                    }}
                                >
                                    <Flame className="h-5 w-5" strokeWidth={2.25} />
                                    Tune in now
                                </a>
                                <a
                                    href="#about"
                                    className="inline-flex min-h-[48px] items-center rounded-full border border-white/25 bg-white/5 px-6 font-display text-xl text-[hsl(var(--cream))] backdrop-blur transition-colors hover:border-[hsl(var(--hot-pink))]/50 hover:bg-white/10"
                                >
                                    The story
                                </a>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={0.2}>
                        <div className="relative mx-auto max-w-md lg:max-w-none">
                            <div
                                className="absolute -inset-6 rounded-full opacity-70 blur-2xl"
                                style={{
                                    background:
                                        'conic-gradient(from 180deg, hsl(var(--gold)), hsl(var(--signal)), hsl(var(--hot-pink)), hsl(var(--magenta)), hsl(var(--gold)))',
                                }}
                            />
                            <img
                                src={LOGO}
                                alt="Rob Radio 204 — Live from the Peg logo with flaming guitar"
                                className="relative mx-auto w-full max-w-sm drop-shadow-[0_20px_60px_rgba(0,0,0,0.65)] lg:max-w-md"
                            />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Player band */}
            <section id="listen" className="relative scroll-mt-24 bg-stage-glow py-16 sm:py-20">
                <div className="mx-auto max-w-[72rem] px-5">
                    <Reveal>
                        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[hsl(var(--hot-pink))]">
                                    On air
                                </p>
                                <h2 className="mt-2 font-display text-4xl text-[hsl(var(--cream))] sm:text-5xl">
                                    Stream the signal
                                </h2>
                            </div>
                            <p className="max-w-xs text-sm text-white/50">
                                Audio only. Free forever. Works in the browser or any MP3-capable player.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <StreamPlayer />
                    </Reveal>
                    <Reveal delay={0.12}>
                        <div className="mt-12">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[hsl(var(--gold))]">
                                Listen anywhere
                            </p>
                            <h3 className="mt-2 font-display text-3xl text-[hsl(var(--cream))] sm:text-4xl">
                                Rob Radio 204 is on your favourite apps
                            </h3>
                            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
                                Find us on myTuner and TuneIn for smart devices and TVs, and download us from the Google Play
                                Store. Wherever you are, the Peg is just a tap away.
                            </p>
                            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                                {LISTEN_APPS.map((app) => {
                                    const Card = app.href ? 'a' : 'div';
                                    const linkProps = app.href
                                        ? { href: app.href, target: '_blank', rel: 'noopener noreferrer' }
                                        : {};

                                    return (
                                        <li key={app.name}>
                                            <Card
                                                {...linkProps}
                                                className="flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-[hsl(var(--signal))]/50"
                                            >
                                                <img
                                                    src={app.logo}
                                                    alt={`${app.name} logo`}
                                                    className="h-16 w-24 shrink-0 rounded-xl bg-white object-contain"
                                                />
                                                <div>
                                                    <p className="font-display text-xl text-[hsl(var(--cream))]">{app.name}</p>
                                                    <p className="text-xs text-white/55">{app.blurb}</p>
                                                </div>
                                            </Card>
                                        </li>
                                    );
                                })}
                            </ul>
                            <div className="mt-6">
                                <MyTunerWidget />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Ticker */}
            <div
                className="overflow-hidden border-y border-black/20 py-3.5"
                style={{
                    background: 'linear-gradient(90deg, hsl(var(--gold)), hsl(var(--signal)) 40%, hsl(var(--hot-pink)) 75%, hsl(var(--magenta)))',
                }}
            >
                <div className="flex">
                    {[0, 1].map((copy) => (
                        <div
                            key={copy}
                            className="flex shrink-0 animate-[ticker_30s_linear_infinite] items-center gap-10 pr-10"
                            aria-hidden={copy === 1}
                        >
                            {TICKER.concat(TICKER).map((t, i) => (
                                <span
                                    key={`${copy}-${i}`}
                                    className="font-display whitespace-nowrap text-base tracking-[0.2em] text-black"
                                >
                                    {t} <span className="px-3 opacity-50">//</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
                <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-100%); } }
          @media (prefers-reduced-motion: reduce) { .animate-\\[ticker_30s_linear_infinite\\] { animation: none; } }`}</style>
            </div>

            {/* About */}
            <section id="about" className="scroll-mt-24 bg-[hsl(var(--stage))] py-24">
                <div className="mx-auto grid max-w-[90rem] gap-14 px-5 lg:grid-cols-2 lg:items-center">
                    <Reveal>
                        <div className="relative overflow-hidden rounded-[28px]">
                            <img
                                src={WINNIPEG_SKYLINE}
                                alt="Dusk over downtown Winnipeg and the Human Rights Museum"
                                className="aspect-[4/3] w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                <p className="font-display text-3xl text-[hsl(var(--cream))] sm:text-4xl">Winnipeg, MB</p>
                                <p className="mt-1 text-sm font-medium uppercase tracking-[0.25em] text-[hsl(var(--signal))]">
                                    Home of the Peg signal
                                </p>
                            </div>
                            <div
                                className="absolute right-5 top-5 rounded-2xl border border-white/15 bg-black/60 px-5 py-3 backdrop-blur"
                            >
                                <p className="font-display text-3xl text-gradient-flame">24/7</p>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">Signal uptime</p>
                            </div>
                        </div>
                    </Reveal>
                    <div>
                        <Reveal>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[hsl(var(--gold))]">
                                The station
                            </p>
                            <h2 className="mt-3 font-display text-4xl leading-tight text-[hsl(var(--cream))] sm:text-6xl">
                                One mic. One city.
                                <span className="text-gradient-flame"> Full volume.</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <p className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
                                Rob Radio 204 is a one-person, independent station cranking it up live from Winnipeg, MB. This stream has been rocking for over a year on its video sidekick,{' '}
                                <a
                                    href="https://www.robradio204.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-[hsl(var(--signal))] underline-offset-4 hover:underline"
                                >
                                    www.robradio204.com
                                </a>
                                , and every track is fully licensed through SOCAN here in Canada. My journey started more than 10 years ago with the original Rob Radio, running on a VPS with nothing but Winamp and the DSP plugin. Fast-forward to today, and the broadcasts are powered by Owncast and AzuraCast: same passion, way better gear.
                            </p>
                        </Reveal>
                        <div className="mt-10 space-y-0 divide-y divide-white/10 border-y border-white/10">
                            {[
                                {
                                    icon: Mic2,
                                    title: 'Studio to encoder',
                                    body: 'Live mixes and mic breaks captured in the studio and encoded with BUTT.',
                                    tint: 'text-[hsl(var(--signal))]',
                                },
                                {
                                    icon: Radio,
                                    title: 'AzureCast VPS',
                                    body: 'Relaying, metadata, and fallback playlists so the signal never drops dead air.',
                                    tint: 'text-[hsl(var(--hot-pink))]',
                                },
                                {
                                    icon: Waves,
                                    title: 'Straight to your speakers',
                                    body: 'A 192 kbps MP3 stream for the browser, VLC, Winamp, or any internet-radio app.',
                                    tint: 'text-[hsl(var(--gold))]',
                                },
                            ].map(({ icon: Icon, title, body, tint }, i) => (
                                <Reveal key={title} delay={0.06 * i}>
                                    <div className="flex gap-5 py-6">
                                        <Icon className={`mt-1 h-5 w-5 shrink-0 ${tint}`} strokeWidth={1.75} />
                                        <div>
                                            <h3 className="font-display text-2xl text-[hsl(var(--cream))]">{title}</h3>
                                            <p className="mt-1 text-sm leading-relaxed text-white/55">{body}</p>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Schedule */}
            <section
                id="schedule"
                className="scroll-mt-24 border-y border-white/10"
                style={{
                    background:
                        'linear-gradient(180deg, hsl(0 0% 7%) 0%, hsl(330 40% 8%) 50%, hsl(0 0% 6%) 100%)',
                }}
            >
                <div className="mx-auto max-w-[72rem] px-5 py-24">
                    <Reveal>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[hsl(var(--signal))]">
                            Central Time
                        </p>
                        <h2 className="mt-3 font-display text-4xl text-[hsl(var(--cream))] sm:text-6xl">
                            On the air this week
                        </h2>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
                            Weekdays run 6:00am to 4:00am and weekends run 6:00am to 3:00am, with multiple broadcasts made each day — plus special appearances from DJ Mar from time to time.
                        </p>
                    </Reveal>
                    <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
                        {SCHEDULE.map((s, i) => (
                            <Reveal key={s.show + s.day} delay={0.05 * i}>
                                <div
                                    className={`grid gap-2 py-7 sm:grid-cols-[13rem_11rem_1fr] sm:items-baseline ${
                                        s.featured ? 'relative my-2 rounded-2xl border border-[hsl(var(--hot-pink))]/45 bg-[hsl(var(--hot-pink))]/[0.08] px-5 sm:my-3' : ''
                                    }`}
                                >
                                    <div>
                                        <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${s.featured ? 'text-[hsl(var(--hot-pink))]' : 'text-white/45'}`}>
                                            {s.day}
                                        </p>
                                        {s.featured && (
                                            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[hsl(var(--gold))]">
                                                Guest DJ spotlight
                                            </p>
                                        )}
                                    </div>
                                    <p className="font-mono text-sm font-medium text-[hsl(var(--gold))]">{s.time}</p>
                                    <div>
                                        <h3 className="font-display text-3xl text-[hsl(var(--cream))]">{s.show}</h3>
                                        <p className="text-sm text-white/50">{s.note}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <p className="mt-8 text-sm text-white/40">
                        Outside of live hours the AzureCast fallback playlist keeps the Peg signal running.
                    </p>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="scroll-mt-24 bg-stage-glow py-24">
                <div className="mx-auto grid max-w-[72rem] gap-12 px-5 md:grid-cols-2">
                    <Reveal>
                        <h2 className="font-display text-4xl text-[hsl(var(--cream))] sm:text-6xl">Listen anywhere</h2>
                        <p className="mt-4 text-white/60">
                            Paste the stream URL into any player that handles MP3 internet radio — VLC, Winamp, foobar2000, or
                            your car stereo app.
                        </p>
                        <code className="mt-6 block overflow-x-auto rounded-2xl border border-[hsl(var(--signal))]/30 bg-black/50 px-4 py-3.5 font-mono text-sm text-[hsl(var(--gold))]">
                            {STATION.streamUrl}
                        </code>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <div
                            className="relative overflow-hidden rounded-[28px] border border-white/10 p-8 sm:p-10"
                            style={{
                                background:
                                    'linear-gradient(145deg, hsl(0 0% 8%) 0%, hsl(330 35% 12%) 55%, hsl(28 40% 10%) 100%)',
                            }}
                        >
                            <div
                                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-3xl"
                                style={{ background: 'hsl(var(--hot-pink))' }}
                            />
                            <h3 className="relative font-display text-3xl text-[hsl(var(--cream))]">
                                Requests & shout-outs
                            </h3>
                            <p className="relative mt-3 text-sm leading-relaxed text-white/55">
                                Got a track for the rotation or want to request something? Send it over — everything here stays free
                                and ad-free. If you not shy to send me a text I can put the song on if I'm broadcasting and announce
                                a message or send me an email.
                            </p>
                            <div className="relative mt-8 flex flex-wrap gap-3">
                                <a
                                    href={`mailto:${STATION.email}`}
                                    className="inline-flex min-h-[48px] items-center rounded-full px-7 font-display text-xl text-black transition-transform hover:scale-[1.03] active:scale-[0.98]"
                                    style={{
                                        background:
                                            'linear-gradient(105deg, hsl(var(--gold)), hsl(var(--signal)), hsl(var(--hot-pink)))',
                                    }}
                                >
                                    {STATION.email}
                                </a>
                                <a
                                    href={`tel:${STATION.phone}`}
                                    className="inline-flex min-h-[48px] items-center rounded-full border border-white/20 bg-white/5 px-6 font-display text-xl text-[hsl(var(--cream))] transition-colors hover:border-[hsl(var(--hot-pink))]/60 hover:bg-white/10"
                                >
                                    {STATION.phone}
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <footer className="border-t border-white/10 bg-black">
                <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <img src={LOGO} alt="" className="h-12 w-12 rounded-full object-cover ring-brand" />
                        <div>
                            <p className="font-display text-2xl leading-none text-[hsl(var(--cream))]">{STATION.name}</p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-[hsl(var(--signal))]">
                                {STATION.slogan} · {STATION.city}
                            </p>
                        </div>
                    </div>
                    <nav className="flex flex-wrap gap-6 text-sm font-medium text-white/50">
                        <a href="#listen" className="hover:text-[hsl(var(--signal))]">
                            Listen
                        </a>
                        <a href="#schedule" className="hover:text-[hsl(var(--signal))]">
                            Schedule
                        </a>
                        <a href={`mailto:${STATION.email}`} className="hover:text-[hsl(var(--hot-pink))]">
                            Contact
                        </a>
                        <button
                            type="button"
                            onClick={openCookiePreferences}
                            className="hover:text-[hsl(var(--signal))]"
                        >
                            Cookie settings
                        </button>
                    </nav>
                    <p className="text-xs text-white/35">
                        © {new Date().getFullYear()} Graphix and Design. Free to listen, always.
                    </p>
                </div>
            </footer>
        </div>
    );
}
