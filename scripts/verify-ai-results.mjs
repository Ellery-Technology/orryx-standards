import { readFileSync } from 'node:fs'
import { checkEvidence } from './check-ai-evidence.mjs'

if (process.argv.length !== 4) {
  console.error('Usage: node scripts/verify-ai-results.mjs baseline.json candidate.json')
  process.exitCode = 2
} else {
  try {
    const [baseline, candidate] = process.argv.slice(2).map(path => JSON.parse(readFileSync(path, 'utf8')))
    checkEvidence(baseline, candidate)
    console.log('PASS: matched case scores, declared violations and budget only.')
  } catch (error) {
    // Parser errors can echo private file contents.
    console.error('BLOCK:', error instanceof SyntaxError || error.code ? 'Cannot read evidence' : error.message)
    process.exitCode = 1
  }
}
