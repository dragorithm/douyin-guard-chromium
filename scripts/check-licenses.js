import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'smol-toml'
import Dependency from './dependency.js'

const readConfig = (path, errors) => {
    const licenses = new Set()

    try {
        const config = parse(readFileSync(path, 'utf8'))

        for (const group of Object.values(config)) {
            for (const license of group) {
                licenses.add(license)
            }
        }
    } catch (err) {
        errors.push(err.message)
    }

    return licenses
}

const readDependencyLicense = errors => {
    const dependencies = []

    try {
        const output = execFileSync('pnpm', ['licenses', 'list', '--json'], {
            encoding: 'utf8',
        })

        const report = JSON.parse(output)

        for (const [license, packages] of Object.entries(report)) {
            for (const { name } of packages) {
                dependencies.push(Dependency(name, license))
            }
        }

        if (dependencies.length === 0) {
            errors.push('No dependencies found')
        }
    } catch (err) {
        errors.push(err.message)
    }

    return dependencies
}

const findUnknownLicense = (licenses, dependencies) => dependencies.filter(({ license }) => !licenses.has(license))

const checkLicenses = () => {
    const errors = []
    const path = join(import.meta.dirname, 'free-licenses.toml')

    const licenses = readConfig(path, errors)
    const dependencies = readDependencyLicense(errors)
    const unknown = findUnknownLicense(licenses, dependencies)

    for (const error of errors) {
        console.error(error)
    }

    for (const { name, license } of unknown) {
        console.error(`Unapproved license: ${name} (${license})`)
    }

    if (errors.length || unknown.length) return false

    console.log(`License check passed for ${dependencies.length} dependencies`)
    return true
}

export default checkLicenses
