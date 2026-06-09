# Prompt Dokumentasi Notion AI.QURAN (Bahasa Indonesia)

**Copy-paste seluruh prompt ini ke Notion AI untuk generate dokumentasi lengkap project:**

```
Buat halaman dokumentasi Notion lengkap untuk aplikasi web \"AI.QURAN\" saya. Gunakan layout profesional dengan emoji, divider, callout, toggle, code block, dan placeholder gambar. Cover dari setup awal sampai hasil akhir. Struktur persis seperti ini:

## 📖 Gambaran Umum Project
- **Judul**: AI.QURAN - Aplikasi Pembaca Quran Modern
- Aplikasi React bertema gelap indah untuk browsing surat Quran berdasarkan nama atau Juz.
- **Tech Stack**: 
  - React 19.2.4 + React Router 7.13.2
  - Vite 8.0.1 (build tool)
  - Tailwind CSS 3.4.19 (styling)
  - API equran.id (data Quran)
- **Fitur**:
  - 📱 Responsive (mobile/desktop)
  - 🔍 Pencarian surat berdasarkan nama Latin
  - 📂 Browsing 30 Juz (grouping sederhana)
  - 📄 Halaman detail: Teks Arab (RTL) + Terjemahan Indonesia
  - 🎨 Tema gelap dengan aksen emerald
- [Placeholder Screenshot: Halaman beranda dengan kartu surat]

## 🚀 Setup Awal
Langkah detail dari nol:

1. Buat project Vite React:
```
npm create vite@latest quran -- --template react
cd quran
```

2. Install dependencies:
```
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Konfigurasi tailwind.config.js:
```js
export default {
  content: [\"./index.html\", \"./src/**/*.{js,jsx}\"],
  theme: { extend: {} },
  plugins: [],
}
```

4. Update vite.config.js:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

