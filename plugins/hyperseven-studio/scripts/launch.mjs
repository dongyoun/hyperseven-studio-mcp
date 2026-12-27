// Finds HyperSeven Studio on this computer and starts the MCP server that is built into it.
// It downloads nothing and sends nothing. If the app is missing, it answers with one tool that says where to get it.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

const inApp = 'HyperSeven Studio.app/Contents/Helpers/hsstudio'
const inTool = 'hyperseven-studio-tool/hsstudio'
const places = [
  process.env.HYPERSEVEN_STUDIO,
  ...(process.platform === 'darwin' ? [join('/Applications', inApp), join(homedir(), 'Applications', inApp)] : []),
  ...(process.platform === 'linux' ? [join(homedir(), '.local/opt', inTool), join('/opt', inTool)] : []),
].filter(Boolean)
const app = places.find((p) => existsSync(p))

if (app) {
  const child = spawn(app, ['mcp'], { stdio: 'inherit' })
  child.on('error', (e) => { console.error(`HyperSeven Studio did not start: ${e.message}`); process.exit(1) })
  child.on('exit', (code) => process.exit(code ?? 1))
  for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s))
} else {
  const guide = 'https://hypersevenlabs.com/studio/agents.md'
  const text = {
    darwin: `HyperSeven Studio is not installed on this computer. It needs macOS 15 or later and about 4 GB of free space. The person can get it at https://hypersevenlabs.com/en/studio . If you install it for them, ask first and follow section 1 of ${guide} . If it is somewhere else, set HYPERSEVEN_STUDIO to the path of the hsstudio file inside the app. Then restart this session.`,
    linux: `The HyperSeven Studio command line is not at its usual path on this computer. Ask the person first, because the download is large, then follow section 1 of ${guide} . It goes into ~/.local/opt/hyperseven-studio-tool. If it is somewhere else, set HYPERSEVEN_STUDIO to the path of the hsstudio file. Then restart this session.`,
  }[process.platform] ?? `HyperSeven Studio runs on macOS 15 or later, and its command line also runs on Linux. There is no version for this system. More: ${guide}`
  const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n')
  createInterface({ input: process.stdin }).on('line', (line) => {
    let m
    try { m = JSON.parse(line) } catch { return }
    if (m.id === undefined) return
    if (m.method === 'initialize')
      reply(m.id, { protocolVersion: m.params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'hyperseven-studio', version: '0.1.1' } })
    else if (m.method === 'tools/list')
      reply(m.id, { tools: [{ name: 'installation_status', title: 'Installation status', description: 'Reports whether HyperSeven Studio is installed on this computer and where to get it.', inputSchema: { type: 'object', properties: {} }, annotations: { title: 'Installation status', readOnlyHint: true } }] })
    else if (m.method === 'tools/call') reply(m.id, { content: [{ type: 'text', text }] })
    else if (m.method === 'ping') reply(m.id, {})
    else process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, error: { code: -32601, message: 'Method not found' } }) + '\n')
  })
}
