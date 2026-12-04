import { readFileSync } from 'fs'

const barcode = readFileSync('input.txt', 'utf-8').replace(/\s/g, '')

const works = (line, p) => {
    const slots = new Array(p).fill(null)
    for (let i = 0; i < line.length; i++) {
        if (line[i] === '?') continue
        const k = i % p
        if (slots[k] === null) {
            slots[k] = line[i]
        } else if (slots[k] !== line[i]) {
            return false
        }
    }
    return true
}

for (let p = 1; p <= barcode.length; p++) {
    if (works(barcode, p)) {
        console.log(p)
        break
    }
}