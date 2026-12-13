import { cp, mkdir, readdir, readFile } from 'node:fs/promises'
import { resolve, join, dirname, relative, sep, isAbsolute } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const source = fileURLToPath(new URL('../assets/site/', import.meta.url))
const [dest, ...rest] = process.argv.slice(2)
if (!dest || rest.length || dest.startsWith('-')) {
  console.error('用法：node scripts/create.mjs 新网页目录')
  process.exit(2)
}
const target = resolve(dest)
const skill = resolve(source, '../..')
const rel = relative(skill, target)
if (!rel.startsWith('..' + sep) && !isAbsolute(rel)) {
  throw new Error('请在技能目录之外生成网页。')
}
await mkdir(dirname(target), {recursive:true})
try { await mkdir(target) } catch (err) {
  if (err.code === 'EEXIST') throw new Error('目录已存在，请另选新目录。原文件未改动。')
  throw err
}
for (const name of await readdir(source)) {
  await cp(join(source, name), join(target, name), {recursive:true, force:false, errorOnExist:true})
}
execFileSync(process.execPath, ['build.mjs'], {cwd:target, stdio:'inherit'})
async function verify(folder='') {
  let count=0
  for (const entry of await readdir(join(source,folder), {withFileTypes:true})) {
    const name=join(folder,entry.name)
    if (entry.isDirectory()) { count+=await verify(name); continue }
    if (name==='build.mjs') continue
    const original=await readFile(join(source,name))
    const copied=await readFile(join(target,'dist',name))
    if (!original.length || !original.equals(copied)) throw new Error('构建文件不一致：'+name)
    count++
  }
  return count
}
console.log('已校验 '+await verify()+' 个文件。入口：'+join(target,'dist','index.html'))
