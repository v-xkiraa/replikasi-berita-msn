# Replikasi Halaman Video Berita MSN Indonesia

Replikasi tampilan halaman detail video berita MSN Indonesia sebagai tugas kuliah Teknik Informatika. Seluruh data berupa *mock data*.

## Teknologi

- React (Create React App), JavaScript
- React Router v6
- Bootstrap 5
- Lucide React

## Progres

- [x] Header responsif dengan pencarian (diteruskan ke Bing)
- [x] Menu samping
- [x] Pemutar video dengan kontrol sendiri
- [x] Info video: ikuti dan lihat lebih banyak
- [x] Aksi video: suka, tidak suka, simpan, bagikan
- [ ] Sidebar: iklan dan Berita Teratas
- [ ] Iklan sponsor di sela video
- [ ] Footer dan umpan balik
- [ ] Tampilan video sesuai parameter `/video/:videoId`

## Cara Menjalankan

```bash
git clone https://github.com/USERNAME/replikasi-berita-msn.git
cd replikasi-berita-msn
npm install
npm start
```

Buka `http://localhost:3000`.

## Struktur Folder

```
src/
├── components/
│   ├── layout/    # Header, LeftRail
│   └── video/     # VideoPlayer, VideoInfo, VideoActions
├── data/          # mock data
└── pages/         # VideoDetailPage
```

## Catatan

Project ini dibuat hanya untuk keperluan belajar dan tidak berafiliasi dengan Microsoft atau MSN. Merek, logo, dan konten asli adalah milik pemiliknya masing-masing.
