import fs from 'node:fs'
import { defineConfig } from 'cz-git'

const packages = ['apps', 'packages']
const scopes = []

packages.forEach((pkg) => {
  const dirs = fs.readdirSync(pkg)
  dirs.forEach(
    (dir) => fs.statSync(`${pkg}/${dir}`).isDirectory() && scopes.push(pkg),
  )
})

// https://cz-git.qbb.sh/config/
export default defineConfig({
  extends: '@commitlint/config-conventional',
  prompt: {
    scopes,
  },
  rules: {
    'header-max-length': [2, 'always', 72],
    'footer-leading-blank': [1, 'always'],
    'body-leading-blank': [1, 'always'],
  },
})
