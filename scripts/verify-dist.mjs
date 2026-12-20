// Checks the built bundle: Vue must stay an external import, never bundled; fixtures stay out of the main entry.
import { existsSync, readFileSync } from 'node:fs'

const failures = []
const indexPath = 'dist/index.js'

if (!existsSync(indexPath)) {
  failures.push(`${indexPath} is missing - run pnpm build first`)
} else {
  const code = readFileSync(indexPath, 'utf8')
  if (code.includes('createRenderer')) failures.push(`${indexPath} contains the Vue runtime`)
  const usesVue = /\b(ref|computed|onMounted|onUnmounted)\(/.test(code)
  if (usesVue && !/from\s*["']vue["']/.test(code)) {
    failures.push(`${indexPath} uses Vue APIs without importing them from "vue"`)
  }
  if (code.includes('Ilse Varga'))
    failures.push(`${indexPath} contains fixture data (fixtures leaked)`)
}

if (!existsSync('dist/fixtures.js'))
  failures.push('dist/fixtures.js is missing - fixtures entry not built')

if (!existsSync('dist/index.d.ts'))
  failures.push('dist/index.d.ts is missing - types were not emitted')

if (failures.length) {
  for (const f of failures) console.error(`verify:dist: ${f}`)
  process.exit(1)
}
console.log('verify:dist: ok')
