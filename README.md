# Training Tracker — Sito di documentazione

Questo repository contiene il sito web di **Training Tracker**: una
landing page e una documentazione tecnica completa del progetto.

Il sito è online su **<https://trainingtrack-web.vercel.app>** e viene
deployato automaticamente su Vercel ad ogni push sul branch `main`.

## Cos'è

- **Landing page** (`/`): pagina di presentazione del progetto.
- **Documentazione** (`/docs`): spiegazioni tecniche scritte in italiano
  discorsivo, pensate per chi non conosce ancora Flutter o Supabase.
  Sono il materiale di studio principale per l'interrogazione orale del
  progetto scolastico.

## Tecnologie

- **Next.js 15** (App Router) con React Server Components.
- **Tailwind CSS** per gli stili.
- **Fumadocs MDX** per il sistema di documentazione (sidebar, search,
  table of contents).
- **Vercel** per il deploy.

## Struttura

```
app/                    # routing Next.js (landing + /docs)
components/             # componenti React (Hero, Features, ...)
content/
  docs/                 # tutte le pagine .mdx della documentazione
lib/                    # source loader Fumadocs
public/                 # immagini, favicon, og:image
```

## Sviluppo locale

```bash
npm install
npm run dev
```

Apri <http://localhost:3000>.

## Deploy

Il deploy è automatico: ogni push su `main` triggera una build su Vercel.
Non servono variabili d'ambiente perché il sito è completamente statico.

## Repository dell'app

Il codice dell'applicazione Flutter vive in una repository separata:
**<https://github.com/camillodellacorte/trainingtrackk>**.
