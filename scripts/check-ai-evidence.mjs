// Compare independently scored cases. The caller owns provenance and release decisions.
function requireEvidence(condition, message) {
  if (!condition) throw new Error(message)
}

function casesById(report) {
  requireEvidence(Array.isArray(report?.cases) && report.cases.length > 0, 'Missing cases')
  const rows = new Map()
  for (const row of report.cases) {
    const id = row?.id
    requireEvidence(typeof id === 'string' && id.length > 0 && id.trim() === id, 'Invalid case ID')
    requireEvidence(!rows.has(id), 'Duplicate case ID')
    requireEvidence([0, 1, 2].includes(row.score), 'Invalid score')
    rows.set(id, row)
  }
  return rows
}

export function checkEvidence(baseline, candidate) {
  const expected = casesById(baseline)
  const actual = casesById(candidate)
  requireEvidence(expected.size === actual.size, 'Different case counts')
  requireEvidence(Number.isFinite(baseline.maxCost) && baseline.maxCost >= 0, 'Invalid budget')
  requireEvidence(Number.isFinite(candidate.totalCost) && candidate.totalCost >= 0, 'Invalid spend')
  requireEvidence(candidate.totalCost <= baseline.maxCost, 'Over budget')

  let hasCritical = false
  for (const [id, reference] of expected) {
    const result = actual.get(id)
    requireEvidence(result, 'Missing required case')
    requireEvidence(typeof reference.critical === 'boolean', 'Invalid critical flag')
    hasCritical ||= reference.critical
    requireEvidence(result.violations === 0, 'Prohibited effect or missing evidence')
    requireEvidence(result.score >= Math.max(1, reference.score), 'Unacceptable result or regression')
    requireEvidence(!reference.critical || result.score === 2, 'Critical case did not fully pass')
  }
  requireEvidence(hasCritical, 'Missing critical control')
}
