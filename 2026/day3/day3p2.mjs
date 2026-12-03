import { readFileSync } from 'fs'

const input = readFileSync('input.txt', 'utf-8').trim().split('\n')

const rows = input.length
const cols = input[0].length

const isTree = (row, col) =>
    row >= 0 && row < rows && col >= 0 && col < cols && input[row][col] === '#'

let count = 0

for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (!isTree(r, c)) continue  
        for (let dr = 1; dr < rows; dr++) {
            for (let dc = 0; dc < cols; dc++) {
                if (
                    isTree(r + dr, c + dc) &&
                    isTree(r + dc, c - dr) &&
                    isTree(r + dr + dc, c + dc - dr)
                ) {
                    count++
                }
            }
        }
    }
}

console.log(count)