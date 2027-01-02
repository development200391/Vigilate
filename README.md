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

Servernya perlu ditaruh di hosting Node.js. Repo ini sudah siap untuk Render (ada paket gratisnya):

1. Push repo ini ke GitHub, lalu buat akun di [render.com](https://render.com) dan sambungkan GitHub-nya.
2. Pilih **New > Blueprint**, pilih repo ini, lalu setujui. Isinya dibaca dari `render.yaml`.
3. Kalau diminta kartu, pakai **New > Web Service** saja: Runtime *Node*, Region *Singapore*, Build Command `echo ok`, Start Command `node dist-server/server.mjs`, Instance Type *Free*.
4. Buka alamat `https://....onrender.com` yang muncul. Itu sudah gamenya, bisa dibuka dari HP mana pun.

- **Ajak teman:** bikin room, tekan jeda, lalu *Ajak teman*. Linknya langsung membuka room itu.
- Room yang dibuat sendiri hanya bisa dimasuki lewat kode atau link. *Main cepat* hanya mempertemukan orang yang sama-sama menekan *Main cepat*.
- Sinyal putus? Game menyambung lagi sendiri. Mobilmu dijalankan bot, dan kursi serta poinmu ditahan 45 detik.
- Paket gratis tidur setelah 15 menit sepi; pembukaan pertama sesudahnya perlu sekitar satu menit.
- Main online memakai kira-kira 70 MB per jam per pemain.
- Hosting lain: pakai `Dockerfile`, atau jalankan `node dist-server/server.mjs` dengan variabel `PORT`. `MAX_ROOMS` membatasi jumlah room.
- Setelah mengubah kode, jalankan `npm run build` sebelum push, karena yang dijalankan hosting adalah `dist/` dan `dist-server/`.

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
| Server online | `server/` |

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

## Lisensi pihak ketiga

three.js, ws, qrcode-generator (MIT). Font Bungee dan Barlow Condensed (SIL Open Font License). Model, suara, musik, dan tekstur dibuat dari kode di project ini.
