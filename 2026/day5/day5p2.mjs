import { readFileSync } from 'fs'

const text = readFileSync('input.txt', 'utf-8')
const buttons = [...text.matchAll(/\[([^\]]+)\]/g)].map(m => m[1])

const press = (v, b) => {
    if (b === 'oct') return Number(v.toString(8))
    if (b === 'bksp') return Math.floor(v / 10)
    let m
    if ((m = b.match(/^\*(\d+)$/))) return v * Number(m[1])
    if ((m = b.match(/^\/(\d+)$/))) return Math.floor(v / Number(m[1]))
    if ((m = b.match(/^(\d+)->(\d+)$/))) return Number(String(v).replaceAll(m[1], m[2]))
    return Number(String(v) + b)
}

const reached = new Set([0])
const todo = [0]

while (todo.length > 0) {
    const v = todo.pop()
    for (const b of buttons) {
        const result = press(v, b)
        if (result <= 9999 && !reached.has(result)) {
            reached.add(result)
            todo.push(result)
        }
    }
}

let sum = 0
for (const n of reached) sum += n

console.log(sum)