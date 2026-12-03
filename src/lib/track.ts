// Clarity calls from page scripts and islands.
// Clarity starts after the load event, so calls before that wait in a queue.
// BaseLayout sends the queue when Clarity starts. Without Clarity, calls do nothing.

type ClarityArgs = [string, ...unknown[]];
type Win = Window & { clarity?: (...a: unknown[]) => void; __clarityQ?: ClarityArgs[] };

function call(...args: ClarityArgs): void {
    const w = window as Win;
    if (w.clarity) w.clarity(...args);
    else (w.__clarityQ ??= []).push(args);
}

// A funnel step, for example 'build_chip_on'. Clarity shows it as a smart event.
export function track(name: string): void {
    call('event', name);
}

// A session tag, for example the LCP rating. Clarity can filter sessions by tag.
export function tag(key: string, value: string): void {
    call('set', key, value);
}

// Send the calls that came before Clarity started.
export function flushQueue(): void {
    const w = window as Win;
    const q = w.__clarityQ ?? [];
    w.__clarityQ = [];
    q.forEach((args) => w.clarity?.(...args));
}
