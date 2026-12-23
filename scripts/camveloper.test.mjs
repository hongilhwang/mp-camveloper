import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const scriptPath = resolve(dirname(fileURLToPath(import.meta.url)), 'camveloper.mjs')

function runValidation(pullRequest, prefixes = ['SEB']) {
  const projectRoot = mkdtempSync(join(tmpdir(), 'camveloper-pr-'))
  const configDir = join(projectRoot, '.camveloper')
  const eventPath = join(projectRoot, 'event.json')

  mkdirSync(configDir, { recursive: true })
  writeFileSync(join(configDir, 'project.json'), JSON.stringify({
    schemaVersion: 1,
    project: { id: 'test', name: 'Test', baseBranch: 'develop' },
    harnesses: [],
    documents: {},
    verification: { commands: [] },
    tickets: { prefixes, requireNotionLink: true },
  }))
  writeFileSync(eventPath, JSON.stringify({ pull_request: pullRequest }))

  try {
    return execFileSync(process.execPath, [scriptPath, 'validate-pr'], {
      cwd: projectRoot,
      env: { ...process.env, GITHUB_EVENT_PATH: eventPath },
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
  } catch (error) {
    throw new Error(error.stderr?.trim() || error.message)
  } finally {
    rmSync(projectRoot, { recursive: true, force: true })
  }
}

test('accepts the configured ticket and Notion link', () => {
  const output = runValidation({
    title: 'SEB-022 Add friend request handling',
    body: 'Ticket: SEB-022\nhttps://app.notion.com/p/example',
  })

  assert.match(output, /validation passed \(SEB-022\)/)
})

test('rejects a ticket prefix not configured for the project', () => {
  assert.throws(() => runValidation({
    title: 'SRV-004 Add friend request handling',
    body: 'Ticket: SRV-004\nhttps://app.notion.com/p/example',
  }), /PR title must start with an allowed ticket ID/)
})

test('rejects a body containing a different ticket', () => {
  assert.throws(() => runValidation({
    title: 'SEB-022 Add friend request handling',
    body: 'Ticket: SEB-021\nhttps://app.notion.com/p/example',
  }), /PR body must contain the same ticket ID/)
})

test('rejects a body without a Notion link', () => {
  assert.throws(() => runValidation({
    title: 'SEB-022 Add friend request handling',
    body: 'Ticket: SEB-022',
  }), /PR body must contain a Notion ticket link/)
})
