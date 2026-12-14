import { expect } from '@esm-bundle/chai';
import Autoconsent from '../../lib/web';
import type { IndexedCMPRuleset } from '../../lib/encoding';
import compactRules from '../../rules/compact-rules.json';

// Long tasks the rule stages may still cause, per page size. A long task is any task over 50 ms, so 50 means none.
// Set from CI runs with headroom; today's unsliced stages block for 70-250 ms on these pages on a laptop.
const MAX_RULE_STAGE_TASK_MS = { 17000: 50, 47000: 100 };

// A long article in one top-level div, about `elements` elements in all, like privacy-test-pages' long-article.html.
function buildArticle(elements: number) {
    const article = document.getElementById('article')!;
    article.replaceChildren();
    const sections = Math.round(elements / 12);
    for (let i = 0; i < sections; i++) {
        const section = document.createElement('section');
        section.className = `story story-${i % 7}`;
        const heading = document.createElement('h2');
        heading.textContent = `Section ${i}`;
        section.appendChild(heading);
        for (let j = 0; j < 3; j++) {
            const p = document.createElement('p');
            p.innerHTML = `Paragraph ${j} with <a href="#s${i}">a link</a>, <em>emphasis</em> and <span class="note">a note</span>.`;
            section.appendChild(p);
        }
        article.appendChild(section);
    }
}

async function ruleStageLongTasks() {
    const longTasks: PerformanceEntry[] = [];
    const observer = new PerformanceObserver((list) => longTasks.push(...list.getEntries()));
    observer.observe({ type: 'longtask' });
    performance.clearMeasures();
    const autoconsent = new Autoconsent((msg) => Promise.resolve(), {
        enabled: false, // bypass initialization
        autoAction: null,
        heuristicMode: 'off',
        enableCosmeticRules: true,
        performanceLoggingEnabled: true,
    });
    autoconsent.parseDeclarativeRules({ autoconsent: [], compact: compactRules as IndexedCMPRuleset });
    await autoconsent.findCmp(0); // one attempt
    await new Promise((resolve) => setTimeout(resolve, 100)); // let the long task entries arrive
    observer.disconnect();
    const stages = performance
        .getEntriesByType('measure')
        .filter((m) => m.name === 'findCmp_site-specific' || m.name === 'findCmp_generic');
    expect(stages).to.have.length(2);
    return longTasks.filter((t) => stages.some((s) => t.startTime < s.startTime + s.duration && s.startTime < t.startTime + t.duration));
}

describe('rule stages on a large page', function () {
    this.timeout(20000);

    for (const [elements, maxMs] of Object.entries(MAX_RULE_STAGE_TASK_MS)) {
        it(`cause no long task over ${maxMs} ms with about ${elements} elements`, async () => {
            buildArticle(Number(elements));
            // let the page render first, as a real page would have before detection starts
            await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
            const longTasks = await ruleStageLongTasks();
            const longest = Math.max(0, ...longTasks.map((t) => t.duration));
            expect(longest, `rule-stage long tasks: ${longTasks.map((t) => Math.round(t.duration)).join(', ')} ms`).to.be.at.most(maxMs);
        });
    }
});
