# Chat — React + Vite PWA

Ikki foydalanuvchi o'rtasidagi oddiy chat ilovasi. Sayt **PWA**: uni telefonga ilova sifatida o'rnatish mumkin va internet bo'lmaganda ham ishlaydi (xabarlar brauzerning localStorage'ida saqlanadi).

## Ishga tushirish

```bash
npm install
npm run dev       # ishlab chiqish rejimi
npm run build     # production build (dist/)
npm run preview   # build'ni lokal tekshirish: PWA faqat build'da ishlaydi
```

## PWA

- `vite.config.js` — `vite-plugin-pwa` sozlamalari: ilova nomi, ranglar, ikonkalar va offline kesh.
- `public/` — ikonkalar: `icon.svg` (favicon), `pwa-*.png` (Android), `maskable-icon-512x512.png` (Android moslashuvchan ikonka), `apple-touch-icon-180x180.png` (iPhone).
- Yangi versiya joylanganda ilova keyingi ochilishida o'zi yangilanadi.

### Telefonga o'rnatish

- **Android (Chrome):** saytni oching → menyu (⋮) → **Ilovani o'rnatish** / **Install app**.
- **iPhone (Safari):** saytni oching → **Ulashish** tugmasi → **Bosh ekranga qo'shish** / **Add to Home Screen**.

## Netlify'ga joylash

`netlify.toml` tayyor: build buyrug'i, `dist` papkasi, Node 22 va PWA fayllari uchun kesh sarlavhalari.

1. [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → GitHub → shu repo.
2. Sozlamalar `netlify.toml` dan avtomatik olinadi → **Deploy**.

PWA faqat HTTPS orqali ishlaydi; Netlify buni avtomatik ta'minlaydi.
