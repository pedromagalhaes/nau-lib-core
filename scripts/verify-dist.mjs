// Checks the built package: Vue stays external, fixtures stay out of the main entry, types resolve under node16.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const indexPath = process.argv[2] ?? 'dist/index.js'
const failures = []

if (!existsSync(indexPath)) {
  failures.push(`${indexPath} is missing - run pnpm build first`)
} else {
  const code = readFileSync(indexPath, 'utf8')
  if (!/^import .* from "vue";?$/m.test(code)) {
    failures.push(`${indexPath} does not import from "vue" - Vue may be bundled`)
  }
  for (const marker of ['__v_isRef', '__v_skip', 'createRenderer']) {
    if (code.includes(marker)) failures.push(`${indexPath} contains Vue internals (${marker})`)
  }
  if (code.includes('Ilse Varga')) failures.push(`${indexPath} contains fixture data`)
}

if (!process.argv[2]) {
  if (!existsSync('dist/fixtures.js')) failures.push('dist/fixtures.js is missing')
  if (!existsSync('dist/index.d.ts')) failures.push('dist/index.d.ts is missing')

  // node16/nodenext consumers need explicit extensions on relative imports in .d.ts files.
  const dts = readdirSync('dist', { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.d.ts'))
  for (const file of dts) {
    const text = readFileSync(join('dist', file), 'utf8')
    for (const [, spec] of text.matchAll(/from ['"](\.{1,2}\/[^'"]+)['"]/g)) {
      if (!spec.endsWith('.js')) failures.push(`dist/${file} imports '${spec}' without .js`)
    }
  }
}

if (failures.length) {
  for (const f of failures) console.error(`verify:dist: ${f}`)
  process.exit(1)
}
console.log('verify:dist: ok')
