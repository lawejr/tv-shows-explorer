import js from '@eslint/js'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import eslintReact from '@eslint-react/eslint-plugin'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

import { importX } from 'eslint-plugin-import-x'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      project: {
        rules: {
          'presenter-location': {
            create(context) {
              return {
                Program(node) {
                  if (path.basename(context.filename) === 'usePresenter.ts'
                    && path.basename(path.dirname(context.filename)) !== 'logic') {
                    context.report({ node, message: 'Размести Presenter в logic/usePresenter.ts.' })
                  }
                },
              }
            },
          },
          'presenter-props': {
            create(context) {
              function check(node) {
                if (node.params.length === 0) {
                  return
                }
                const [param] = node.params
                const type = param.typeAnnotation?.typeAnnotation
                if (node.params.length !== 1 || param.type !== 'Identifier' || param.name !== 'props'
                  || param.optional || type?.type !== 'TSTypeReference' || type.typeName.name !== 'Props') {
                  context.report({ node: param, message: 'Используй сигнатуру usePresenter(props: Props).' })
                }
              }
              return {
                'FunctionDeclaration[id.name="usePresenter"]': check,
                'VariableDeclarator[id.name="usePresenter"] > :matches(ArrowFunctionExpression, FunctionExpression)': check,
              }
            },
          },
          'multiline-if': {
            create(context) {
              function check(body) {
                if (body.type !== 'BlockStatement' || body.loc.start.line === body.loc.end.line) {
                  context.report({ node: body, message: 'Оформи ветку условия многострочным блоком в фигурных скобках.' })
                }
              }
              return {
                IfStatement(node) {
                  check(node.consequent)
                  if (node.alternate && node.alternate.type !== 'IfStatement') {
                    check(node.alternate)
                  }
                },
              }
            },
          },
          'import-direction': {
            create(context) {
              const src = fileURLToPath(new URL('./src/', import.meta.url))
              const dir = path.dirname(context.filename)
              function check(node) {
                const specifier = node.source?.value
                if (typeof specifier !== 'string') {
                  return
                }
                if (!specifier.startsWith('.') && !specifier.startsWith('@/')) {
                  return
                }
                const target = specifier.startsWith('@/') ? path.resolve(src, specifier.slice(2)) : path.resolve(dir, specifier)
                const parts = path.relative(src, target).split(path.sep)
                const logic = parts.lastIndexOf('logic')
                if (logic >= 0) {
                  const owner = path.join(src, ...parts.slice(0, logic))
                  const relative = path.relative(owner, context.filename).split(path.sep)
                  const entry = parts.slice(logic + 1).join('/')
                  const fromDescendant = relative.length > 1 && relative[0] !== '..' && relative[0] !== 'logic'
                  const sharedEntry = entry === '' || entry === 'index' || entry === 'index.ts'
                  if (relative.length > 1 && relative[0] !== 'logic' && !(fromDescendant && sharedEntry)) {
                    context.report({ node, message: 'Дочерним компонентам доступен только общий вход logic владельца.' })
                  }
                }
                if (specifier.startsWith('@/') && parts[0] === 'ShowsExplorer') {
                  context.report({ node, message: 'Для файлов внутри ShowsExplorer используй относительный путь.' })
                }
              }
              return { ImportDeclaration: check, ExportNamedDeclaration: check, ExportAllDeclaration: check,
                ImportExpression: check }
            },
          },
          'layer-imports': {
            create(context) {
              const src = fileURLToPath(new URL('./src/', import.meta.url))
              const filename = path.resolve(context.filename)
              const sourceFile = path.relative(src, filename).split(path.sep).join('/')
              const isInLayer = (file, layer) => file.split('/').includes(layer)
              const isApi = sourceFile.startsWith('api/')
              const isTask = isInLayer(sourceFile, 'tasks')
              const isUiLogic = sourceFile.includes('/logic/usePresenter.')
                || isInLayer(sourceFile, 'hooks') || isInLayer(sourceFile, 'queries')
              function check(node) {
                const specifier = node.source?.value
                if (typeof specifier !== 'string') {
                  return
                }
                const resolved = specifier.startsWith('@/')
                  ? specifier.slice(2)
                  : specifier.startsWith('.')
                    ? path.relative(src, path.resolve(path.dirname(filename), specifier)).split(path.sep).join('/')
                    : specifier
                const runtime = node.importKind !== 'type' && node.exportKind !== 'type'
                  && !(node.specifiers?.length > 0 && node.specifiers.every(specifier => specifier.importKind === 'type' || specifier.exportKind === 'type'))
                const isReact = specifier === 'react' || specifier.startsWith('react/')
                  || specifier === 'react-dom' || specifier.startsWith('react-dom/')
                const isQuery = specifier.startsWith('@tanstack/react-query')
                const uiPath = resolved.startsWith('ShowsExplorer/')
                const taskPath = isInLayer(resolved, 'tasks')
                const queryPath = isInLayer(resolved, 'queries')
                const hookPath = isInLayer(resolved, 'hooks')
                if (isApi && (isReact || isQuery || taskPath || queryPath || hookPath || uiPath)) {
                  context.report({ node, message: 'API может зависеть только от транспорта и моделей.' })
                } else if (isTask && (isReact || isQuery || queryPath || hookPath || resolved.includes('/logic/usePresenter'))) {
                  context.report({ node, message: 'Task не должна зависеть от React, Query или UI-логики.' })
                } else if (isUiLogic && runtime && resolved.startsWith('api/')) {
                  context.report({ node, message: 'UI и Query-адаптеры вызывают Task, а не API напрямую.' })
                }
              }
              return { ImportDeclaration: check, ExportNamedDeclaration: check, ExportAllDeclaration: check, ImportExpression: check }
            },
          },
        },
      },
    },
    rules: { 'project/multiline-if': 'error', 'padding-line-between-statements': ['error', { blankLine: 'always', prev: 'import', next: '*' }, { blankLine: 'any', prev: 'import', next: 'import' }] },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'import-x': importX },
    settings: {
      ...importX.flatConfigs.typescript.settings,
      'import-x/resolver-next': [
        createTypeScriptImportResolver({ project: fileURLToPath(new URL('./tsconfig.app.json', import.meta.url)) }),
      ],
    },
    rules: { 'import-x/no-cycle': ['error', { includeTypes: true, ignoreExternal: true }], 'import-x/no-self-import': 'error', 'project/import-direction': 'error', 'project/presenter-props': 'error', 'project/presenter-location': 'error', 'project/layer-imports': 'error' },
  },
  {
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      eslintReact.configs['recommended-typescript'],
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    rules: {
      '@eslint-react/no-unnecessary-use-prefix': 'off',
    },
  },
)
