# Cómo publicar App Finanzas en Internet

Sigue estos pasos **en orden**. No hace falta programar más: es configurar Supabase, subir el código y enlazar Vercel (recomendado) o GitHub Pages.

---

## Paso 0 — Instalar Node.js (solo una vez en tu PC)

1. Descarga e instala Node.js LTS desde https://nodejs.org  
2. Cierra y vuelve a abrir PowerShell o Cursor.  
3. Comprueba:

```powershell
node -v
npm -v
```

---

## Paso 1 — Base de datos en Supabase (obligatorio)

La app **no guarda datos en el móvil**: todo va a Supabase en la nube.

1. Entra en https://supabase.com y crea una cuenta / proyecto nuevo.  
2. En el proyecto: **SQL Editor** → **New query**.  
3. Copia y ejecuta todo el archivo `supabase/migrations/001_initial_schema.sql`.  
   - Si aparece `type "tipo_gasto" already exists`, **no pasa nada**: vuelve a ejecutar el mismo archivo (ya es idempotente) o comprueba en **Table Editor** que existan `meses`, `categorias`, `transacciones` y `huchas_proyectos`.  
4. Ve a **Project Settings → API** y anota:
   - **Project URL** → será `VITE_SUPABASE_URL`
   - **anon public** key → será `VITE_SUPABASE_ANON_KEY`

---

## Paso 2 — Probar en tu ordenador

En PowerShell, dentro de la carpeta del proyecto:

```powershell
cd "C:\Users\arghos\Downloads\ZZ_PERSONAL\Cursor\App FInanzas"
npm install
copy .env.example .env
```

Edita `.env` y pega tus dos valores de Supabase:

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

Arranca:

```powershell
npm run dev
```

Abre la URL que muestra (suele ser http://localhost:5173). Configura el mes en **Día 1** y prueba un gasto en **Día a día**.

---

## Paso 3 — Subir el código a GitHub

1. Crea un repositorio vacío en https://github.com/new (sin README si ya tienes archivos locales).  
2. En PowerShell:

```powershell
cd "C:\Users\arghos\Downloads\ZZ_PERSONAL\Cursor\App FInanzas"
git init
git add .
git commit -m "App finanzas: React, Tailwind y Supabase"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

(Sustituye `TU_USUARIO` y `TU_REPO` por los tuyos.)

---

## Paso 4A — Publicar con Vercel (recomendado)

**Por qué Vercel:** variables de entorno fáciles, HTTPS automático, sin configurar rutas base como en GitHub Pages.

1. Entra en https://vercel.com e inicia sesión con GitHub.  
2. **Add New → Project** → importa tu repositorio.  
3. Vercel detecta Vite. Deja:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. En **Environment Variables** añade (Production y Preview):
   - `VITE_SUPABASE_URL` = tu URL de Supabase  
   - `VITE_SUPABASE_ANON_KEY` = tu anon key  
5. Pulsa **Deploy**.

En unos minutos tendrás una URL tipo `https://tu-proyecto.vercel.app`.

### Después del primer despliegue

En Supabase → **Authentication → URL Configuration** (si más adelante usas login) añade la URL de Vercel. Con la configuración actual (solo anon key + RLS abierto) la app debería funcionar sin auth.

---

## Paso 4B — Alternativa: GitHub Pages

Útil si quieres todo gratis en GitHub sin Vercel.

1. En el repo de GitHub: **Settings → Secrets and variables → Actions** → crea:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
2. **Settings → Pages → Build and deployment → Source:** **GitHub Actions**.  
3. Si la URL será `https://usuario.github.io/NOMBRE-REPO/` (no la raíz de `usuario.github.io`), en el workflow `.github/workflows/deploy-github-pages.yml` descomenta y pon:

```yaml
VITE_BASE_PATH: /NOMBRE-REPO/
```

4. Haz push a `main`; el workflow desplegará solo.

La URL aparecerá en **Settings → Pages**.

---

## Resumen: qué hace cada pieza

| Pieza | Función |
|--------|---------|
| **Tu PC + `npm run dev`** | Desarrollo y pruebas locales |
| **Supabase** | Base de datos en la nube (meses, gastos, huchas) |
| **GitHub** | Guarda el código |
| **Vercel o GitHub Pages** | Sirve la web estática (HTML/JS) por HTTPS |
| **`.env` / secrets** | Conectan la web publicada con tu proyecto Supabase |

---

## Seguridad (importante antes de compartir la URL)

La migración actual permite leer/escribir a **cualquiera** que tenga la URL y la anon key (está en el JavaScript del navegador). Para uso personal está bien al inicio; para algo público conviene añadir **login con Supabase Auth** y políticas RLS por usuario.

---

## Problemas frecuentes

| Síntoma | Solución |
|---------|----------|
| Pantalla “Supabase no configurado” | Faltan variables en Vercel/Pages o en `.env` local |
| Error al guardar gastos | Revisa que ejecutaste el SQL de migración |
| `tipo_gasto already exists` | Ejecuta de nuevo `001_initial_schema.sql` (versión actual) o verifica tablas en Table Editor |
| GitHub Pages en blanco | Falta `VITE_BASE_PATH=/nombre-repo/` |
| `npm` no reconocido | Instala Node y reinicia la terminal |

---

## Orden mínimo si solo quieres la URL ya

1. Supabase + SQL  
2. `npm install` + `.env` + probar local  
3. Push a GitHub  
4. Conectar repo en **Vercel** y pegar las dos variables  
5. Abrir la URL de Vercel en el móvil
