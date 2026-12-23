import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))
const manifest = readJson(new URL('../extension/manifest.json', import.meta.url))

const Frame = function () {}
const Link = function () {}
const Area = function () {}

Object.defineProperty(Frame.prototype, 'src', {
    configurable: true,
    set(value) {
        this.value = value
    },
})

Frame.prototype.setAttribute = function (name, value) {
    this[name] = value
}

const events = {}
const listen = (name, fn) => {
    events[name] = fn
}
Object.assign(globalThis, {
    HTMLIFrameElement: Frame,
    HTMLAnchorElement: Link,
    HTMLAreaElement: Area,
    document: { baseURI: 'https://www.douyin.com/' },
    window: { open: (url) => url, addEventListener: listen, navigation: { addEventListener: listen } },
})
await import('../extension/guard.js')

test('the manifest limits injection to the intended host', () => {
    assert.equal(manifest.manifest_version, 3)
    const matches = []
    for (const script of manifest.content_scripts) {
        matches.push(...script.matches)
    }
    assert.deepEqual(matches, ['https://www.douyin.com/*'])
    assert.deepEqual(manifest.content_scripts[0].js, ['guard.js'])
})

for (const [url, blocked] of [
    ['bytedance://test', true],
    ['demo-xdg-test://example', true],
    ['/jingxuan', false],
    ['https://example.org/', false],
    ['mailto:test@example.org', false],
]) {
    test(url, () => {
        assert.equal(window.open(url), blocked ? null : url)
        const frame = new Frame()
        frame.src = url
        assert.equal(frame.value, blocked ? undefined : url)
        for (const type of ['click', 'auxclick', 'navigate']) {
            let prevented = false
            events[type]({
                composedPath: () => [{}, Object.assign(new Link(), { href: url })],
                cancelable: true,
                destination: { url },
                preventDefault() {
                    prevented = true
                },
                stopImmediatePropagation() {},
            })
            assert.equal(prevented, blocked)
        }
    })
}

test('all languages provide the localised manifest fields', () => {
    const root = fileURLToPath(new URL('../extension/_locales/', import.meta.url))
    const locales = []
    for (const entry of readdirSync(root, { withFileTypes: true })) {
        if (entry.isDirectory()) locales.push(entry.name)
    }
    assert.equal(manifest.default_locale, 'en_GB')
    for (const locale of [manifest.default_locale, 'zh_CN', 'zh_TW']) assert.ok(locales.includes(locale), locale)
    const prefix = '__MSG_'
    const suffix = '__'
    const keys = []
    for (const field of [manifest.name, manifest.description]) {
        assert.equal(typeof field, 'string')
        assert.ok(field.startsWith(prefix) && field.endsWith(suffix), field)
        const key = field.slice(prefix.length, -suffix.length)
        assert.ok(key.length > 0, field)
        for (const char of key) {
            const letter = (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')
            const digit = char >= '0' && char <= '9'
            assert.ok(letter || digit || char === '_', field)
        }
        keys.push(key)
    }
    keys.sort()
    for (const locale of locales) {
        const catalogue = readJson(join(root, locale, 'messages.json'))
        assert.deepEqual(Object.keys(catalogue).sort(), keys, locale)
        for (const key of keys) assert.ok(catalogue[key].message.trim(), locale + ' ' + key)
    }
})

test('attribute calls keep their frame and only guard the source', () => {
    const first = new Frame()
    const second = new Frame()
    first.setAttribute('src', '/first')
    second.setAttribute('src', '/second')
    first.setAttribute('SRC', 'bytedance://test')
    first.setAttribute('title', 'bytedance://test')
    assert.equal(first.SRC, undefined)
    assert.equal(first.value, '/first')
    assert.equal(second.value, '/second')
    assert.equal(first.title, 'bytedance://test')
})
