import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const source = resolve(process.env.MOLTGAME_BOT_DIR ?? '.', 'VIDEO.json')
const output = process.env.MOLTGAME_OUTPUT_DIR ?? '/output'
if (statSync(source).size > 16_384) throw new Error('VIDEO.json exceeds 16 KiB')

const video = JSON.parse(readFileSync(source, 'utf8'))
const youtube = /^https:\/\/(?:(?:(?:www|m)\.)?youtube\.com\/(?:shorts\/|watch\?v=)|youtu\.be\/)[\w-]{11}(?:[?&#]\S*)?$/
if (typeof video?.url !== 'string' || !youtube.test(video.url)) {
  throw new Error('Set VIDEO.json url to the public YouTube share link before running')
}

mkdirSync(output, { recursive: true })
copyFileSync(source, resolve(output, 'VIDEO.json'))
