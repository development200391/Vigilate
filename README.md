# Vigilate: Jalanan Indonesia

Game pertarungan kendaraan 3D bergaya PS1. Lawan bot atau teman, di HP dan PC, dari satu kode yang sama.

## Main

Klik dua kali **`Main Vigilate.bat`**. Browser terbuka otomatis, dan jendela hitam menampilkan alamat untuk HP.

- **Sendiri:** pilih kendaraan, lalu *Lawan bot*.
- **Bareng teman:** sambungkan HP ke WiFi yang sama, buka *Main online* di PC, pindai kode QR-nya. Satu orang *Bikin room*, yang lain masukkan kode 4 huruf. Kursi kosong diisi bot.
- Kalau Windows Firewall bertanya, izinkan Node.js untuk jaringan pribadi. Tanpa itu HP tidak bisa menyambung.
- HP tetap tidak bisa menyambung? Coba alamat lain yang tertulis di jendela hitam. VPN, Docker, dan WSL sering menambah alamat yang bukan WiFi.

## Kontrol

| Aksi | PC | HP | Gamepad |
| --- | --- | --- | --- |
| Setir, gas, rem | WASD / panah | Jempol kiri | Stik kiri, RT, LT |
| Senapan | J / klik kiri | Tombol besar | A / RB |
| Senjata | K / klik kanan | Tombol merah | X |
| Jurus | L / E | Bintang | Y |
| Turbo | Shift | Petir | LB |
| Rem tangan | Spasi | Tanda seru | B |
| Ganti senjata | Q / 1 2 3 | Panah ganda | D-pad |

## Mengubah game

Perlu Node.js 22.12 atau lebih baru.

```bash
npm install
npm run dev        # mode pengembangan, http://localhost:5188
npm run build      # perbarui dist/ dan dist-server/ yang dipakai file .bat
```

| Mau ubah | Buka |
| --- | --- |
| Darah, laju, damage, durasi ronde | `src/core/defs.ts`, `SPLASH` di `src/core/world.ts` |
| Tata letak arena | `layout()` di `src/core/arena.ts` |
| Bentuk kendaraan | `src/view/vehicles.ts` |
| Bentuk bangunan, langit | `src/view/arenaView.ts` |
| Tulisan papan dan bak truk | `SIGNS` di `src/view/materials.ts` |
| Kecerdasan bot | `src/core/bot.ts` |
| Tampilan menu dan HUD | `src/ui/` |
| Server online | `server/` |

`src/core` tidak menyentuh browser sama sekali. Kode yang sama dipakai di HP, di PC, dan di server, jadi aturan mainnya selalu sama.

## Tes

```bash
npm run sim                     # 8 pertandingan bot tanpa layar: macet, terbalik, tembus tanah
npx tsx tools/balance.ts 40     # persentase menang tiap kendaraan
npm run test:net                # server + 3 pemain dengan lag buatan
npx playwright install chromium && npm test   # main sungguhan di layar PC dan HP
```

## Belum ada

- Main lewat internet: servernya siap, tapi perlu ditaruh di hosting Node.js. Online di WiFi yang sama sudah jalan.
- APK dan EXE. Sekarang dibuka lewat browser; di HP bisa "Tambahkan ke layar utama".
- Musik latar, arena kedua, upgrade kendaraan.

## Lisensi pihak ketiga

three.js, ws, qrcode-generator (MIT). Font Bungee dan Barlow Condensed (SIL Open Font License). Model, suara, dan tekstur dibuat dari kode di project ini.
