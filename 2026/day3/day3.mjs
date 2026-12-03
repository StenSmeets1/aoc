import { readFileSync } from 'fs'

const input = readFileSync('input.txt', 'utf-8').trim().split('\n')

let count = 0

for (let r = 0; r < input.length; r++) {
        for (let c = 0; c < input[0].length; c++) {
                for (let s = 1; r + s < input.length && c + s < input[0].length; s++) {
                        if (input[r][c] === '#' && input[r][c + s] === '#' && input[r + s][c] === '#' && input[r + s][c + s] === '#') {
                                count++
                        }
                }
        }
}

console.log(count)