# Vigilate: Jalanan Indonesia

Game pertarungan kendaraan 3D, terinspirasi Vigilante 8, dengan pencahayaan modern. Lawan bot atau teman, di HP dan PC, dari satu kode yang sama.

## Main

Klik dua kali **`Main Vigilate.bat`**. Browser terbuka otomatis, dan jendela hitam menampilkan alamat untuk HP.

- **Lawan bot:** duel sampai 10 poin atau 5 menit.
- **Bertahan:** tiga nyawa lawan gelombang musuh. Tiap gelombang kelima ada bos.
- **Garasi dan Tantangan:** pungut gir emas dari mobil hancur, lalu pakai untuk upgrade. Dua kendaraan rahasia dibuka lewat tantangan.
- **Jalanannya hidup:** mobil warga, motor, dan truk beredar di lajur kiri. Mobil box penuh rongsokan, truk tangki meledak besar. Orang di pinggir jalan selalu sempat melompat menghindar.
- **Bareng teman di rumah:** sambungkan HP ke WiFi yang sama, buka *Main online* di PC, pindai kode QR-nya. Satu orang *Bikin room*, yang lain masukkan kode 4 huruf. Kursi kosong diisi bot.
- Kalau Windows Firewall bertanya, izinkan Node.js untuk jaringan pribadi. Tanpa itu HP tidak bisa menyambung.
- HP tetap tidak bisa menyambung? Coba alamat lain yang tertulis di jendela hitam. VPN, Docker, dan WSL sering menambah alamat yang bukan WiFi.

## Main lewat internet

Gamenya dipasang di Cloudflare Workers: gratis, tanpa kartu, dan servernya tidak perlu dibangunkan.

1. Buat akun di [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up), lalu klik link verifikasi di email.
2. Klik dua kali **`Pasang di Internet.bat`**. Pertama kali, browser terbuka: masuk lalu klik *Allow*.
3. Kalau ditanya nama untuk alamat `workers.dev`, isi nama bebas.
4. Alamat yang berakhiran `.workers.dev` adalah link gamenya. Bisa dibuka dari HP mana pun.

Ada versi baru? Jalankan file yang sama lagi. Yang dikirim adalah isi `dist/` dan `server/` di folder ini, jadi setelah mengubah kode jalankan `npm run build` dulu.

- **Ajak teman:** bikin room, tekan jeda, lalu *Ajak teman*. Linknya langsung membuka room itu.
- Room yang dibuat sendiri hanya bisa dimasuki lewat kode atau link. *Main cepat* hanya mempertemukan orang yang sama-sama menekan *Main cepat*.
- Sinyal putus? Game menyambung lagi sendiri. Mobilmu dijalankan bot, dan kursi serta poinmu ditahan 45 detik.
- Jatah gratis cukup untuk sekitar 26 jam main per pemain per hari (berempat: 6 jam lebih). Kalau habis, online berhenti dulu dan kembali besoknya jam 7 pagi WIB.
- Main online memakai kira-kira 70 MB per jam per pemain.
- Cek server yang sudah terpasang: `npx tsx tools/onlinetest.ts https://alamatmu.workers.dev`

**Hosting lain.** Server PC (`node dist-server/server.mjs`) jalan di hosting Node.js mana pun lewat variabel `PORT` dan `MAX_ROOMS`. Ada `Dockerfile`, dan `render.yaml` untuk Render (Render bisa meminta kartu walau paketnya gratis).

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

## Grafis

Buka *Setelan*. HP mulai dari Sedang, PC dari Tinggi. Kalau gambar tersendat, game menurunkan resolusi dulu, baru tingkatnya.

| | Ringan | Sedang | Tinggi |
| --- | --- | --- | --- |
| Albedo, normal, dan roughness map | ya | ya | ya |
| GPU instancing (rumput, padi, pohon) | tipis | sedang | lebat |
| Shadow mapping | ya | halus | paling halus |
| Atmospheric scattering, subsurface scattering | ya | ya | ya |
| Particle spray, filmic tone mapping | ya | ya | ya |
| Ambient occlusion, volumetric fog, god rays | - | ya | lebih detail |

- **F2** di PC menampilkan tiap lapisan gambar satu per satu. Shift+F2 mundur.
- **Gaya > Retro PS1** membuat piksel besar dan warna sedikit.
- `?grafis=0`, `1`, atau `2` di alamat memaksa satu tingkat, berguna untuk mencoba.
- Ketajaman tekstur baru ikut berubah setelah game dimuat ulang.

Semua tekstur dihitung oleh kode saat game dibuka, jadi tidak ada file gambar yang diunduh. Kodenya di `src/gfx/`:

