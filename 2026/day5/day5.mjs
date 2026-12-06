import { readFileSync } from 'fs'

const text = readFileSync("input.txt", "utf-8")
const buttons = [...text.matchAll(/\[([^\]]+)\]/g)].map(m => m[1])

const press = (v, b) => {
        if (b === "oct") return Number(v.toString(8))
        if (b === "bksp") return Math.floor(v / 10)
        let m 
        if ((m = b.match(/^\*(\d+)$/))) return v * Number(m[1])
        if ((m = b.match(/^\/(\d+)$/))) return Math.floor(v / Number(m[1]))
        if ((m = b.match(/^(\d+)->(\d+)$/))) return Number(String(v).replaceAll(m[1], m[2]))
        return Number(String(v) + b)
}

const reached = new Set([0])
let frontier = new Set([0])

for (let step = 0; step < 3; step++) {
    const next = new Set()
    for (const v of frontier) {
        for (const b of buttons) {
            next.add(press(v, b))
        }
    }
    for (const n of next) reached.add(n)
    frontier = next
}

let sum = 0
for (const n of reached) sum += n

console.log(sum)