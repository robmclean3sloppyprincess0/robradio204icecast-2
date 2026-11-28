import { useCookieBanner } from '@/hooks/use-cookie-banner';

/**
 * Cookie consent banner for Rob Radio 204. Styled to match the station's
 * broadcast-console theme (dark surface, flame-gradient accents).
 */
export function CookieBanner() {
	const banner = useCookieBanner();

	if (!banner.isOpen) return null;

	return (
		<div className="fixed inset-x-0 bottom-0 z-[60] p-4">
			<div
				className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[hsl(var(--console))]/95 p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-6"
				role="dialog"
				aria-label="Cookie consent"
			>
				<div
					className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
					style={{
						background:
							'linear-gradient(90deg, transparent, hsl(var(--gold)), hsl(var(--signal)), hsl(var(--hot-pink)), transparent)',
					}}
				/>
				<p className="text-sm leading-relaxed text-white/70">
					We keep this signal free. Cookies keep the site running — with your permission, we also measure
					traffic and ads. You decide.
				</p>

				{banner.isCustomizing && (
					<fieldset className="mt-4 space-y-3">
						<label className="flex items-start gap-3 text-sm text-white/70">
							<input
								type="checkbox"
								checked={banner.choices.analytics}
								onChange={(e) => banner.setChoice('analytics', e.target.checked)}
								className="mt-0.5 h-4 w-4 accent-[hsl(var(--signal))]"
							/>
							<span>
								<span className="font-semibold text-[hsl(var(--cream))]">Analytics</span> — visitor
								statistics so we know what's landing.
							</span>
						</label>
						<label className="flex items-start gap-3 text-sm text-white/70">
							<input
								type="checkbox"
								checked={banner.choices.marketing}
								onChange={(e) => banner.setChoice('marketing', e.target.checked)}
								className="mt-0.5 h-4 w-4 accent-[hsl(var(--hot-pink))]"
							/>
							<span>
								<span className="font-semibold text-[hsl(var(--cream))]">Marketing</span> — ad
								measurement and personalised ads.
							</span>
						</label>
						<label className="flex items-start gap-3 text-sm text-white/70">
							<input
								type="checkbox"
								checked={banner.choices.platformAnalytics}
								onChange={(e) => banner.setChoice('platformAnalytics', e.target.checked)}
								className="mt-0.5 h-4 w-4 accent-[hsl(var(--gold))]"
							/>
							<span>
								<span className="font-semibold text-[hsl(var(--cream))]">Platform analytics</span> —
								Hostinger uses Amplitude to improve how the site runs.
							</span>
						</label>
					</fieldset>
				)}

				<div className="mt-5 flex flex-wrap items-center gap-3">
					<button
						type="button"
						onClick={banner.rejectOptional}
						className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 bg-white/5 px-5 font-display text-base text-[hsl(var(--cream))] transition-colors hover:border-white/40 hover:bg-white/10"
					>
						Reject optional
					</button>
					{banner.isCustomizing ? (
						<button
							type="button"
							onClick={banner.saveChoices}
							className="inline-flex min-h-[44px] items-center rounded-full px-5 font-display text-base text-black transition-transform hover:scale-[1.03] active:scale-[0.98]"
							style={{
								background:
									'linear-gradient(105deg, hsl(var(--gold)), hsl(var(--signal)), hsl(var(--hot-pink)))',
							}}
						>
							Save choices
						</button>
					) : (
						<button
							type="button"
							onClick={banner.customize}
							className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 bg-white/5 px-5 font-display text-base text-[hsl(var(--cream))] transition-colors hover:border-white/40 hover:bg-white/10"
						>
							Customize
						</button>
					)}
					<button
						type="button"
						onClick={banner.acceptAll}
						className="inline-flex min-h-[44px] items-center rounded-full px-6 font-display text-base text-black transition-transform hover:scale-[1.03] active:scale-[0.98]"
						style={{
							background:
								'linear-gradient(105deg, hsl(var(--gold)), hsl(var(--signal)), hsl(var(--hot-pink)))',
						}}
					>
						Accept all
					</button>
				</div>
			</div>
		</div>
	);
}
