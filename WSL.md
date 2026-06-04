# Trabajar con este proyecto desde WSL (Windows)

Tu copia de desarrollo recomendada está en el sistema de archivos **Linux de WSL**, no en `C:\...`, para que `npm` vaya más rápido y el hot-reload funcione bien.

## Ruta del proyecto en WSL

```text
~/projects/app-finanzas
```

Equivalente en Windows Explorer:

```text
\\wsl$\Ubuntu\home\TU_USUARIO\projects\app-finanzas
```

(Sustituye `Ubuntu` por el nombre de tu distro si es distinto, p. ej. `Ubuntu-22.04`.)

---

## 1. Instalar herramientas en WSL (solo una vez)

Abre **Ubuntu** (o tu terminal WSL) y ejecuta:

```bash
sudo apt update
sudo apt install -y git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
git --version
```

---

## 2. Ir al proyecto y dependencias

```bash
cd ~/projects/app-finanzas
cp .env.example .env   # si aún no tienes .env; edítalo con nano o code
npm install
npm run dev
```

Abre en el navegador de Windows: http://localhost:5173

---

## 3. Abrir el proyecto en Cursor desde WSL

**Opción A (recomendada)** — Desde la terminal WSL, dentro del proyecto:

```bash
cd ~/projects/app-finanzas
cursor .
```

(Si `cursor` no existe: en Cursor en Windows → Command Palette → *Shell Command: Install 'cursor' command in PATH*, y usa la terminal **integrada WSL**.)

**Opción B** — En Cursor en Windows:

1. `Ctrl+Shift+P` → **WSL: Connect to WSL**
2. **File → Open Folder** → `/home/TU_USUARIO/projects/app-finanzas`

Así el agente y la terminal usan Linux, no `C:\`.

---

## 4. Git y GitHub desde WSL

```bash
cd ~/projects/app-finanzas
git init
git add .
git commit -m "App finanzas"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

Configura nombre y email si Git lo pide:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

---

## 5. ¿Qué pasa con la carpeta en `C:\...`?

- La carpeta en **Downloads/Cursor** puede quedarse como copia de respaldo o borrarla cuando confirmes que todo funciona en WSL.
- **No edites las dos a la vez** o tendrás cambios duplicados.
- Para volver a sincronizar Windows → WSL (si cambiaste algo solo en Windows):

```bash
rsync -a --exclude node_modules --exclude dist \
  "/mnt/c/Users/arghos/Downloads/ZZ_PERSONAL/Cursor/App FInanzas/" \
  ~/projects/app-finanzas/
```

---

## 6. Despliegue (Vercel)

Igual que en `DESPLIEGUE.md`: el repo en GitHub se conecta a Vercel. Puedes hacer `git push` desde WSL sin problema.

---

## Resumen

| Dónde | Uso |
|--------|-----|
| `~/projects/app-finanzas` (WSL) | Desarrollo diario, `npm`, Cursor |
| Supabase (nube) | Base de datos |
| GitHub + Vercel | Código y web pública |
