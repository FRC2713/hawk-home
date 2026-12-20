import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

// Keep private repository names, item titles and API error bodies out of public logs.
export function graphql(query, variables = {}) {
  const input = JSON.stringify({ query, variables });
  const result = JSON.parse(execFileSync('gh', ['api', 'graphql', '--input', '-'], {
    input, stdio: 'pipe', maxBuffer: 8 * 1024 * 1024,
  }));
  if (result.errors?.length || !result.data) throw new Error('GraphQL request failed');
  return result.data;
}

async function* pages(load) {
  let cursor = null;
  do {
    const { nodes, pageInfo } = await load(cursor);
    yield* nodes;
    if (!pageInfo.hasNextPage) return;
    if (!pageInfo.endCursor || pageInfo.endCursor === cursor) throw new Error('Invalid cursor');
    cursor = pageInfo.endCursor;
  } while (cursor);
}

const info = 'pageInfo { hasNextPage endCursor }';
const work = '(first: 50, states: OPEN) { nodes { id } ' + info + ' }';

export async function inventory(api) {
  const ids = new Set();
  let repositories = 0;
  const repos = pages(async cursor => (await api(`query Repositories($cursor: String) {
    organization(login: "FRC2713") {
      repositories(first: 50, after: $cursor, isArchived: false) {
        ${info} nodes { id issues${work} pullRequests${work} }
      }
    }
  }`, { cursor })).organization.repositories);
  for await (const repo of repos) {
    repositories++;
    for (const kind of ['issues', 'pullRequests']) {
      const items = pages(async cursor => cursor === null ? repo[kind] :
        (await api(`query More($repo: ID!, $cursor: String!) {
          node(id: $repo) { ... on Repository {
            ${kind}(first: 100, states: OPEN, after: $cursor) { nodes { id } ${info} }
          } }
        }`, { repo: repo.id, cursor })).node[kind]);
      for await (const item of items) ids.add(item.id);
    }
  }
  if (!repositories) throw new Error('No accessible repositories');
  return { repositories, ids };
}

export async function sync(api, apply = false, pause = sleep) {
  const { repositories, ids } = await inventory(api);
  const open = ids.size;
  let project;
  const existing = pages(async cursor => {
    const board = (await api(`query Board($cursor: String) {
      organization(login: "FRC2713") {
        projectV2(number: 2) {
          id closed items(first: 100, after: $cursor) {
            ${info} nodes { content { ... on Issue { id } ... on PullRequest { id } } }
          }
        }
      }
    }`, { cursor })).organization.projectV2;
    if (!board || board.closed) throw new Error('Project unavailable');
    project = board.id;
    return board.items;
  });
  for await (const item of existing) ids.delete(item.content?.id);
  let added = 0;
  if (apply) {
    for (const content of ids) {
      if (added) await pause(1200);
      const data = await api(`mutation Add($project: ID!, $content: ID!) {
        addProjectV2ItemById(input: {projectId: $project, contentId: $content}) {
          item { id }
        }
      }`, { project, content });
      if (!data.addProjectV2ItemById.item?.id) throw new Error('Add failed');
      added++;
    }
  }
  return { repositories, open, missing: ids.size, added };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const counts = await sync(graphql, process.env.APPLY === 'true');
    console.log(counts);
    if (process.env.GITHUB_STEP_SUMMARY) {
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, JSON.stringify(counts) + '\n');
    }
  } catch {
    console.error('Engineering sync failed. Check App installation, permissions and API limits. The next run retries missing items.');
    process.exitCode = 1;
  }
}
