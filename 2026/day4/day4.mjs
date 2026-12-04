import { readFileSync } from 'fs'

const input = readFileSync('input.txt', 'utf-8').trim().split(/\r?\n/)

const ok = (line, p) => {
    for (let i = 0; i < line.length; i++) {
        for (let j = i + p; j < line.length; j += p) {
            if (line[i] !== '?' && line[j] !== '?' && line[i] !== line[j]) return false
        }
    }
    return true
}

let total = 0
for (const line of input) {
    let p = 1
    while (!ok(line, p)) p++
    total += p
}
console.log(total)