| Teknik | File |
| --- | --- |
| Albedo, normal, roughness | `textures.ts`, `noise.ts` |
| Cahaya, subsurface scattering, tanah, genangan | `lit.ts`, `chunks.ts`, `ground.ts` |
| Bayangan | `shadow.ts` |
| Langit | `sky.ts` |
| Rumput dan padi | `grass.ts` |
| Air kali | `water.ts` |
| Ambient occlusion, kabut, berkas sinar, tone mapping | `post.ts` |
| Cipratan | `spray.ts`, dan api serta asap di `src/view/fx.ts` |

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
| Kekuatan upgrade | `KIT_STEP` di `src/core/defs.ts` |
| Isi gelombang dan bos | `plan()` di `src/core/waves.ts` |
| Harga upgrade, hadiah, tantangan | `src/meta/progress.ts` |
| Lagu: nada, akor, tempo, pola kendang | `src/audio/songs.ts` |
| Bunyi tiap alat musik | `src/audio/band.ts` |
| Cara mobil penyok dan copot | `src/view/damage.ts`, `part()` di `src/view/vehicles.ts` |
| Lalu lintas: jumlah, jenis, laju, isi muatan | `src/core/traffic.ts` |
| Warga: jumlah, tempat, tingkah | `src/view/crowd.ts` |
| Bentuk mobil warga, perabot jalan, orang, potongan yang pecah | `src/view/civil.ts` |
| Tata letak arena | `layout()` di `src/core/arena.ts` |
| Bentuk kendaraan | `src/view/vehicles.ts` |
| Bentuk bangunan dan pohon | `src/view/arenaView.ts` |
| Tulisan papan dan bak truk | `SIGNS` di `src/view/signs.ts` |
| Berat-ringannya grafis | `src/gfx/quality.ts` |
| Arah dan warna matahari | `src/gfx/sky.ts` |
| Kecerdasan bot | `src/core/bot.ts` |
| Tampilan menu dan HUD | `src/ui/` |
| Aturan room online | `server/lobby.ts`, `server/room.ts` |
| Server di PC dan di Cloudflare | `server/app.ts`, `server/cloudflare.ts`, `wrangler.jsonc` |

`src/core` tidak menyentuh browser sama sekali. Kode yang sama dipakai di HP, di PC, dan di server, jadi aturan mainnya selalu sama.

## Progres pemain

Rongsokan, upgrade, dan tantangan tersimpan di browser perangkat itu (`localStorage`, kunci `vigilate-simpan`). Progres di PC, di HP, dan di halaman lain terpisah. Menghapus data situs menghapus progres.

Upgrade hanya berlaku di Lawan bot dan Bertahan. Di online semua kendaraan standar, tapi rongsokan dan tantangan tetap dihitung.

## Tes

```bash
npm run sim                     # 8 pertandingan bot tanpa layar: macet, terbalik, tembus tanah
npx tsx tools/balance.ts 40     # persentase menang tiap kendaraan
npx tsx tools/waves.ts 20       # sampai gelombang berapa bot bertahan
npx tsx tools/street.ts         # lalu lintas: tetap di lajur, tidak macet, kembali ke jalur
npx tsx tools/metatest.ts       # simpanan, tantangan, tim, lagu
npx tsx tools/music.ts folder   # simpan semua lagu sebagai WAV
npm run test:net                # server + 3 pemain dengan lag buatan
npx playwright install chromium && npm test   # main sungguhan di layar PC dan HP
```

## Belum ada

- APK dan EXE. Sekarang dibuka lewat browser; di HP bisa "Tambahkan ke layar utama".
- Arena kedua dan kejadian besar di arena.

## Dibuat dengan

| Bagian | Teknologi |
| --- | --- |
| Bahasa | TypeScript, GLSL (shader), HTML, CSS |
| Gambar 3D | three.js di atas WebGL2, dengan shader buatan sendiri |
| Suara dan musik | Web Audio API, semuanya disintesis oleh kode |
| Online | WebSocket, `ws` di Node.js, Durable Objects di Cloudflare Workers |
| Build | Vite, Node.js |
| Tes | Playwright, tsx |
| Keamanan | GitLeaks |

Kodenya ditulis bersama Claude, dengan skill yang tersimpan di `.claude/skills/`:

| Skill | Untuk apa |
| --- | --- |
| [threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) (10 skill) | Panduan membuat game three.js: gameplay, grafis, efek, tampilan menu, pengujian |
| [secret-scan-gitleaks](https://github.com/vchirrav/product-security-ai-skills) | Memindai kunci dan password sebelum push |
| [find-skills](https://github.com/vercel-labs/skills) | Mencari skill lain |

## Lisensi pihak ketiga

three.js, ws, qrcode-generator (MIT). Font Bungee dan Barlow Condensed (SIL Open Font License). Model, suara, musik, dan tekstur dibuat dari kode di project ini.
