const { test } = require('node:test');
const assert = require('node:assert');
const { parseRepoUrl, calculateScore } = require('../src/modules/repo/repo.service');
const { calculateProfileScore } = require('../src/modules/profile/profile.service');
const { generateReadme } = require('../src/modules/readme/readme.service');
const rateLimit = require('../src/middlewares/rateLimit');

test('parseRepoUrl accepts URL and shorthand, rejects junk with 400', () => {
  assert.deepEqual(parseRepoUrl('https://github.com/Rubai106/DueMate.git'), { owner: 'Rubai106', repo: 'DueMate' });
  assert.deepEqual(parseRepoUrl('owner/repo'), { owner: 'owner', repo: 'repo' });
  assert.throws(() => parseRepoUrl('nope'), (e) => e.status === 400);
});
test('repo score: pushed_at drives activity, readme size tiers', () => {
  const base = { hasReadme: true, readmeSize: 3000, description: 'a real description here', homepage: 'https://x.dev', license: {}, topics: ['a'], has_wiki: true, archived: false, stargazers_count: 0, forks_count: 0, updated_at: new Date().toISOString(), pushed_at: new Date(Date.now() - 400 * 864e5).toISOString() };
  const { scores } = calculateScore(base);
  assert.equal(scores.documentation, 30);
  assert.equal(scores.activity, 5); // stale push despite fresh updated_at
});
test('profile score bounds', () => {
  const { total } = calculateProfileScore({ name: 'x', bio: 'hello world', blog: 'b', public_repos: 40, followers: 600, following: 1, created_at: '2015-01-01' }, [{ stargazers_count: 600 }]);
  assert.ok(total <= 100 && total >= 80);
});
test('readme generator caps input and drops non-http demo', () => {
  const md = generateReadme({ projectName: 'X'.repeat(500), demo: 'javascript:alert(1)', features: Array(100).fill('f') });
  assert.ok(!md.includes('javascript:'));
  assert.ok(md.split('- ✅').length - 1 <= 30);
});
test('rate limiter 429s after max', () => {
  const mw = rateLimit({ windowMs: 60000, max: 2 });
  let status = 0; const res = { set() {}, status(c) { status = c; return this; }, json() { return this; } };
  const req = { headers: {}, ip: '1.2.3.4' };
  mw(req, res, () => {}); mw(req, res, () => {}); mw(req, res, () => {});
  assert.equal(status, 429);
});
