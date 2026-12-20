import test from 'node:test';
import assert from 'node:assert/strict';
import { sync } from './engineering-project.mjs';

const page = (nodes, endCursor = null) => ({
  nodes, pageInfo: { hasNextPage: !!endCursor, endCursor },
});
function fixture() {
  const calls = [];
  const repo = {
    id: 'r', issues: page([{ id: 'existing' }], 'issue'),
    pullRequests: page([{ id: 'pr' }], 'pull'),
  };
  const tracked = [{ content: { id: 'existing' } }, { content: { id: 'other' } }];
  function api(query, args) {
    if (query.includes('query Repositories')) {
      assert.match(query, /isArchived: false/);
      const repositories = args.cursor ? page([{
        id: 's', issues: page([{ id: 'new' }]), pullRequests: page([]),
      }]) : page([repo], 'repos');
      return { organization: { repositories } };
    }
    if (query.includes('query More')) {
      assert.equal(args.repo, 'r');
      return { node: args.cursor === 'issue' ?
        { issues: page([{ id: 'issue' }]) } : { pullRequests: page([{ id: 'other' }]) } };
    }
    if (query.includes('query Board')) {
      assert.match(query, /projectV2\(number: 2\)/);
      const items = args.cursor ? page(tracked) : page([{ content: null }, { content: {} }], 'board');
      return { organization: { projectV2: { id: 'target', closed: false, items } } };
    }
    assert.match(query, /mutation Add/);
    assert.equal(args.project, 'target');
    calls.push(args.content);
    tracked.push({ content: { id: args.content } });
    return { addProjectV2ItemById: { item: { id: 'added' } } };
  }
  return { api, calls };
}

test('dry run counts all pages without writing', async () => {
  const { api, calls } = fixture();
  assert.deepEqual(await sync(api), { repositories: 2, open: 5, missing: 3, added: 0 });
  assert.deepEqual(calls, []);
});

test('adds only missing work, then leaves it untouched', async () => {
  const { api, calls } = fixture();
  assert.equal((await sync(api, true, async () => {})).added, 3);
  assert.equal((await sync(api, true)).added, 0);
  assert.deepEqual(calls, ['issue', 'pr', 'new']);
});

test('a failed last project page prevents all writes', async () => {
  const { api, calls } = fixture();
  await assert.rejects(sync((q, args) => {
    if (args.cursor === 'board') throw new Error('incomplete');
    return api(q, args);
  }, true), /incomplete/);
  assert.deepEqual(calls, []);
});
