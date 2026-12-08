import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'
import selectorParser from 'postcss-selector-parser'

const root = path.resolve(import.meta.dirname, '..')
const archive = path.join(root, 'legacy-archive')
const outDir = path.join(root, 'src', 'styles', 'legacy')

const files = [
  ['auth/css/login.css', 'login.css', 'legacy-auth'],
  ['auth/css/onboarding.css', 'onboarding.css', 'legacy-onboarding'],
  ['auth/css/lengkapi-organisasi.css', 'lengkapi-organisasi.css', 'legacy-onboarding'],
  ['src/components/style.css', 'dashboard.css', 'legacy-dashboard'],
  ['css/kompetisi.css', 'kompetisi.css', 'legacy-dashboard'],
  ['css/detail-kompetisi.css', 'detail-kompetisi.css', 'legacy-dashboard'],
  ['css/rekrutmen.css', 'rekrutmen.css', 'legacy-dashboard'],
  ['css/tim-saya.css', 'tim-saya.css', 'legacy-dashboard'],
  ['css/lamaran.css', 'lamaran.css', 'legacy-dashboard'],
  ['css/profil.css', 'profil.css', 'legacy-dashboard'],
  ['src/components/organisasi.css', 'organisasi.css', 'legacy-dashboard'],
]

const rootClass = (scope) => `.${scope}`

function scopeSelector(selector, scope) {
  return selectorParser((selectors) => {
    selectors.each((sel) => {
      const nodes = [...sel.nodes]
      if (!nodes.length) return

      const first = nodes[0]
      if (first.type === 'pseudo' && first.value === ':root') {
        first.replaceWith(selectorParser.className({ value: scope }))
        return
      }

      const hasBody = nodes.some((n) => n.type === 'tag' && (n.value === 'body' || n.value === 'html'))
      if (hasBody) {
        nodes.forEach((n) => {
          if (n.type === 'tag' && (n.value === 'body' || n.value === 'html')) {
            n.replaceWith(selectorParser.className({ value: scope }))
          }
        })
        return
      }

      if (first.type === 'universal') {
        sel.prepend(selectorParser.combinator({ value: ' ' }))
        sel.prepend(selectorParser.className({ value: scope }))
        return
      }

      sel.prepend(selectorParser.combinator({ value: ' ' }))
      sel.prepend(selectorParser.className({ value: scope }))
    })
  }).processSync(selector)
}

fs.mkdirSync(outDir, { recursive: true })

for (const [source, outName, scope] of files) {
  const input = fs.readFileSync(path.join(archive, source), 'utf8')
  const result = postcss([
    {
      postcssPlugin: 'scope-legacy',
      Once(rootNode) {
        rootNode.walkRules((rule) => {
          if (rule.parent?.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return
          rule.selector = scopeSelector(rule.selector, scope)
        })
      },
    },
  ]).process(input, { from: path.join(archive, source) })

  let css = result.css
  css = css.replaceAll('url("images/Group 7.png")', 'url("../../assets/images/group-7.png")')
  css = css.replaceAll("url('images/Group 7.png')", 'url("../../assets/images/group-7.png")')

  // kompetisi.css duplicates the whole dashboard base; dashboard.css already loads it once.
  // Keeping the duplicate would override the mobile sidebar/content media queries.
  if (outName === 'kompetisi.css') {
    const competitionStart = css.indexOf('.legacy-dashboard .competition-page')
    if (competitionStart >= 0) css = css.slice(competitionStart)
  }

  const banner = `/* Migrated from legacy-archive/${source}. Declarations unchanged; selectors scoped to .${scope}. */\n`
  fs.writeFileSync(path.join(outDir, outName), banner + css)
  console.log(`scoped ${source} -> src/styles/legacy/${outName}`)
}
