import React, { useEffect, useRef } from 'react';
import widgetSnippet from './mytuner-widget.html?raw';

// myTuner's embed snippet relies on inline <script> tags, which React won't execute,
// so the markup is injected client-side and each script is re-created to run it.
export default function MyTunerWidget() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || container.dataset.loaded) return;
        container.dataset.loaded = 'true';

        const template = document.createElement('template');
        template.innerHTML = widgetSnippet;
        for (const original of template.content.querySelectorAll('script')) {
            const script = document.createElement('script');
            script.textContent = original.textContent;
            original.replaceWith(script);
        }
        container.append(template.content);
    }, []);

    return <div ref={containerRef} className="overflow-hidden rounded-2xl" />;
}
