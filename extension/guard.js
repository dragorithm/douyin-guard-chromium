'use strict'

// Keep these names local to the script in the page's main world.
{
    const external = (value) => {
        try {
            const { protocol } = new URL(value, document.baseURI)
            return !['https:', 'http:', 'about:', 'blob:', 'data:', 'javascript:', 'mailto:', 'tel:'].includes(protocol)
        } catch {
            return false
        }
    }

    const blockLink = (event) => {
        const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement || node instanceof HTMLAreaElement)
        if (!link || !external(link.href)) return
        event.preventDefault()
        event.stopImmediatePropagation()
    }

    const blockNavigation = (event) => {
        if (event.cancelable && external(event.destination.url)) event.preventDefault()
    }

    const originalOpen = window.open
    const proto = HTMLIFrameElement.prototype
    const src = Object.getOwnPropertyDescriptor(proto, 'src')
    const originalSetAttribute = proto.setAttribute

    const guardOpen = function (...args) {
        if (external(args[0])) return null
        return Reflect.apply(originalOpen, this, args)
    }

    const guardSource = function (value) {
        if (!external(value)) return src.set.call(this, value)
    }

    const guardAttribute = function (name, value) {
        if (String(name).toLowerCase() === 'src' && external(value)) return
        return Reflect.apply(originalSetAttribute, this, arguments)
    }

    const main = () => {
        for (const name of ['click', 'auxclick']) window.addEventListener(name, blockLink, true)
        window.navigation?.addEventListener('navigate', blockNavigation)
        window.open = guardOpen
        Object.defineProperty(proto, 'src', { ...src, set: guardSource })
        proto.setAttribute = guardAttribute
    }

    main()
}
