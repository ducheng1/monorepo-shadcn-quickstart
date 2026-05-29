import fs from 'node:fs'
import path from 'node:path'
import * as icons from 'lucide-react'

async function bootstrap() {
  let result = 'export {'

  Object.keys(icons).forEach((iconName) => {
    if (iconName.startsWith('Lucide')) {
      result += `\n  ${iconName} as Icon${iconName.slice(6)},`
    }
  })

  result += "\n} from 'lucide-react'"

  try {
    const filePath = path.resolve(path.dirname('.'), './src/icons.ts')
    if (fs.existsSync(filePath)) {
      fs.rmSync(filePath)
    }
    fs.writeFileSync(filePath, result, {
      encoding: 'utf-8',
    })
    console.log('load icons success')
  } catch (e) {
    throw new Error(`load icons error: ${e}`)
  }
}

bootstrap()
