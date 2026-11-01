import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/lib/site.js', import.meta.url), 'utf8');
const { services, faqs, navigation, whatsappUrl } = await import(`data:text/javascript,${encodeURIComponent(source)}`);

assert.equal(services.find(s => s.title === 'Dashboard & BI').price, 'Rp150.000');
assert.equal(services.find(s => s.title === 'Data Collection & Scraping').price, 'Rp150.000');
assert.ok(services.some(s => /SPSS/.test(s.tools)));
const model = services.find(s => /Machine Learning/.test(s.title));
assert.ok(model, 'modeling must be a visible service');
for (const term of ['tabular', 'citra', 'NLP', 'unsupervised', 'transformer', 'embedding']) {
  assert.ok(JSON.stringify(model).toLowerCase().includes(term.toLowerCase()), `model service must cover ${term}`);
}
assert.ok(!JSON.stringify({ services, faqs }).includes('AI Agent'));
assert.ok(!JSON.stringify(faqs).includes('Custom mulai dari Rp300.000'));
assert.ok(navigation.every(([, id]) => ['eksplorasi', 'layanan', 'cara-kerja', 'faq'].includes(id)));
const url = new URL(whatsappUrl('Machine Learning & Deep Learning'));
assert.equal(url.pathname, '/6285189345001');
assert.ok(url.searchParams.get('text').includes('Machine Learning & Deep Learning'));
console.log('PASS: services, pricing, model coverage, navigation and WhatsApp');
