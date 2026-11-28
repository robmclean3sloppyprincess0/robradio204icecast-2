import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-reveal wrapper.
 *
 * Replaces the previous framer-motion implementation, which crashed on the
 * client with "Invalid hook call" (resolveDispatcher() is null) under React 19.
 * This version uses IntersectionObserver + CSS transitions: SSR-safe (the
 * initial hidden state is part of the server HTML, so there is no hydration
 * mismatch), dependency-free, and honors `prefers-reduced-motion`.
 */
const Reveal = ({ children, delay = 0, y = 24, className = '', as = 'div', once = true, ...rest }) => {
    const Tag = as;
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced || typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        if (once) io.disconnect();
                    } else if (!once) {
                        setVisible(false);
                    }
                });
            },
            { rootMargin: '-60px', threshold: 0.01 }
        );

        io.observe(el);
        return () => io.disconnect();
    }, [once]);

    // Callers sometimes pass milliseconds (CSS-transition units) instead of
    // framer-motion's seconds. No reveal waits 10s, so a value that large is
    // milliseconds — convert rather than hang the content.
    const delaySeconds = delay > 10 ? delay / 1000 : delay;

    return (
        <Tag
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : `translateY(${y}px)`,
                transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delaySeconds}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delaySeconds}s`,
                willChange: 'opacity, transform',
            }}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export default Reveal;

export { Reveal };
