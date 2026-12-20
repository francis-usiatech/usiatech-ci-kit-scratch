import { mkdirSync, writeFileSync } from 'node:fs'
import isNumber from 'is-number'
mkdirSync('.turbo', { recursive: true })
writeFileSync('.turbo/build.txt', String(isNumber(1)))
