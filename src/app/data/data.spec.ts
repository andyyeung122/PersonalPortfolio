import { BOARD } from './board';
import { CASE_STUDIES, findCaseStudy } from './case-studies';
import { LIVE_APPS, findLiveApp } from './apps';

describe('portfolio data', () => {
  it('every internal board row points at an existing page', () => {
    const internal = BOARD.flatMap((g) => g.rows).filter((r) => !r.external);
    expect(internal.length).toBeGreaterThan(0);
    for (const row of internal) {
      const [, section, slug] = row.href.split('/');
      const found = section === 'work' ? findCaseStudy(slug) : section === 'apps' ? findLiveApp(slug) : undefined;
      expect(found, row.href).toBeDefined();
    }
  });

  it('every live app is on the board', () => {
    const hrefs = new Set(BOARD.flatMap((g) => g.rows).map((r) => r.href));
    for (const app of LIVE_APPS) {
      expect(hrefs.has(`/apps/${app.slug}`), app.slug).toBe(true);
    }
  });

  it('every case study is on the board', () => {
    const hrefs = new Set(BOARD.flatMap((g) => g.rows).map((r) => r.href));
    for (const study of CASE_STUDIES) {
      expect(hrefs.has(`/work/${study.slug}`), study.slug).toBe(true);
    }
  });

  it('flap text avoids glyphs the board face cannot set', () => {
    const flapTexts = [
      ...BOARD.flatMap((g) => g.rows).map((r) => r.destination),
      ...CASE_STUDIES.map((s) => s.flapTitle),
      ...LIVE_APPS.map((a) => a.flapTitle),
    ];
    for (const text of flapTexts) {
      expect(text, text).toMatch(/^[A-Za-z0-9 &.\-]+$/);
    }
  });
});
