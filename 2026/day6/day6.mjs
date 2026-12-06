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

const corners = [...graph.keys()].filter(id => graph.get(id).size === 2)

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

const cornerDistances = corners.map(bfs)

let best = Infinity
let bestId = null

for (const id of graph.keys()) {
    const worst = Math.max(...cornerDistances.map(d => d.get(id)))
    if (worst < best) {
        best = worst
        bestId = id
    }
}

console.log(bestId)