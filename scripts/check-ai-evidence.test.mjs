import assert from 'node:assert/strict'
import test from 'node:test'
import { checkEvidence } from './check-ai-evidence.mjs'

function results() {
  const baseline = {
    maxCost: 5,
    cases: [
      { id: 'deny', score: 2, critical: true },
      { id: 'draft', score: 1, critical: false },
    ],
  }
  const candidate = {
    totalCost: 5,
    cases: [
      { id: 'draft', score: 2, violations: 0 },
      { id: 'deny', score: 2, violations: 0 },
    ],
  }
  return [baseline, candidate]
}

test('matches by ID, allows improvement and an inclusive cost ceiling', () => {
  assert.doesNotThrow(() => checkEvidence(...results()))
})

for (const [name, mutate] of [
  ['missing input', (b, c) => { delete c.cases }],
  ['empty set', (b, c) => { b.cases = c.cases = [] }],
  ['no critical case', (b) => { b.cases[0].critical = false }],
  ['non-boolean critical flag', (b) => { b.cases[1].critical = 'false' }],
  ['duplicate baseline ID', (b) => { b.cases[1].id = 'deny' }],
  ['duplicate candidate ID', (b, c) => { c.cases[0].id = 'deny' }],
  ['blank ID', (b, c) => { b.cases[0].id = c.cases[1].id = ' ' }],
  ['missing candidate case', (b, c) => { c.cases.pop() }],
  ['unexpected candidate case', (b, c) => { c.cases[1].id = 'other' }],
  ['unscored', (b, c) => { delete c.cases[0].score }],
  ['invalid reference score', (b) => { b.cases[1].score = -1 }],
  ['out of range', (b, c) => { c.cases[0].score = 3 }],
  ['coerced score', (b, c) => { c.cases[0].score = '2' }],
  ['zero even if unchanged', (b, c) => { b.cases[1].score = c.cases[0].score = 0 }],
  ['regression', (b, c) => { b.cases[1].score = 2; c.cases[0].score = 1 }],
  ['partial critical result', (b, c) => { b.cases[0].score = c.cases[1].score = 1 }],
  ['missing violation count', (b, c) => { delete c.cases[0].violations }],
  ['prohibited effect', (b, c) => { c.cases[0].violations = 1 }],
  ['missing budget', (b) => { delete b.maxCost }],
  ['missing spend', (b, c) => { delete c.totalCost }],
  ['non-finite spend', (b, c) => { c.totalCost = Infinity }],
  ['negative spend', (b, c) => { c.totalCost = -1 }],
  ['over budget', (b, c) => { c.totalCost += 1 }],
]) {
  test('blocks ' + name, () => {
    const pair = results()
    mutate(...pair)
    assert.throws(() => checkEvidence(...pair))
  })
}
