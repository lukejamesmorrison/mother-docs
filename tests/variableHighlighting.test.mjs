import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createHighlighter } from 'shiki'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const grammar = JSON.parse(fs.readFileSync(process.env.MOTHER_GRAMMAR_PATH || path.join(root, 'docs', '.vuepress', 'shiki', 'motherscript.tmLanguage.json'), 'utf8'))
const theme = JSON.parse(fs.readFileSync(path.join(root, 'docs', '.vuepress', 'shiki', 'motherscript-color-theme.json'), 'utf8'))

test('variables are highlighted in declarations, arguments, quoted strings, and flag values', async () => {
  const highlighter = await createHighlighter({ themes: [theme], langs: [grammar] })
  try {
    const code = '[variables]\nSpeed=85\n$EMPTY=\n[commands]\nrun=wait $Speed; echo "$Speed" --time=$Speed;\n| echo \'$Speed\' --time="$Speed";\n; comment $Speed\n# comment $Speed'
    const { tokens } = highlighter.codeToTokens(code, { lang: grammar.name, theme: theme.name, includeExplanation: 'scopeName' })
    const isVariable = token => token.explanation?.some(explanation =>
      explanation.scopes.some(scope => scope.scopeName === 'variable.other.config.motherscript'))
    for (const [lineIndex, expected] of [[1, ['Speed']], [2, ['$EMPTY']], [4, ['$Speed', '$Speed', '$Speed']], [5, ['$Speed', '$Speed']]]) {
      const variables = tokens[lineIndex].filter(isVariable)
      assert.deepEqual(variables.map(token => token.content), expected, `line ${lineIndex + 1}`)
      assert.ok(variables.every(token => token.color?.toUpperCase() === '#88C0D0'))
    }
    assert.ok(tokens[6].every(token => !isVariable(token)))
    assert.ok(tokens[7].every(token => !isVariable(token)))
  } finally {
    highlighter.dispose()
  }
})
