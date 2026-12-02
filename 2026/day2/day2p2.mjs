import { readFileSync } from 'fs'

const input = readFileSync('input.txt', 'utf-8').trim().split('')

const pattern = 'roygbv'

const counts = new Map()
for (const c of input) {
    counts.set(c, (counts.get(c) || 0) + 1)
}

let current_pos = 0
let total_distance = 0

for (let i = 0; i < input.length; i++) {
    for (let d = 6; d >= 1; d--) {
        const target = (current_pos + d) % 6
        const color = pattern[target]

        if ((counts.get(color) || 0) > 0) {
            total_distance += d
            counts.set(color, counts.get(color) - 1)
            current_pos = target
            break
        }
    }
}

console.log(total_distance)