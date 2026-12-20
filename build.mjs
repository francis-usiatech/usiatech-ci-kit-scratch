import { mkdirSync, writeFileSync } from 'node:fs'
import isNumber from 'is-number'
mkdirSync('.next/cache', { recursive: true })
writeFileSync('.next/cache/build.txt', String(isNumber(1)))
