import { readFileSync } from 'fs'

const lines = readFileSync('input.txt', 'utf-8').trim().split(/\r?\n/)

const known = new Map()
const rules = new Map()

for (const line of lines) {
    let m
    if ((m = line.match(/^([A-Z]+) is at (-?\d+),(-?\d+)$/))) {
        known.set(m[1], [Number(m[2]), Number(m[3])])
    } else if ((m = line.match(/^([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)$/))) {
        rules.set(m[1], { type: 'offset', from: m[4], dx: Number(m[2]), dy: Number(m[3]) })
    } else if ((m = line.match(/^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/))) {
        rules.set(m[1], { type: 'between', a: m[2], b: m[3] })
    }
}

let changed = true
while (changed && !known.has('SHOVEL')) {
    changed = false
    for (const [name, rule] of rules) {
        if (known.has(name)) continue
        if (rule.type === 'offset' && known.has(rule.from)) {
            const [x, y] = known.get(rule.from)
            known.set(name, [x + rule.dx, y + rule.dy])
            changed = true
        } else if (rule.type === 'between' && known.has(rule.a) && known.has(rule.b)) {
            const [x1, y1] = known.get(rule.a)
            const [x2, y2] = known.get(rule.b)
            known.set(name, [(x1 + x2) / 2, (y1 + y2) / 2])
            changed = true
        }
    }
}

const [x, y] = known.get('SHOVEL')
console.log(`${x},${y}`)