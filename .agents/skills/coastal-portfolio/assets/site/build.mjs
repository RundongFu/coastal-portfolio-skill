import { mkdir, cp, copyFile } from 'node:fs/promises'

const dist = new URL('./dist/', import.meta.url)
await mkdir(dist, { recursive: true })
for (const file of ['index.html', 'style.css', 'app.js']) {
  await copyFile(new URL(file, import.meta.url), new URL(file, dist))
}
await cp(new URL('./assets/', import.meta.url), new URL('./assets/', dist), { recursive: true })
console.log('静态网页已构建到 dist。')
