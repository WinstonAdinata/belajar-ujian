/* Ringkasan materi Final Test - Digital Business Transformation (Sesi 15-22). */
(function(){
const C = "Digital Business Transformation";
const M = (n, sesi, title, md) => ({id:"dbtm-s"+sesi.split("-")[0], course:C, final:true, order:n, kind:"Ringkasan",
  session:"Session "+sesi, title:"Ringkasan Session "+sesi+" - "+title, markdown:"# "+title+"\n\n"+md});

registerMateri([
M(9, "15-16", "Digital Business Strategy: Customer Relationship Management", `
> [!info] LO2: explain the digital business strategy

## e-CRM
**Definisi:** menerapkan internet dan teknologi digital (web, email, wireless, iTV, database) untuk **acquire and retain customers** (lewat proses beli multi-channel dan customer lifecycle) dengan meningkatkan pengetahuan pelanggan, targeting, layanan, dan kepuasan.

**Aplikasi marketing CRM:** sales force automation (SFA), customer service management, managing the sales process, campaign management, analysis (data warehouse, data mining).

## 4 aktivitas klasik CRM
| Aktivitas | Pertanyaan / fokus |
|---|---|
| Customer selection | Siapa targetnya, nilainya, lifecycle-nya, di mana dijangkau |
| Customer acquisition | Segmen tepat, tekan biaya akuisisi |
| Customer retention | Pahami kebutuhan individu, penawaran relevan |
| Customer extension | Sense and respond, **cross-selling dan up-selling** |

![4 aktivitas CRM](bank/img/dbt-s15/slide08.png)

## Membangun relasi online
Drive traffic (media online/offline), beri insentif dan profil pelanggan ke database, convert to action, lalu "speak" (email/direct mail) dan ulangi.

![Proses membangun relasi](bank/img/dbt-s15/slide09.png)

## RACE: Reach, Act, Convert, Engage
| Tahap | Tujuan | KPI |
|---|---|---|
| Reach | Bangun awareness, arahkan ke web | Unique visitors, audience share, revenue/goal value per visit |
| Act | Audiens berinteraksi dengan brand | Bounce rate, pages per visit, product page conversion |
| Convert | Jadi fans, leads, atau sales | Conversion rate, leads and sales, revenue and margin |
| Engage | Relasi jangka panjang (retensi) | % active, fan engagement, repeat conversion |

![RACE](bank/img/dbt-s15/slide10.png)

## Buying process pembeli baru (6 tahap)
Unaware, aware of need, supplier search, evaluate and select, purchase, post-purchase.

![Buying process](bank/img/dbt-s15/slide11.png)

## Trust dan respons konsumen
**8 driver of trust:** brand strength, privacy, security, navigation and presentation, advice, community, order fulfilment, absence of errors.
**Respons:** trust, engagement and flow, purchase intent, loyalty, advocacy.

![Model trust](bank/img/dbt-s15/slide12.png)

## Tangga ukuran kampanye
0 volume (unique visitors/reach), 1 quality (conversion dan bounce rate), 2 cost per click, 3 cost per acquisition, 4 campaign ROI, 5 branding metrics, 6 **lifetime value**.

![Tangga metrik](bank/img/dbt-s15/slide13.png)

![Contoh efektivitas iklan online](bank/img/dbt-s15/slide14.png)

## SEO dan paid search
- **On-page:** meta data, konten, halaman baru. Skor faktor: title tag 4,9/5, keyword density 3,7, H1 3,1, meta keywords 1.
- **Off-page:** backlinks, anchor text mengandung keyword (4,4), hub/authority.
- **Behavioral:** popularitas situs; ada juga spam filter Google.
- **Paid search:** budget harian, max CPC bid, CTR, kualitas kreatif, struktur kampanye, match types (negative match), day parting, landing page, **click fraud**, Quality Score.

![Cara mesin pencari bekerja](bank/img/dbt-s15/slide19.png)

## Social CRM dan online PR
Social CRM mencakup marketing, sales, service and support, innovation, collaboration, customer experience.
**4 aktivitas online PR:** SEO-related, engagement and dialogue, buzz-building, defensive/crisis.

![Social CRM](bank/img/dbt-s15/slide20.png)

![Online PR](bank/img/dbt-s15/slide21.png)

![Komponen teknologi CRM](bank/img/dbt-s15/slide22.png)

## AI dalam CRM
Chatbot, customer insights, personalization, predictive analytics, automated segmentation, sentiment analysis, sales automation.
**Contoh tool:** ClickUp, HubSpot CRM, Salesforce Einstein, Pipedrive, Zoho CRM, Freshsales.
`),
M(10, "17-18", "Digital Future: Reach and Engagement", `
> [!info] LO3: explain the digital frontiers for digital future planning

## Reach: cara perusahaan menjangkau konsumen
Iklan masa depan lebih didorong **sains/data** daripada seni. Pengiklan besar kuat di strategi dan kreatif tapi lemah di data science, dan terlalu bergantung ke agensi. Perusahaan bisa insourcing lalu outsourcing lagi ke open marketplace.

### Out-of-home (OOH) media
Smart OOH membawa efisiensi digital ke media tradisional. **5 elemen:** ad assets, supply side network, measurability, demand-side exchanges, single view of consumer (retargeting).

![Digital OOH marketplace](bank/img/dbt-s17/slide07.png)

### TV advertising
Nasibnya terikat konten. Pertukaran nilai "nonton iklan sebagai bayaran konten berkualitas" tetap ada, tapi cara bayarnya harus berevolusi.

### Personal devices
Ponsel, PDA, music player, kamera menyatu jadi smartphone; berikutnya lebih terfragmentasi (watch, glasses, ring, car, implants) dengan **unique digital identity**.

![Cluster personal devices](bank/img/dbt-s17/slide11.png)

### Creative value chain
Dulu: agensi, produksi, konsumen. Nanti: ide dari marketplace + AI, **synthetic production**, plus user generated content.

![Creative value chain](bank/img/dbt-s17/slide13.png)

## Engage: cara perusahaan melibatkan konsumen
Dari **interruption marketing** ke **engagement marketing** (dua arah). Dasarnya selalu **value exchange**, diperluas dari "iklan demi konten" dan "uang demi produk".

- **Harnessing consumer base:** bisnis subscription langsung punya data; bisnis offline lebih sulit membangun mesin akuisisi data.
- **Loyalty:** Starbucks, Amazon Prime, Alibaba 88VIP, maskapai dan kartu kredit.
- **Loyalty consortium:** beberapa brand berbagi satu program; lebih seamless, sticky, ROI lebih tinggi daripada tiap brand keluar CAC sendiri.

![Loyalty consortium](bank/img/dbt-s17/slide19.png)

- **Nilai tambah lewat produk digital:** Red Bull, Under Armour, H&M, Zara, L'Oreal, IKEA.

**Nilai sepanjang consumer journey:** awareness, consideration, purchase, usage, re-purchase (subscribe), advocacy.

![Consumer journey](bank/img/dbt-s17/slide21.png)

## Intangibles (5)
**Education/learning, gamification, content, status, community.** Konsumen memberi loyalitas dan advocacy sebagai balasan.

![Intangibles exchange](bank/img/dbt-s17/slide23.png)
`),
M(11, "19-20", "Digital Future: Transactions and Products & Brands", `
> [!info] LO3. Isi tambahan berbahasa Indonesia berasal dari file "ppt tambahan".

## Cara konsumen bertransaksi
Reach, engagement, dan transaksi sebenarnya siklus yang tidak linear.

| Aspek | E-commerce | Digital transaction |
|---|---|---|
| Peran | Toko/marketplace online | Metode pembayaran saat checkout |
| Aksi | Browse, pesan, kirim barang | Memindahkan uang secara elektronik |
| Contoh | Shopee, Tokopedia, Blibli, TikTok Shop | QRIS, GoPay, OVO, Virtual Account |

- **Jenis pembayaran:** bank transfer/mobile banking, QR dan contactless, e-wallet, kartu, BNPL.
- **Manfaat:** cepat 24/7, pencatatan otomatis, biaya dan gesekan rendah, akses luas.
- **Risiko:** phishing, fraud (bukti transfer editan, QRIS palsu), gangguan sistem, boros dan biaya tersembunyi.
- **Jenis e-commerce:** B2C, B2B, C2C, social commerce.

## 4 jenis belanja masa depan
| Jenis | Intinya |
|---|---|
| At home e-commerce | Sub-channel digabung: satu front-end dan checkout, lalu last mile (3PL, pos, ride mailing) |
| On-the-go | Optimalkan waktu, seamless dan otomatis; contoh neighborhood vending wall |
| Browse purchases | Perlu lihat barang langsung; fokus ke keputusan dan edukasi, bukan checkout |
| Consultation | Skalabilitas manusia terbatas; digital menambah kapasitas, muncul services marketplace |

![Disaggregation of e-commerce](bank/img/dbt-s19/slide11.png)

**Shopping calendar masa depan:** monthly destination shopping, weekly e-commerce order, ad-hoc top up.

![Shopping calendar](bank/img/dbt-s19/slide18.png)

## Membuat produk dan brand
Dengarkan konsumen. **Riset konsumen masa depan (5):** media processing tools, passive metering, dari agregat ke individu, AI dan predictive analytics, konvergensi insight dan performance management.

![From partial to complete insight](bank/img/dbt-s19/slide27.png)

**Cara praktis (tambahan):** wawancara 5-10 pelanggan, observasi (shadowing), analisis ulasan bintang 1-3, audit chat CS, survei mikro, social listening. Lalu **kumpulkan, kelompokkan, perbaiki dan kabari**.

## Personalization
Masalahnya dulu: biaya di skala besar. Digital membuka transparansi opsi, memandu konsumen, dan big data mengelola dampak ke supply chain.

![Full personalization](bank/img/dbt-s19/slide29.png)

## Relevansi brand: 5 alasan
**Trust and quality, status and community, functionality and value, depth and breadth of habit, ethical stance.**

![Changing reasons for brands](bank/img/dbt-s19/slide31.png)

Menurut grafik: ethical stance serta status and community makin relevan; functionality and value serta trust and quality cenderung menurun.

## Localized franchise: global ke glocal
Influencer bikin micro-brand, komunitas retail lokal, produksi di lingkungan bahkan rumah; raksasa global jadi platformnya.

![Localization](bank/img/dbt-s19/slide33.png)
`),
M(12, "21-22", "Digital Future: Supply Chain and Company Functions", `
> [!info] LO3

## Manufaktur dan distribusi: 4 topik
Factory, warehousing and logistics, route to market, reverse logistics.

### Factory of the future (Industry 4.0)
**4 prinsip:** decentralization, interfacing, self-regulation, virtualization. Dari pabrik monolitik terpusat ke pabrik terpisah yang mengatur diri, dengan lebih sedikit orang.

![Industry 4.0](bank/img/dbt-s21/slide06.png)

### Future logistics
Otomasi gudang dan transport (self-regulation), **Uberization of logistics** (decentralization), reverse logistics tumbuh karena retur dan daur ulang, green supply chain, perubahan besar perdagangan global.

![Unmanned supply chain](bank/img/dbt-s21/slide08.png)

### Route to market
Distribusi ke toko lebih efisien dan transparan, pemilik toko dapat layanan tambahan, marketplace B2C dan B2B akan menyatu.

![Modernization of traditional trade](bank/img/dbt-s21/slide10.png)

### Circular economy
Package-less, edukasi konsumen, return logistics dan kapasitas daur ulang, consumer pricing, transparansi.

![Pengurangan sampah plastik](bank/img/dbt-s21/slide12.png)

## Cara perusahaan bekerja sama
Finance, employment, leadership, government.

### Finance
Dari fungsi proses/hygiene ke **strategis**. Tugas repetitif di-hyper-automate; bebannya pindah dari menyediakan data ke memanfaatkan data; muncul cara baru menggalang modal.

![Peran CFO](bank/img/dbt-s21/slide16.png)

### Employment
Pendidikan dan pekerjaan terdisrupsi: pendidikan vokasi, employability, metode **Agile**, cara kompensasi berubah.

### Leadership (5)
Smaller organizations, orchestration over synthesis, celebration of non-leadership, creating difficulties, affective balance.

![Organisasi tipe baru](bank/img/dbt-s21/slide19.png)

### Government
Citizen database, role of big tech, alternative movements, smart cities, **digital have-nots** (yang tertinggal secara digital).
`)
]);
})();
