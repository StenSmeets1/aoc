

import { readFileSync } from 'fs'


const input = readFileSync('input.txt', 'utf-8').trim().split('\n').map(Number)

const counts = new Map()

for (const id of input) {
    counts.set(id, (counts.get(id) || 0) + 1)
}

const array = Array.from(counts)
const slicedArray = array.sort((a, b) => b[1] - a[1]).slice(0, 3)

const ids = slicedArray.map(pair => pair[0])

const product = ids.reduce((total, id) => total * id, 1)

console.log(product)