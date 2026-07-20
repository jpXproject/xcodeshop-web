# Cursor Desktop — XCodeShop

## Buka project

1. **File → Open Folder…** → `D:\xcodeshop-web`  
   atau buka `xcodeshop-web.code-workspace`
2. Pastikan folder aktif di sidebar Explorer

## Terminal

- Default: **PowerShell** (cwd = workspace)
- Buka terminal: `` Ctrl+` ``
- Profile khusus: Terminal dropdown → **XCodeShop Dev**

## Jalankan app (Task)

1. `Ctrl+Shift+P` → **Tasks: Run Task**
2. Pilih:
   - `XCodeShop: Install`
   - `XCodeShop: Dev Server` ← default build task (`Ctrl+Shift+B`)
   - `XCodeShop: Build`
   - `XCodeShop: Start (prod)`

Dev server: [http://localhost:3000](http://localhost:3000)

## Agent (Cursor Chat / Agent)

- Rules otomatis: `.cursor/rules/xcodeshop.mdc` (`alwaysApply`)
- Konteks project: `AGENTS.md`
- Mode Agent: chat → pilih **Agent** → minta perubahan kode / redesign / fix

## Env Supabase

1. Salin `.env.example` → `.env.local` (sudah dibuat stub)
2. Isi dari Supabase → Settings → API:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Restart Dev Server setelah simpan

## Extensi disarankan

Cursor akan prompt install dari `.vscode/extensions.json`:
- Tailwind CSS IntelliSense
- ESLint
- Prettier
