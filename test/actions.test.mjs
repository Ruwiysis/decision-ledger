import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toActionDecision, parseCheckInput, validateLogInput, parseResolution, decisionsToReview } from '../src/lib/actions.js';
import { extractKeywords } from '../src/lib/keywords.js';

test('toActionDecision is compact, names the decider and hides placeholder rationale', () => {
  const d = {
    id: 7,
    title: 'Stay on PostgreSQL',
    rationale: 'the team knows it',
    status: 'active',
    decidedBy: 'acc-1',
    decidedAt: '2025-09-15T09:00:00.000Z',
    sourceType: 'confluence',
    spaceOrProject: 'NAKHLA',
    sourceUrl: 'https://x/wiki/p/1',
  };
  assert.deepEqual(toActionDecision(d, { 'acc-1': 'Sara Ali' }), {
    id: 7,
    decision: 'Stay on PostgreSQL',
    why: 'The team knows it',
    status: 'active',
    decidedBy: 'Sara Ali',
    decidedOn: '2025-09-15',
    source: 'Confluence page',
    sourceTitle: null,
    space: 'NAKHLA',
    link: 'https://x/wiki/p/1',
  });
  const bare = toActionDecision({ ...d, rationale: 'Section: Database', spaceOrProject: '~abc', decidedBy: 'acc-2' });
  assert.equal(bare.why, 'No rationale was recorded.');
  assert.equal(bare.space, null);
  assert.equal(bare.decidedBy, 'a teammate');
});

test('parseCheckInput: bare key, lowercase key, URL, question, free text, context fallback', () => {
  assert.deepEqual(parseCheckInput('NP-1'), { issueKey: 'NP-1', text: '', extraText: '' });
  assert.equal(parseCheckInput('np-12').issueKey, 'NP-12');
  assert.equal(parseCheckInput('https://acme.atlassian.net/browse/NP-3?focusedCommentId=1').issueKey, 'NP-3');
  assert.deepEqual(parseCheckInput('Does NP-2 go against any past decision?'), { issueKey: 'NP-2', text: '', extraText: '' });
  assert.equal(parseCheckInput('Check NP-2 also we plan to drop Kafka next month').extraText, 'also we plan to drop Kafka next month');
  assert.deepEqual(parseCheckInput('Migrate reporting to MongoDB'), { issueKey: null, text: 'Migrate reporting to MongoDB', extraText: '' });
  assert.equal(parseCheckInput('', 'NP-9').issueKey, 'NP-9');
  assert.equal(parseCheckInput('', 'not a key').issueKey, null);
});

test('validateLogInput enforces title + rationale and only keeps https links', () => {
  assert.match(validateLogInput({ title: 'x', rationale: 'because' }).error, /at least 5/);
  assert.match(validateLogInput({ title: 'Use Rimal Pay', rationale: '' }).error, /why/);
  assert.match(validateLogInput({ title: 'a'.repeat(301), rationale: 'ok ok' }).error, /too long/);
  const ok = validateLogInput({ title: '  Use   Rimal Pay ', rationale: 'it supports local debit cards' });
  assert.deepEqual(ok, { title: 'Use Rimal Pay', rationale: 'it supports local debit cards', sourceUrl: null });
  assert.equal(validateLogInput({ title: 'Use Rimal Pay', rationale: 'why', sourceUrl: 'javascript:alert(1)' }).sourceUrl, null);
  assert.equal(validateLogInput({ title: 'Use Rimal Pay', rationale: 'why', sourceUrl: 'http://x.com' }).sourceUrl, null);
  assert.equal(validateLogInput({ title: 'Use Rimal Pay', rationale: 'why' }, 'https://acme.atlassian.net/browse/NP-1').sourceUrl, 'https://acme.atlassian.net/browse/NP-1');
});

test('parseResolution accepts the three choices and requires an ID to supersede', () => {
  assert.deepEqual(parseResolution({}), { resolution: null, supersedesId: null });
  assert.deepEqual(parseResolution({ conflictResolution: 'No-Conflict' }), { resolution: 'no-conflict', supersedesId: null });
  assert.deepEqual(parseResolution({ conflictResolution: 'keep-both', supersedesId: '9' }), { resolution: 'keep-both', supersedesId: null });
  assert.deepEqual(parseResolution({ conflictResolution: 'supersede', supersedesId: '#42' }), { resolution: 'supersede', supersedesId: 42 });
  assert.ok(parseResolution({ conflictResolution: 'supersede' }).error);
  assert.ok(parseResolution({ conflictResolution: 'yes please' }).error);
});

test('decisionsToReview keeps active decisions that share a word with their own title', () => {
  const kw = (t) => extractKeywords(t);
  const related = [
    { decision: { status: 'active', title: 'Use Rimal Pay as the primary card payment gateway' }, matched: ['payment', 'support'] },
    { decision: { status: 'superseded', title: 'Use Sahel Gateway for payments' }, matched: ['payment'] },
    { decision: { status: 'active', title: 'Handle merchant support tickets in Jira Service Management' }, matched: ['mada'] },
  ];
  assert.deepEqual(
    decisionsToReview(related, kw).map((r) => r.decision.title),
    ['Use Rimal Pay as the primary card payment gateway']
  );
  assert.deepEqual(decisionsToReview([], kw), []);
});
