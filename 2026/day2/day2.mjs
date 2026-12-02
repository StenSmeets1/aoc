import { readFileSync } from 'fs'

const input = readFileSync('input.txt', 'utf-8').trim().split('')

const pattern = 'roygbv'

let current_pos = 0
let total_distance = 0

for (const chars of input) {
        const target = pattern.indexOf(chars)
        const distance = (target - current_pos + 6) % 6 || 6
        total_distance += distance
        current_pos = target
}

console.log(total_distance)