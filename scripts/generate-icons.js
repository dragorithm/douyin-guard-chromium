import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

const isDecimalSize = size => {
    if (size.length === 0) return false
    for (const digit of size) {
        if (digit < '0' || digit > '9') return false
    }
    return true
}

const generateIcons = async () => {
    const { icons } = JSON.parse(await readFile('extension/manifest.json', 'utf8'))
    await mkdir('extension/icons', { recursive: true })

    for (const [size, path] of Object.entries(icons)) {
        if (!isDecimalSize(size) || path !== `icons/${size}.png`) throw new Error(`Invalid icon path: ${path}`)
        await sharp('assets/icon.svg').resize(Number(size), Number(size)).png().toFile(`extension/${path}`)
    }
}

export default generateIcons
