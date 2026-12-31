// Temporary: Better Auth 1.7.25 omits the User-Agent header GitHub needs, so
// sign-in can fail on Workers (better-auth#13499, Pages CMS Cloudflare docs).
// Delete this file and the "postinstall" script once Better Auth includes the fix.
import { readFileSync, writeFileSync } from 'node:fs'
const file = new URL('../node_modules/@better-auth/core/dist/social-providers/github.mjs', import.meta.url)
const header = 'headers: { "User-Agent": "better-auth" },'
let code = readFileSync(file, 'utf8')
if (!code.includes(header)) {
  for (const call of ['await authorizationCodeRequest({', 'return refreshAccessToken({']) {
    if (code.split(call).length !== 2) throw new Error(`Better Auth changed; check whether this fix is still needed (${call})`)
    code = code.replace(call, `${call}\n${header}`)
  }
  writeFileSync(file, code)
}
