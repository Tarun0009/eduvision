import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../docs/website-content-brief.txt', import.meta.url), 'utf8');
const pages = JSON.parse(readFileSync(new URL('../src/content/website-pages.json', import.meta.url), 'utf8'));
const faqs = JSON.parse(readFileSync(new URL('../src/content/website-faqs.json', import.meta.url), 'utf8'));
const topics = JSON.parse(readFileSync(new URL('../src/content/blog-topics.json', import.meta.url), 'utf8'));

test('every authored page retains its supplied URL, heading, paragraphs and service copy', () => {
  assert.equal(new Set(pages.map(page => page.path)).size, pages.length);
  for (const page of pages) {
    assert.ok(source.includes(`${page.path}/`), `Source URL: ${page.path}`);
    assert.ok(source.includes(`H1: ${page.title}`), `Exact heading: ${page.path}`);
    for (const text of [...page.intro, ...page.sections.flatMap(section => [...section.paragraphs, ...section.items]), page.cta, page.note, page.subtitle].filter(Boolean)) {
      assert.ok(source.includes(text), `Copy outside the supplied brief: ${text}`);
    }
    assert.ok(!JSON.stringify(page).match(/avglobaloverseas|careervira|angularminds|Copy Enquiry|Add official/));
  }
  const expected = [...source.matchAll(/(?:Suggested URL|URL): (\/\S+)/g)].map(match => match[1].replace(/\/$/, '')).filter(path => path && path !== '/faqs');
  assert.deepEqual(new Set(pages.map(page => page.path)), new Set(expected));
});

test('education, visa and employment qualifications remain alongside the relevant services', () => {
  assert.match(pages.find(page => page.path.endsWith('/mbbs-abroad')).note, /applicable Indian regulations/);
  assert.match(pages.find(page => page.path.endsWith('/mbbs-admissions-india')).note, /NEET, regulatory, merit and counselling/);
  assert.match(pages.find(page => page.path.endsWith('/study-and-work-abroad')).note, /immigration regulations and visa conditions/);
  assert.match(pages.find(page => page.path.endsWith('/application-and-documentation')).note, /not guaranteed/);
});

test('the FAQ answers and proposed article topics use the supplied content', () => {
  assert.equal(faqs.length, 10);
  for (const item of faqs) {
    assert.ok(source.includes(item.question));
    assert.ok(source.includes(item.answer));
  }
  assert.equal(topics.length, 9);
  for (const topic of topics) assert.ok(source.includes(topic.title));
});
