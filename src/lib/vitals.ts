// Field Core Web Vitals from real visitors, sent to Clarity as session tags.
// Each metric sends its rating (good, needs-improvement, poor) and its value.
import { onCLS, onINP, onLCP, type Metric } from 'web-vitals';
import { tag } from './track';

function send(m: Metric): void {
    const key = m.name.toLowerCase();
    tag(key, m.rating);
    // CLS has no unit. LCP and INP are in milliseconds.
    tag(`${key}_value`, m.name === 'CLS' ? m.value.toFixed(3) : String(Math.round(m.value)));
}

export function reportVitals(): void {
    onLCP(send);
    onINP(send);
    onCLS(send);
}
