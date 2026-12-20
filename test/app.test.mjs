import test from 'node:test';import assert from 'node:assert';
import {scoreAudit,opener,domainOf} from '../public/app.js';
test('perfect site scores 100, no gaps',()=>{const r=scoreAudit({cta:1,proof:1,offer:1,contact:1,mobile:1,brand:1});assert.equal(r.score,100);assert.equal(r.gaps.length,0)});
test('empty site penalized with gaps',()=>{const r=scoreAudit({});assert.ok(r.score<40);assert.ok(r.gaps.length>=5)});
test('opener mentions company, gap, offer',()=>{const t=opener({company:'Acme',offer:'SEO & content',gaps:['No CTA']});assert.match(t,/Acme/);assert.match(t,/No CTA/);assert.match(t,/seo/i)});
test('domainOf normalizes',()=>{assert.equal(domainOf('https://www.acme.com/x'),'acme.com');assert.equal(domainOf('acme.com'),'acme.com');assert.equal(domainOf('::'),'');});
