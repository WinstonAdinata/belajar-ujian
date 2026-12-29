/* Ringkasan materi Final Test - E-Business (Materi 8-13, Sesi 15-26). */
(function(){
const C = "E-Business Strategy and Implementation";
const M = (n, sesi, title, md) => ({id:"ebm-"+n, course:C, final:true, order:n, kind:"Ringkasan",
  session:"Materi "+n+" (Sesi "+sesi+")", title:"Ringkasan Materi "+n+" (Sesi "+sesi+") - "+title,
  markdown:"# "+title+"\n\n"+md});

registerMateri([
M(8, "15-16", "Mobile E-Commerce and App Development", `
> [!info] LO2 (SWOT/PESTEL) dan LO3 (strategi berpusat pengguna)

## Tren mobile commerce
Global m-commerce growth, mobile shopping apps, mobile wallets, AR/VR, voice commerce, social commerce, personalisasi dan AI, mobile-optimized websites, contactless shopping, subscription-based models.

**Data Indonesia (YouGov, April 2023):**
| Metode belanja lewat smartphone | % |
|---|---|
| Shop using mobile | 96 |
| Aplikasi platform e-commerce | 67 |
| Toko di media sosial | 50 |
| Web browser | 25 |
| Aplikasi brand retail | 20 |

Produk terbanyak dibeli: fashion 72%, elektronik pribadi 49%, hotel dan tiket 38%, groceries 37%.

![Proporsi belanja via smartphone](bank/img/eb-8/slide05.png)

## Platform pengembangan aplikasi
| Jenis | Teknologi |
|---|---|
| iOS | Swift (Objective-C untuk lama), Xcode |
| Android | Kotlin (Java untuk lama), Android Studio |
| Cross-platform | React Native (JavaScript + React), Flutter (Dart), Xamarin (C#/.NET), Cordova (HTML/CSS/JS) |
| PWA | HTML/CSS/JS, service workers untuk offline |
| Low-code/no-code | OutSystems, Mendix, Power Apps (untuk non-developer) |

- **Backend:** Node.js, Python (Django/Flask), Ruby on Rails, Java Spring, ASP.NET
- **Database:** relasional (MySQL, PostgreSQL) dan NoSQL (MongoDB, Cassandra, Firebase)
- **Serverless:** AWS Lambda, Azure Functions, Google Cloud Functions
- **DevOps:** Git, CI/CD (Jenkins, GitLab CI), Docker, Kubernetes
- **Lainnya:** Figma (UI/UX), REST/GraphQL (API), OAuth dan JWT (autentikasi), ARKit (iOS) dan ARCore (Android)

## 10 tantangan m-commerce dan solusinya
| Tantangan | Solusi |
|---|---|
| UX di layar kecil | Responsive design, percepat loading, UI sederhana |
| Keamanan | Payment gateway aman, patuh standar industri |
| Integrasi pembayaran | Partner gateway andal, banyak opsi bayar |
| Device fragmentation | Tes di banyak device, cross-platform, responsive |
| Koneksi jaringan | Mode offline, caching, status koneksi |
| Performa aplikasi | Update rutin, performance testing |
| Persaingan | Fitur unik, personalisasi, marketing |
| Personalisasi dan engagement | Data pelanggan, push notification strategis |
| Kepatuhan regulasi | Privacy policy; Indonesia: **PP 80/2019 (PMSE)** |
| Cart abandonment | Retargeting, insentif, checkout sederhana |

![Metrik performa aplikasi](bank/img/eb-8/slide17.png)

## PP PMSE (PP 80/2019): 3 prinsip
1. **Persamaan perlakuan** pelaku usaha (dalam dan luar negeri, formal dan informal, daring dan luring)
2. **Persamaan nasional**: penguatan dan pemberdayaan usaha serta produk lokal
3. **Perlindungan konsumen**: wajib ada layanan pengaduan

![Prinsip PP PMSE](bank/img/eb-8/slide20.png)

## Studi kasus
- **Faktor sukses marketplace:** aplikasi user-friendly, produk banyak, pembayaran aman, gratis ongkir.
- **Traveloka:** one-stop shop travel dan lifestyle, promo, loyalty program; strategi mobile-first.
- **Tokopedia:** banyak user pakai HP low-end dengan 3G, jadi investasi besar di performa. Halaman sale (Discovery page) punya sekitar 25 komponen tapi hanya 5 yang dimuat di viewport pertama.
`),
M(9, "17-18", "E-Business Security and Privacy", `
> [!info] LO3 (strategi berpusat pengguna)

## Ancaman siber
| Ancaman | Intinya |
|---|---|
| Phishing | Menipu korban agar menyerahkan data lewat pesan/situs palsu |
| Malware dan ransomware | Program jahat; ransomware mengunci data lalu minta tebusan |
| DDoS | Banjir trafik sampai layanan tumbang |
| SQL injection | Query jahat disisipkan lewat input |
| XSS | Script jahat dijalankan di browser pengguna lain |
| Man in the Middle | Penyadap di tengah komunikasi |
| Insider threats | Ancaman dari orang dalam |
| Credential stuffing | Coba pasangan username/password bocoran |
| Social engineering | Manipulasi psikologis |
| Unpatched software | Celah karena software tidak di-update |

(Kolom "Intinya" penjelasan tambahan; slide hanya menyebut nama ancamannya.)

## Regulasi di Indonesia
- **UU ITE:** UU 11/2008 jo. UU 19/2016; PP 71/2019; Permenkominfo 20/2016
- **UU Telekomunikasi** 36/1999; **Perbankan** 7/1992 jo. UU 4/2023; **Kesehatan** 36/2009; **KUHP** UU 1/2023
- **OJK:** POJK 6/2022 (perlindungan konsumen keuangan), POJK 10/2022 (P2P lending), POJK 13/2018 (inovasi keuangan digital)
- **BI:** PBI 22/20/2020 (sistem pembayaran)

> [!ingat] UU PDP = UU No. 27 Tahun 2022 (17 Oktober 2022)
> Payung hukum perlindungan data pribadi (padanan GDPR). Berlaku untuk orang (termasuk korporasi), badan publik, dan organisasi internasional, di dalam maupun luar Indonesia kalau ada dampak hukum di Indonesia atau subjek datanya WNI. Masa transisi **2 tahun**.

## Best practices keamanan
Enkripsi (SSL/TLS), update rutin, MFA, firewall, audit dan penetration testing, pelatihan user, access control, incident response plan, backup dan recovery, penilaian vendor, kepatuhan privasi, monitoring dan logging, **PCI DSS** untuk pembayaran, mobile security.

## Keamanan aplikasi web
**Penting karena 3 hal:** melindungi informasi sensitif; keamanan bukan cuma testing; menjaga citra perusahaan dan meminimalkan kerugian.

| Kelompok kontrol | Isi |
|---|---|
| Identitas dan akses | Authentication (siapa kamu), authorization (boleh apa), session management, rate limiting, access control |
| Input dan konten | Input validation, pencegahan XSS, CSRF protection, pencegahan SQL injection, secure file upload, error management |
| Data | Enkripsi, secure API |
| Infrastruktur | Security headers, firewall dan IDS, DDoS mitigation, CDN |
| Monitoring | Security testing, patch management, logging, incident response |
| Development | Application security testing, security training |

## Kasus Indonesia
- Peringkat 1 Asia Tenggara dan 60 dunia soal bahaya berinternet; lebih dari 11,8 juta serangan pada Q1 2022; BSSN mencatat 1,65 miliar anomali trafik pada 2021.
- Tokopedia: 15 juta data (Maret 2020); kartu SIM 1,3 miliar; BPJS Kesehatan 279 juta; Cermati 2,9 juta; BRI Life 2 juta.

![Anomali siber nasional 2021](bank/img/eb-9/slide12.png)
`),
M(10, "19-20", "Legal and Ethical Issues in E-Business in Indonesia", `
> [!info] LO1 dan LO3

## Hukum kekayaan intelektual (menurut slide)
Melindungi paten, merek, hak cipta, desain industri.
| Aturan | Isi |
|---|---|
| UU 11/2008 ITE | Transaksi online, kontrak dan tanda tangan elektronik, cybercrime, take down konten melanggar |
| UU Hak Cipta | Karya sastra, seni, musik, film online; fair use |
| UU 20/2016 Merek | Merek termasuk nama domain; cybersquatting |
| PP 80/2019 PMSE | Marketplace wajib terdaftar; perlindungan konsumen dan penyelesaian sengketa |
| Permendag 50/2020 | Izin usaha e-commerce, iklan, perlindungan konsumen, take down |

> [!warning] Ada angka yang keliru di slide
> Slide menulis Hak Cipta sebagai **UU 28/2000** (yang benar **UU 28/2014**) dan di studi kasus menulis perlindungan data sebagai **UU 28/2012** (yang benar **UU PDP 27/2022**). Kalau soal ujian mengutip slide, perhatikan versi dosennya.

## 6 jenis regulasi e-commerce
Data privacy (GDPR, CCPA, UU PDP), consumer protection (PP 80/2019), intellectual property, **competition** (UU 5/1999 anti monopoli), taxation (PPN dan PPh), payment processing (**PCI-DSS**).

**Langkah kepatuhan:** pahami aturan yang berlaku, susun kebijakan internal, lalu jalankan per area (privasi, konsumen, HKI, persaingan, pajak, pembayaran).

## 4 pertimbangan etika (hafalkan)
1. **Transparency and honesty:** deskripsi dan harga akurat, tidak ada bait-and-switch, konten sponsor diungkap, review asli tidak dimanipulasi.
2. **Fairness and competition:** tidak predatory/diskriminatif pricing, tidak price fixing, perlakuan adil ke karyawan, dampak lingkungan.
3. **Social responsibility and community:** sourcing etis, CSR, aksesibilitas dan inklusivitas.
4. **Data security and privacy:** lindungi data, **data minimization** (kumpulkan yang perlu saja), transparansi dan kontrol ke user.

## Tantangan kepatuhan dan solusinya
**Tantangan:** regulasi kompleks dan cepat berubah, ambigu, keterbatasan sumber daya, operasi global, teknologi mendahului hukum.

**Solusi:** pendekatan proaktif (budaya patuh), compliance management system, otomasi, pelatihan, ahli eksternal, risk assessment, komunikasi terbuka, data-driven insights, global compliance framework, selalu update.

## Studi kasus
- **Tokopedia, listing palsu:** isu etika (barang tidak sesuai) dan hukum (PP 80/2019, platform bisa ikut bertanggung jawab). Solusi: algoritma/AI pendeteksi, tim review manusia, edukasi seller, user reporting, kerja sama regulator.
- **Targeted advertising:** manfaat personalisasi vs privasi, manipulasi, diskriminasi, transparansi algoritma.

![Barang palsu di e-commerce](bank/img/eb-10/slide15.png)
`),
M(11, "21-22", "E-Business Strategy Implementation and Change Management", `
> [!info] LO3 dan LO4

## Tantangan implementasi
| Internal | External |
|---|---|
| Lack of alignment and buy-in | Pasar berubah cepat |
| Sumber daya dan skill terbatas | Kondisi ekonomi |
| Organizational inertia (menolak berubah) | Kemajuan teknologi |
| Kualitas dan integrasi data | Persaingan ketat |
| Keterbatasan teknologi | Regulasi dan hukum |

**Cara mengatasi:** komunikasi dan kolaborasi terbuka; alokasi sumber daya dan upskilling; change management (rencana komunikasi, insentif early adopter, dukungan); data governance; technology roadmap.

## Change management
Strategi, proses, dan alat untuk membantu orang pindah dari kondisi sekarang ke kondisi yang diinginkan. **Tujuan:** minimalkan gangguan dan resistensi, naikkan adopsi, capai hasil, bangun resiliensi.

**Kurt Lewin (3 fase):** Unfreezing, Change, Refreezing.

**John Kotter (8 langkah):** 1 sense of urgency, 2 guiding coalition, 3 vision and strategy, 4 communicate the vision, 5 remove barriers, 6 short-term wins, 7 consolidate and launch further changes, 8 integrate into culture.

![Lewin dan Kotter](bank/img/eb-11/slide07.png)

Di era digital, langkah Kotter berjalan **iteratif dan saling tumpang tindih**, bukan berurutan.

![Change management era digital](bank/img/eb-11/slide08.png)

**5 strategi era digital:** embrace agility, leverage technology, focus on people, build adaptability, lead by example.

## Peran budaya organisasi
**4 jenis perubahan organisasi:**
| Jenis | Contoh |
|---|---|
| Technological | Teknologi untuk efisiensi |
| Structural | Ekspansi, konsolidasi, downsizing |
| Philosophical | Misi dan arah berubah total |
| Psychological | Budaya, gaya kepemimpinan, kebijakan HR |

Budaya memengaruhi: persepsi, engagement dan motivasi, komunikasi dan kolaborasi, resiliensi, keselarasan dengan tujuan perubahan.

**Menyelaraskan budaya:** culture assessment; visi dan rencana komunikasi; libatkan leader dan champion; berdayakan karyawan; rayakan milestone.

**Contoh budaya sukses:** Zappos (deliver WOW, diakuisisi Amazon), Netflix (eksperimen dan data, DVD ke streaming), Tokopedia (people-centric), Blibli (aspirasi dan kualitas).

## Faktor sukses eksekusi
Commit ke strategic goal, selaraskan peran, komunikasi efektif, ukur dan evaluasi (pivot kalau metrik turun), seimbangkan inovasi dan kontrol.

![Execution excellence](bank/img/eb-11/slide17.png)

## Studi kasus Tokopedia: "Dekat, Nyaman, Pasti Ada"
- **5 pilar eksekusi:** user-friendly (Bahasa Indonesia, COD), empowering local sellers, trust and community, mobile-first, data-driven.
- **Hasil menurut slide:** pangsa pasar di atas 70%, lebih dari 12 juta seller aktif.
- **Tantangan:** persaingan, menjaga UX dengan seller sangat banyak, menjaga nilai saat tumbuh.
- **Gojek:** contoh strategi super app (ride, food, grocery, payment dalam satu aplikasi).
`),
M(12, "23-24", "E-Business Performance Metrics and Evaluation", `
> [!info] LO4 (KPI, ROI, analitik AI). Materi inti untuk LO4.

## 5 kategori KPI
| Kategori | KPI |
|---|---|
| Acquisition and traffic | Website traffic, bounce rate, session duration, **CAC**, lead generation |
| Conversion and sales | Conversion rate, **AOV**, sales revenue, **CLV** |
| Engagement and retention | Customer satisfaction, repeat purchase rate, churn rate, social engagement |
| Marketing and advertising | CPC, CTR, conversion rate from ads, ROI |
| Operational efficiency | Order processing time, delivery time, cart abandonment rate, website speed |

## Rumus ROI
| Ukuran | Rumus |
|---|---|
| Basic ROI | (Net Profit / Investment) x 100% |
| ROAS | (Revenue from Ads / Cost of Ads) x 100% |
| CLV ROI | CLV / Customer Acquisition Cost |
| Website Redesign ROI | Incremental Revenue / Cost of Redesign |

> [!rumus] Latihan hitung (angka contoh buatan)
> Investasi Rp50 juta, net profit Rp10 juta: ROI = 20%. Biaya iklan Rp5 juta, revenue iklan Rp20 juta: ROAS = 400%. CLV Rp900 ribu, CAC Rp300 ribu: rasio 3.

**Tips:** fokus pada keuntungan inkremental, visualisasi data, otomasi pengumpulan data, terus tes dan iterasi.

![ROI dan biaya tersembunyi](bank/img/eb-12/slide10.png)

## Continuous improvement
Budaya yang mendorong semua karyawan mencari cara memperbaiki operasi. **Metode:** PDCA (Plan-Do-Check-Act), Six Sigma, Kaizen, 5 Whys.

**5 strategi:** data-driven decision making; customer-centric; optimasi dan otomasi proses; inovasi dan eksperimen (A/B testing); learning culture (training, benchmarking).

**Contoh:** Tokopedia (mobile-first dan seller lokal), Amazon (terus tes algoritma), Netflix (rekomendasi berbasis data).

## Tools
| Area | Tools |
|---|---|
| Website dan traffic | Google Analytics, Hotjar (heatmap, rekaman layar), Clicky (real-time) |
| Marketing dan social | Facebook Ads Manager, Google Ads, Sprout Social |
| Sales dan revenue | Shopify Analytics, BigCommerce Analytics, Zoho Analytics |
| Customer feedback | Zendesk, Typeform, Trustpilot |

## Studi kasus Tokopedia
Social selling + marketplace: antarmuka Bahasa Indonesia, partner lokal, dan **cash on delivery** yang membuka akses untuk yang belum punya rekening bank.
`),
M(13, "25-26", "Future Trends in E-Business and Strategic Innovation", `
> [!info] LO1 sampai LO4

## Ciri emerging technology
Novelty and innovation; rapid growth and potential; uncertainty and ambiguity; impact and disruption; continuous evolution.

**Contoh:** AI/ML, blockchain/DLT, bioteknologi, quantum computing dan robotics, VR/AR dan metaverse.

## AI di e-commerce
- Smart search dan rekomendasi
- Chatbot dan virtual assistant (24/7, multibahasa)
- Dynamic pricing dan promo personal
- Fraud detection real-time

![AI for eCommerce](bank/img/eb-13/slide06.png)

## Blockchain
- Transaksi aman dan transparan (ledger terdesentralisasi, tamper-proof)
- Tracking supply chain dan keaslian produk
- **Smart contracts:** jalan otomatis saat syarat terpenuhi
- Marketplace terdesentralisasi dan crypto

## Sustainability
| Area | Praktik |
|---|---|
| Packaging dan shipping | Kurangi kemasan, bahan daur ulang, carbon-neutral shipping, reuse/recycle |
| Sourcing | Supplier berkelanjutan dan lokal, produk ramah lingkungan |
| Energi dan operasi | Hemat energi, optimasi website, paperless |
| Transparansi | Publikasikan target, edukasi pelanggan, libatkan stakeholder |

**4 manfaat:** reputasi brand, hemat biaya, menarik dan mempertahankan talenta, future-proof.
**Contoh:** Tokopedia Hijau (seller ramah lingkungan), H&M Garment Collecting, Nike Move to Zero.

## 5 strategi inovasi
1. Customer-centric innovation
2. Culture of creativity (gagal = belajar)
3. Collaborative innovation (startup, universitas, crowdsourcing)
4. Embrace emerging technologies
5. Think beyond products and services (inovasi model bisnis, proses, struktur)

## Prediksi masa depan
Hyper-personalization berbasis AI, voice commerce dan smart devices, AR/VR, sustainability jadi norma, marketplace terdesentralisasi, belanja di metaverse.

## Studi kasus Gojek super app
Berawal dari ride-hailing, berkembang ke food, payment, logistics; memakai data dan personalisasi. Bahan diskusi: peluang ekspansi, persaingan, regulasi, dan apakah modelnya bisa dibawa ke negara ASEAN lain.
`)
]);
})();
