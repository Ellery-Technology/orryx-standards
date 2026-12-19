// Keep the shared verification command, prompt and onboarding references aligned.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8')
const source = 'github.com/Ellery-Technology/orryx-standards'

test('verification and acceptance cite the actual completion section', () => {
  const label = read('CLAUDE.base.md').match(/^# (\d+)\. DEFINITION OF DONE\s*$/m)
  assert.ok(label)
  for (const [file,count] of [['commands/verify.md',2],['prompts/acceptance-criteria.md',2],['prompts/README.md',1]]) {
    const citations = read(file).split(/\r?\n/).filter(s => file !== 'prompts/README.md' || s.includes('acceptance-criteria.md'))
      .join('\n').match(/§\d+(?![.\d])/g) || []
    assert.equal(citations.filter(v => v === '§'+label[1]).length,count,file)
  }
})

test('canonical guide links point to this organisation for new and existing checkouts', () => {
  for (const file of ['CLAUDE.md','CLAUDE.base.md','templates/CLAUDE.override.template.md',
                      'scripts/propagate-harness.ps1','docs/CLAUDE_MD_RESTRUCTURING_GUIDE.md']) {
    const links = read(file).match(/github\.com\/[\w-]+\/orryx-standards\/blob\/main\/CLAUDE\.base\.md/g)
    assert.ok(links?.length,file)
    assert.ok(links.every(url => url === source+'/blob/main/CLAUDE.base.md'),file)
  }
})
