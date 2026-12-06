import { readFileSync } from 'fs'

const lines = readFileSync('input.txt', 'utf-8').trim().split(/\r?\n/)

const graph = new Map()

const link = (a, b) => {
    if (!graph.has(a)) graph.set(a, new Set())
    if (!graph.has(b)) graph.set(b, new Set())
    graph.get(a).add(b)
    graph.get(b).add(a)
}

for (const line of lines) {
    const [id, list] = line.split('-')
    for (const other of list.split(',')) {
        link(id.trim(), other.trim())
    }
}

const bfs = (start) => {
    const dist = new Map([[start, 0]])
    const queue = [start]
    for (let i = 0; i < queue.length; i++) {
        const current = queue[i]
        for (const next of graph.get(current)) {
            if (!dist.has(next)) {
                dist.set(next, dist.get(current) + 1)
                queue.push(next)
            }
        }
    }
    return dist
}

const corners = [...graph.keys()].filter(id => graph.get(id).size === 2)
const N = Math.sqrt(graph.size)

const A = corners[0]
const distA = bfs(A)
const B = corners.find(c => c !== A && distA.get(c) === N - 1)
const distB = bfs(B)

const localCoord = (id) => {
    const a = distA.get(id)
    const b = distB.get(id)
    return [(a - b + N - 1) / 2, (a + b - (N - 1)) / 2]
}

const orientations = [
    (x, y) => [x, y],
    (x, y) => [-x, y],
    (x, y) => [x, -y],
    (x, y) => [-x, -y],
    (x, y) => [y, x],
    (x, y) => [-y, x],
    (x, y) => [y, -x],
    (x, y) => [-y, -x],
]

const targets = {
    '1': [47, 30],
    '2': [29, 59],
    '3': [56, 35],
}

for (const orient of orientations) {
    const [ox, oy] = orient(...localCoord('1'))
    const offsetX = targets['1'][0] - ox
    const offsetY = targets['1'][1] - oy

    const place = (id) => {
        const [px, py] = orient(...localCoord(id))
        return [px + offsetX, py + offsetY]
    }

    const matches = ['2', '3'].every(id => {
        const [px, py] = place(id)
        return px === targets[id][0] && py === targets[id][1]
    })

    if (matches) {
        const [x, y] = place('2026')
        console.log(`${x},${y}`)
        break
    }
}