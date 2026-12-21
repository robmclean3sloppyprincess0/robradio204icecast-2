import React, { useEffect, useRef, useState } from 'react';

const PLAYER_SRC = '/mytuner-player.html';
const INITIAL_HEIGHT = 77;

// The myTuner embed runs in its own page so its scripts (which reload the page on
// network errors) can't affect the homepage. The iframe grows to fit the widget.
export default function MyTunerWidget() {
    const iframeRef = useRef(null);
    const observerRef = useRef(null);
    const [height, setHeight] = useState(INITIAL_HEIGHT);

    const fitToContent = () => {
        observerRef.current?.disconnect();
        const doc = iframeRef.current?.contentDocument;
        if (!doc?.body) return;

        const observer = new ResizeObserver(() => setHeight(doc.documentElement.scrollHeight));
        observer.observe(doc.body);
        observerRef.current = observer;
    };

    useEffect(() => {
        if (iframeRef.current?.contentDocument?.readyState === 'complete') fitToContent();

        return () => observerRef.current?.disconnect();
    }, []);

    return (
        <iframe
            ref={iframeRef}
            src={PLAYER_SRC}
            title="Rob Radio 204 on myTuner"
            onLoad={fitToContent}
            style={{ height }}
            className="block w-full rounded-2xl border-0"
        />
    );
}
