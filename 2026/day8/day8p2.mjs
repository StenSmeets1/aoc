import { readFileSync } from 'fs'

const text = readFileSync('input.txt', 'utf-8')

const seed = text.match(/seed:?\s*([a-zA-Z]+)/i)[1]
const start = Number(text.match(/start:?\s*(\d+)/i)[1])
const length = Number(text.match(/length:?\s*(\d+)/i)[1])

const OFFSET = 100000000000000
const L0 = seed.length

const total = (n) => L0 + (n * (n + 1)) / 2

const letterAt = (index) => {
  let p = index
  while (p >= L0) {
    let n = Math.ceil((Math.sqrt(8 * (p - L0 + 1) + 1) - 1) / 2)
    while (n > 1 && total(n - 1) > p) n--
    while (total(n) <= p) n++
    const j = p - (L0 + (n * (n - 1)) / 2)
    p = 2 * n - 2 - j
  }
  return seed[p]
}

const startIndex = start - 1 + OFFSET

let password = ''
for (let i = 0; i < length; i++) {
  password += letterAt(startIndex + i)
}

console.log(password)
