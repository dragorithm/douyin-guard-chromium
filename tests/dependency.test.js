import test from 'node:test'
import assert from 'node:assert/strict'
import Dependency from '../scripts/dependency.js'

test('Dependency stores its name and license with or without new', () => {
    for (const dependency of [new Dependency('demo', 'MIT'), Dependency('demo', 'MIT')]) {
        assert.ok(dependency instanceof Dependency)
        assert.equal(dependency.name, 'demo')
        assert.equal(dependency.license, 'MIT')
    }
})
