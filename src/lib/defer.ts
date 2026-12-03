// Start heavy work (three.js scenes) only when the page is quiet.
// The promise resolves after the load event, an idle period, and when `el` is near the viewport.
// This keeps the 3D download out of the first paint on slow networks.

function afterLoad(): Promise<void> {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise((r) => window.addEventListener('load', () => r(), { once: true }));
}

function idle(): Promise<void> {
    return new Promise((r) => {
        if ('requestIdleCallback' in window) window.requestIdleCallback(() => r(), { timeout: 2000 });
        else setTimeout(r, 200);
    });
}

function nearView(el: Element): Promise<void> {
    if (!('IntersectionObserver' in window)) return Promise.resolve();
    return new Promise((r) => {
        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    io.disconnect();
                    r();
                }
            },
            { rootMargin: '200px 0px' }
        );
        io.observe(el);
    });
}

export async function whenQuiet(el: Element): Promise<void> {
    await afterLoad();
    await idle();
    await nearView(el);
}
