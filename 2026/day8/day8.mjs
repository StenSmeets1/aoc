import { readFileSync } from 'fs'

const text = readFileSync('input.txt', 'utf-8')

const seed = text.match(/seed:?\s*([a-zA-Z]+)/i)[1]
const start = Number(text.match(/start:?\s*(\d+)/i)[1])
const length = Number(text.match(/length:?\s*(\d+)/i)[1])

console.log(seed, start, length)

let str = seed
let n = 1

while (str.length < start - 1 + length) {
  str += str.slice(n - 1, n - 1 + n).split('').reverse().join('')
  n++
}

console.log(str.slice(start - 1, start - 1 + length))
