# Podlahy Premium - Webová prezentace podlahářské firmy

## Popis projektu

Profesionální webová prezentace podlahářské firmy vytvořená v React s důrazem na SEO optimalizaci a vizuální kvalitu. Web je navržený ve světlých a dřevěných barvách, které odrážejí povahu podlahářského řemesla.

## Technologie

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui komponenty
- **Routing**: Wouter (React Router alternative)
- **Forms**: React Hook Form + Zod validace
- **Fonts**: Inter (UI) + Playfair Display (nadpisy)

## Struktura projektu

### Stránky (3 hlavní)

1. **Domů (/)** - Úvodní stránka s hero sekcí, službami a galerií realizací
2. **Ceník (/cenik)** - Přehled materiálů a ceník služeb
3. **Kontakt (/kontakt)** - Kontaktní formulář a informace o firmě

### Komponenty

- `Header.tsx` - Navigace s responzivním menu
- `Footer.tsx` - Footer se třemi sloupci (služby, kontakt, info)
- `SEO.tsx` - Komponenta pro dynamické SEO meta tagy
- Všechny stránky mají vlastní SEO optimalizaci

### Design systém

#### Barvy (světlé a dřevěné tóny)
- **Background**: Teplá krémová (30 25% 92%)
- **Primary (dřevěný akcent)**: Středně dubový hnědý (30 35% 45%)
- **Card**: Světlý písek (25 40% 85%)
- **Foreground**: Tmavé dřevo (25 30% 25%)
- **Border**: Jemné ohraničení (30 20% 85%)

#### Typography
- **Nadpisy**: Playfair Display (serif) - elegantní vzhled řemesla
- **Body text**: Inter (sans-serif) - čitelnost
- **Hierarchie**: H1 (5xl/6xl), H2 (3xl/4xl), H3 (2xl/3xl)

#### Spacing
- Section padding: py-16 md:py-24
- Container: max-w-7xl
- Gap: 6-8 (Tailwind units)

## SEO optimalizace

### Meta tagy (Statické + Dynamické)

**Statické meta tagy** (v `client/index.html`):
- Základní `<title>` tag pro homepage
- Base Open Graph a Twitter Card tagy
- Tyto jsou viditelné pro všechny crawlery i bez JavaScriptu

**Dynamické meta tagy** (přes `SEO.tsx` komponentu):
- Každá stránka aktualizuje title a description po načtení
- Funguje pro moderní crawlery (Google, Bing)
- Starší crawlery uvidí pouze statické meta tagy z `index.html`

### Strukturovaná data (JSON-LD)
- LocalBusiness schema na homepage (přímo v HTML)
- Informace o firmě, adrese, otevírací době
- Viditelné pro všechny crawlery

### Soubory
- `public/robots.txt` - Povoluje všechny crawlery
- `public/sitemap.xml` - Mapa webu se všemi stránkami

### ⚠️ Důležité poznámky k SEO

Tento projekt je **Single Page Application (SPA)** s client-side routingem. To znamená:

✅ **Funguje dobře pro:**
- Moderní vyhledávače (Google, Bing) - vykonávají JavaScript
- Sdílení na sociálních sítích (po otevření stránky)
- Uživatelské zkušenosti a navigaci

⚠️ **Omezení:**
- Všechny stránky sdílejí stejné statické meta tagy pro crawlery bez JS
- Meta tagy se aktualizují pouze po načtení Reactu
- Není to "true SSG" s předem vygenerovanými HTML pro každou URL

💡 **Pro maximální SEO (volitelné upgrade):**
Pokud potřebujete, aby každá stránka měla vlastní předgenerované HTML s unikátními meta tagy, zvažte:
1. Migraci na Next.js s `output: 'export'`
2. Použití Astro nebo jiného SSG frameworku
3. Server-side rendering (SSR)

Pro většinu malých firem je současná implementace **zcela dostačující**, protože Google a Bing správně indexují SPA aplikace.

## Obrázky

Všechny obrázky jsou vygenerovány AI a optimalizovány:

1. **Hero image**: Moderní obývák s dubovou podlahou
2. **Materiály**: Dub, vinyl, laminát (detail textury)
3. **Galerie**: Jídelna, ložnice s různými podlahami

Obrázky jsou importovány pomocí `@assets` aliasu z `attached_assets/generated_images/`.

## Responzivní design

- Mobile-first přístup
- Breakpointy: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hamburger menu na mobilech
- Tabulka ceníku se mění na karty na mobilech
- Grid layouty se přizpůsobují (3→2→1 sloupce)

## Jak spustit projekt

```bash
# Instalace závislostí (již nainstalováno)
npm install

# Spuštění dev serveru
npm run dev
```

Aplikace běží na `http://localhost:5000`

## Jak exportovat statický web

### Build pro produkci

```bash
# Vytvoří optimalizovanou build ve složce dist/public
npm run build
```

### Obsah pro export

Po buildu najdete v `dist/public/` složce:
- `index.html` - Hlavní HTML soubor
- `assets/` - CSS, JS, obrázky (optimalizované)
- `robots.txt` - SEO soubor
- `sitemap.xml` - Mapa webu

### Deployment na vlastní hosting

1. **Build projektu**: Spusťte `npm run build`
2. **Zkopírujte obsah** složky `dist/public/` na váš web hosting
3. **Nahrajte na GitHub**: 
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

### Hosting doporučení

- **GitHub Pages**: Zdarma, snadné nastavení
- **Netlify**: Automatický deploy z GitHub
- **Vercel**: Rychlý a jednoduchý
- **Vlastní server**: Nahrajte obsah `dist/public/` přes FTP

### Konfigurace serveru

Pro správné fungování SPA (Single Page Application) routingu nastavte server, aby vždy vracel `index.html` pro všechny URL.

**Apache (.htaccess)**:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx**:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Údržba a úpravy

### Změna textu

- **Název firmy**: `client/src/components/Header.tsx` - změňte "Podlahy Premium"
- **Kontakty**: `client/src/components/Footer.tsx` a `client/src/pages/Kontakt.tsx`
- **Ceník**: `client/src/pages/Cenik.tsx` - pole `materials` a `services`

### Změna obrázků

Nahraďte soubory v `attached_assets/generated_images/` nebo změňte importy v:
- `client/src/pages/Home.tsx`
- `client/src/pages/Cenik.tsx`

### Změna barev

Barvy upravíte v `client/src/index.css` v sekci `:root`:
```css
--background: 30 25% 92%;  /* Hlavní pozadí */
--primary: 30 35% 45%;     /* Dřevěný akcent */
--card: 25 40% 85%;        /* Pozadí karet */
```

## Features

✅ 3 stránky (Domů, Ceník, Kontakt)
✅ Kompletní SEO (meta tagy, Open Graph, structured data)
✅ Responzivní design (mobile-first)
✅ Kontaktní formulář s validací
✅ Profesionální český obsah
✅ Světlé a dřevěné barvy
✅ Optimalizované obrázky
✅ Přístupnost (ARIA labels, keyboard navigation)
✅ Sitemap.xml a robots.txt
✅ Připraveno pro static export

## Poznámky

- Web neobsahuje backend - kontaktní formulář jen simuluje odeslání
- Pro skutečné odesílání emailů by bylo potřeba přidat API endpoint
- Všechny ceny a informace jsou ilustrativní
- Mapa používá Google Maps embed (placeholder koordináty Praha)

## Autor

Vytvořeno pro podlahářskou firmu s důrazem na profesionalitu, čitelnost a SEO optimalizaci.