5. Tambah ke src/index.css:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
body { background-color: #02162b; margin: 0; }
```

6. Jalankan:
```
npm install
npm run dev
```

[Callout: Tip - Pakai API equran.id, no auth diperlukan]

## 📁 Struktur Project
```
c:/Users/WILDAN/quran/
├── public/ (favicon, icons)
├── src/
│   ├── App.jsx (Navbar + Outlet + tab state)
│   ├── main.jsx (RouterProvider)
│   ├── routes/AppRoutes.jsx (routing config)
│   ├── components/
│   │   ├── Navbar.jsx (tabs: surat/juz)
│   │   └── Surat.jsx (list, search, juz mock)
│   └── pages/
│       ├── HomeComp.jsx (fetch surahs)
│       └── DetailSurat.jsx (ayat detail)
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🔧 Breakdown Komponen Utama

### 1. App.jsx - Layout Utama
```jsx
// Navbar + Outlet utama, manage state tabAktif (\"surat\"|\"juz\")
import { useState } from \"react\";
import { Outlet } from \"react-router-dom\";
import Navbar from \"./components/Navbar\";

export default function App() {
  const [tabAktif, setTabAktif] = useState(\"surat\");
  return (
    <div className=\"min-h-screen bg-[#02162b] text-white\">
      <Navbar tabAktif={tabAktif} setTabAktif={setTabAktif} />
      <main className=\"container mx-auto px-6 pt-10 pb-20\">
        <Outlet context={[tabAktif, setTabAktif]} />
      </main>
    </div>
  );
}
```
[Gambar: Diagram layout App]

### 2. Navbar.jsx - Navigasi
```jsx
// Nav sticky atas dengan logo + tab
// Klik tab set state + navigate ke /
```

### 3. Surat.jsx - Komponen List Inti
```jsx
// Fetch/render 114 surat
// Filter pencarian, Juz 1-30 mock
// Klik → /surat/:nomor
// Kartu cantik dengan animasi hover
```

### 4. DetailSurat.jsx - Pembaca Ayat
```jsx
// Fetch https://equran.id/api/v2/surat/${nomor}
// Tampilkan: namaLatin, arti, jumlahAyat
// List ayat: teksArab (RTL font-serif) + teksIndonesia
```

### 5. Routing (AppRoutes.jsx)
```jsx
// Nested routes: / (HomeComp/Surat) + /surat/:nomor (Detail)
```

## 🌐 Integrasi API
| Endpoint | Penggunaan | Response |
|----------|------------|----------|
| `https://equran.id/api/v2/surat` | List surat home | 114 surat (nomor, nama, namaLatin, arti) |
| `https://equran.id/api/v2/surat/${nomor}` | Detail | surat + ayat[] (teksArab, teksIndonesia) |

[Toggle: Contoh Response API]

## 🎨 Styling & Tema
- **Warna**: bg-[#02162b], emerald-400/600 aksen
- **Tipografi**: Arab RTL dengan font-serif, responsive
- **Layout**: Tailwind grid/flex, kartu rounded, backdrop-blur nav
- **Animasi**: hover scale/rotate, fade-in/slide-in
[Gambar: Palet warna + before/after]

## ⚡ Cara Jalankan App
```
npm run dev  # http://localhost:5173
npm run build  # folder dist/
npm run preview
```

**Mobile-first responsive!** Test di HP.

## 📸 Screenshot
1. [Home - Tab Surat dengan pencarian]
2. [Pilih Juz 1-30]
3. [Detail surat - Al-Fatihah ayat RTL + terjemahan]
4. [Tema gelap mobile view]

## 🚀 Deployment (Langkah Selanjutnya)
1. Vercel/Netlify: Hubungkan GitHub → auto-deploy
2. `npm run build` → upload dist/
3. Domain custom, setup PWA

## 🔮 Perbaikan Masa Depan
- [ ] API Juz asli
- [ ] Audio murottal
- [ ] Bookmark/favorit
- [ ] Multiple terjemahan (EN, ID)
- [ ] Pencarian ayat keyword
- [ ] PWA offline caching

---

**Generate sebagai halaman Notion cantik dengan:**
- Header emoji
- Synced block untuk code snippet  
- Callout untuk tips
- Toggle list untuk detail
- Image placeholder (640x360)
- Progress bar untuk fitur
- Link related pages

Buat profesional, lengkap, dan indah!
```

- **Title**: AI.QURAN - Modern Quran Reader Web App
- Beautiful dark-themed React app to browse Quran surahs by name or Juz.
- **Tech Stack**: 
  - React 19.2.4 + React Router 7.13.2
  - Vite 8.0.1 (build tool)
  - Tailwind CSS 3.4.19 (styling)
  - equran.id API (Quran data)
- **Features**:
  - 📱 Responsive design (mobile/desktop)
  - 🔍 Search surahs by Latin name
  - 📂 Browse by 30 Juz (simplified grouping)
  - 📄 Detail page: Arabic text (RTL) + Indonesian translation
  - 🎨 Dark theme with emerald accents
- [Screenshot Placeholder: Home page with surah cards]

## 🚀 Initial Setup
Detailed step-by-step from scratch:

1. Create Vite React project:
```
npm create vite@latest quran -- --template react
cd quran
```

2. Install dependencies:
```
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Configure tailwind.config.js:
```js
export default {
  content: [\"./index.html\", \"./src/**/*.{js,jsx}\"],
  theme: { extend: {} },
  plugins: [],
}
```

4. Update vite.config.js:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

5. Add to src/index.css:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
body { background-color: #02162b; margin: 0; }
```

6. Run:
```
npm install
npm run dev
```

[Callout: Tip - Uses equran.id API, no auth needed]

## 📁 Project Structure
```
c:/Users/WILDAN/quran/
├── public/ (favicon, icons)
├── src/
│   ├── App.jsx (Navbar + Outlet + tab state)
│   ├── main.jsx (RouterProvider)
│   ├── routes/AppRoutes.jsx (routing config)
│   ├── components/
│   │   ├── Navbar.jsx (tabs: surat/juz)
│   │   └── Surat.jsx (list, search, juz mock)
│   └── pages/
│       ├── HomeComp.jsx (fetch surahs)
│       └── DetailSurat.jsx (ayat detail)
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🔧 Key Components Breakdown

### 1. App.jsx - Main Layout
```jsx
// Navbar + main Outlet, manages tabAktif state (\"surat\"|\"juz\")
import { useState } from \"react\";
import { Outlet } from \"react-router-dom\";
import Navbar from \"./components/Navbar\";

export default function App() {
  const [tabAktif, setTabAktif] = useState(\"surat\");
  return (
    <div className=\"min-h-screen bg-[#02162b] text-white\">
      <Navbar tabAktif={tabAktif} setTabAktif={setTabAktif} />
      <main className=\"container mx-auto px-6 pt-10 pb-20\">
        <Outlet context={[tabAktif, setTabAktif]} />
      </main>
    </div>
  );
}
```
[Image: App layout diagram]

### 2. Navbar.jsx - Navigation
```jsx
// Sticky top nav with logo + tabs
// Clicking tab sets state + navigates to /
```

### 3. Surat.jsx - Core List Component
```jsx
// Fetches/renders 114 surahs
// Search filter, Juz 1-30 mock (simplified)
// Click → /surat/:nomor
// Beautiful cards with hover animations
```

### 4. DetailSurat.jsx - Ayat Reader
```jsx
// Fetches https://equran.id/api/v2/surat/${nomor}
// Shows: namaLatin, arti, jumlahAyat
// Lists ayat: teksArab (RTL font-serif) + teksIndonesia
```

### 5. Routing (AppRoutes.jsx)
```jsx
// Nested routes: / (HomeComp/Surat) + /surat/:nomor (Detail)
```

## 🌐 API Integration
| Endpoint | Usage | Response |
|----------|--------|----------|
| `https://equran.id/api/v2/surat` | Home surah list | 114 surahs (nomor, nama, namaLatin, arti) |
| `https://equran.id/api/v2/surat/${nomor}` | Detail | surah + ayat[] (teksArab, teksIndonesia) |

[Toggle: API Response Examples]

## 🎨 Styling & Theme
- **Colors**: bg-[#02162b], emerald-400/600 accents
- **Typography**: Arabic RTL with font-serif, responsive text
- **Layout**: Tailwind grid/flex, rounded cards, backdrop-blur nav
- **Animations**: hover scale/rotate, fade-in/slide-in
[Image: Color palette + before/after]

## ⚡ Running the App
```
npm run dev  # http://localhost:5173
npm run build  # dist/ folder
npm run preview
```

**Mobile-first responsive!** Test on phone.

## 📸 Screenshots
1. [Home - Surat tab with search]
2. [Juz selection 1-30]
3. [Surah detail - Al-Fatihah ayat RTL + translation]
4. [Dark theme mobile view]

## 🚀 Deployment (Next Steps)
1. Vercel/Netlify: Connect GitHub → auto-deploy
2. `npm run build` → upload dist/
3. Custom domain, PWA setup

## 🔮 Future Improvements
- [ ] Real Juz API endpoint
- [ ] Audio recitation
- [ ] Bookmarks/favorites
- [ ] Multiple translations (EN, ID)
- [ ] Search ayat by keyword
- [ ] Offline PWA caching

---

**Generate this as a beautiful Notion page with:**
- Emoji headers
- Synced blocks for code snippets  
- Callout boxes for tips
- Toggle lists for details
- Image placeholders (640x360)
- Progress bars for features
- Related pages links

Make it professional, comprehensive, and beautiful!
```

**Cara Pakai:**
1. Copy prompt di atas (dalam ```)
2. Paste ke halaman Notion baru → Ask AI → "Gunakan prompt ini"  
3. Ganti [Placeholder Screenshot] dengan screenshot dari `npm run dev`
4. Selesai! Dokumen lengkap siap share.
```


