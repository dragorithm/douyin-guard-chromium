import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import checkLicenses from '../scripts/check-licenses.js'

const root = mkdtempSync(join(tmpdir(), 'douyin-guard-licenses-'))
const originalPath = process.env.PATH

before(() => {
    const pnpm = join(root, 'pnpm')
    writeFileSync(pnpm, "#!/usr/bin/env node\nprocess.stdout.write(process.env.LICENSE_REPORT ?? '')\n")
    chmodSync(pnpm, 0o755)
    process.env.PATH = root + ':' + (originalPath ?? '')
})

after(() => {
    if (originalPath === undefined) delete process.env.PATH
    else process.env.PATH = originalPath
    delete process.env.LICENSE_REPORT
    rmSync(root, { recursive: true, force: true })
})

const run = report => {
    process.env.LICENSE_REPORT = JSON.stringify(report)
    return checkLicenses()
}

test('accepts approved licenses from the configured groups', t => {
    t.mock.method(console, 'log', () => {})
    assert.equal(run({ MIT: [{ name: 'mit-demo' }], 'GPL-3.0-only': [{ name: 'gpl-demo' }] }), true)
})

test('rejects unapproved licenses', t => {
    const errors = []
    t.mock.method(console, 'error', message => errors.push(message))
    assert.equal(run({ Proprietary: [{ name: 'demo' }] }), false)
    assert.deepEqual(errors, ['Unapproved license: demo (Proprietary)'])
})

test('rejects an empty license report', t => {
    const errors = []
    t.mock.method(console, 'error', message => errors.push(message))
    assert.equal(run({}), false)
    assert.deepEqual(errors, ['No dependencies found'])
})

test('rejects an invalid license report', t => {
    t.mock.method(console, 'error', () => {})
    process.env.LICENSE_REPORT = 'not json'
    assert.equal(checkLicenses(), false)
})
