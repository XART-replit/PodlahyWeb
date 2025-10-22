# Jak exportovat a nahrát web na vlastní hosting

## Krok 1: Build projektu

V terminálu spusťte:

```bash
npm run build
```

Tento příkaz vytvoří optimalizovanou verzi webu ve složce `dist/public/`.

## Krok 2: Co se vytvoří

Po buildu najdete tyto soubory:

```
dist/public/
├── index.html          # Hlavní HTML soubor
├── assets/             # Složka s optimalizovanými soubory
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [obrázky].png
├── robots.txt          # SEO soubor pro vyhledávače
└── sitemap.xml         # Mapa webu
```

## Krok 3: Download souborů

### Z Replit:

1. V levém panelu klikněte na složku `dist/public/`
2. Klikněte pravým tlačítkem → **Download as zip**
3. Rozbalte ZIP na vašem počítači

## Krok 4: Nahrání na hosting

### Varianta A: FTP Upload (klasický hosting)

1. Připojte se k vašemu webhostingu přes FTP klienta (FileZilla, Total Commander, apod.)
2. Nahrajte OBSAH složky `dist/public/` do kořenové složky webu (obvykle `public_html/` nebo `www/`)
3. Ujistěte se, že soubory `index.html`, `robots.txt`, `sitemap.xml` a složka `assets/` jsou v kořenovém adresáři

### Varianta B: GitHub Pages (zdarma)

1. Vytvořte nový repozitář na GitHubu
2. Nahrajte obsah `dist/public/` do repozitáře:
   ```bash
   cd dist/public
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/vase-jmeno/vase-repo.git
   git push -u origin main
   ```
3. V nastavení repozitáře zapněte GitHub Pages
4. Web bude dostupný na `https://vase-jmeno.github.io/vase-repo/`

### Varianta C: Netlify/Vercel (zdarma, s automatickým deploy)

**Netlify:**
1. Zaregistrujte se na [netlify.com](https://netlify.com)
2. Klikněte na "Add new site" → "Deploy manually"
3. Přetáhněte složku `dist/public/` do okna
4. Web je online okamžitě!

**Vercel:**
1. Zaregistrujte se na [vercel.com](https://vercel.com)
2. Nahrajte projekt na GitHub (viz Varianta B)
3. V Vercel klikněte "Import Project" a vyberte váš GitHub repozitář
4. Vercel automaticky rozpozná build a nasadí web

## Krok 5: Konfigurace serveru (důležité!)

Pro správné fungování React routingu (wouter) musíte nastavit server, aby vždy vracel `index.html`:

### Apache (.htaccess)

Vytvořte soubor `.htaccess` v kořenovém adresáři:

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

### Nginx

Přidejte do konfigurace:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Krok 6: Ověření

Po nahrání zkontrolujte:

- ✅ Web se načítá na vaší doméně
- ✅ Všechny stránky fungují (/cenik, /kontakt)
- ✅ Obrázky se zobrazují správně
- ✅ Kontaktní formulář funguje (simuluje odeslání)
- ✅ Responzivní design funguje na mobilu
- ✅ Meta tagy se aktualizují při přechodu mezi stránkami

### SEO kontrola

Pro ověření SEO můžete použít:
- [Google Search Console](https://search.google.com/search-console) - ověření indexace
- [Meta Tags Preview](https://metatags.io/) - náhled meta tagů
- Zobrazit zdroj stránky (Ctrl+U) - zkontrolovat statické meta tagy v `<head>`

## Vlastní doména

Pokud chcete použít vlastní doménu (např. `www.vase-firma.cz`):

1. V nastavení domény u registrátora nastavte DNS záznamy
2. Pro GitHub Pages: CNAME záznam na `vase-jmeno.github.io`
3. Pro Netlify/Vercel: Následujte jejich průvodce v dashboard
4. Pro klasický hosting: Nastavte A záznam na IP adresu serveru

## Aktualizace webu

Když budete chtít změnit obsah:

1. Upravte soubory v Replit projektu
2. Spusťte `npm run build`
3. Stáhněte nový `dist/public/`
4. Nahrajte na hosting (přepište staré soubory)

## Časté problémy

### Stránky /cenik a /kontakt vrací 404

➡️ Chybí konfigurace serveru (viz Krok 5)

### Obrázky se nenačítají

➡️ Zkontrolujte, že složka `assets/` byla nahrána správně

### Web se zobrazuje špatně

➡️ Vyčistěte cache prohlížeče (Ctrl+F5)

## Potřebujete pomoc?

Kontaktujte webového administrátora vašeho hostingu - pomohou vám s nahráním souborů a konfigurací serveru.
