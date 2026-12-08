import { readFileSync } from 'fs'

const lines = readFileSync('input.txt', 'utf-8').trim().split(/\r?\n/)

const index = new Map()
const id = (n) => {
    if (!index.has(n)) index.set(n, index.size)
    return index.get(n)
}

const eqs = []

for (const line of lines) {
    let m
    if ((m = line.match(/^([A-Z]+) is at (-?\d+),(-?\d+)$/))) {
        eqs.push({ c: [[id(m[1]), 1]], x: Number(m[2]), y: Number(m[3]) })
    } else if ((m = line.match(/^([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)$/))) {
        eqs.push({ c: [[id(m[1]), 1], [id(m[4]), -1]], x: Number(m[2]), y: Number(m[3]) })
    } else if ((m = line.match(/^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/))) {
        eqs.push({ c: [[id(m[1]), 2], [id(m[2]), -1], [id(m[3]), -1]], x: 0, y: 0 })
    }
}

const n = index.size
const rows = eqs.map(e => {
    const r = new Float64Array(n + 2)
    for (const [i, v] of e.c) r[i] += v
    r[n] = e.x
    r[n + 1] = e.y
    return r
})

const EPS = 1e-9
const pivotRowOf = new Array(n).fill(-1)
let rank = 0

for (let col = 0; col < n && rank < rows.length; col++) {
    let best = -1
    let bestVal = EPS
    for (let r = rank; r < rows.length; r++) {
        const v = Math.abs(rows[r][col])
        if (v > bestVal) {
            bestVal = v
            best = r
        }
    }
    if (best === -1) continue
    ;[rows[rank], rows[best]] = [rows[best], rows[rank]]
    const p = rows[rank][col]
    for (let j = 0; j < n + 2; j++) rows[rank][j] /= p
    for (let r = 0; r < rows.length; r++) {
        if (r === rank) continue
        const f = rows[r][col]
        if (Math.abs(f) < EPS) continue
        for (let j = 0; j < n + 2; j++) rows[r][j] -= f * rows[rank][j]
    }
    pivotRowOf[col] = rank
    rank++
}

const xi = index.get('X')
const pr = pivotRowOf[xi]

if (pr === -1) {
    console.log('X is not determined')
} else {
    let free = false
    for (let j = 0; j < n; j++) {
        if (j !== xi && Math.abs(rows[pr][j]) > 1e-6) free = true
    }
    if (free) {
        console.log('X depends on undetermined locations')
    } else {
        console.log(`${Math.round(rows[pr][n] * 2) / 2},${Math.round(rows[pr][n + 1] * 2) / 2}`)
    }
}