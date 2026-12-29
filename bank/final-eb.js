/* Bank soal Final Test - E-Business. Di mcq, opsi PERTAMA adalah jawaban benar (urutan diacak saat tampil). */
(function(){
function bank(n, sesi, title, mcq, cards, essay){
  const src = "ringkasan materi "+n;
  registerBank({course:"E-Business Strategy and Implementation", final:true,
    session:"Materi "+n+" (Sesi "+sesi+") - "+title,
    mcq: mcq.map((q,i)=>({id:"eb"+n+"-q"+(i+1), q:q[0], options:q[1], answer:0, explain:q[2], topic:q[3], source:src})),
    flashcards: cards.map((c,i)=>({id:"eb"+n+"-f"+(i+1), front:c[0], back:c[1], topic:c[2]})),
    essay: essay.map((e,i)=>({id:"eb"+n+"-e"+(i+1), q:e[0], keyPoints:e[1], model:e[2], topic:e[3]}))});
}

bank(8,"15-16","Mobile E-Commerce and App Development",[
["Which language and IDE are used for native iOS development?",["Swift with Xcode","Kotlin with Android Studio","Dart with Xcode","C# with Visual Studio"],"iOS: Swift (Objective-C untuk lama) + Xcode.","Platform"],
["Which cross-platform framework uses the Dart language?",["Flutter","React Native","Xamarin","Cordova"],"Flutter pakai Dart; React Native pakai JavaScript.","Platform"],
["Low-code/no-code platforms such as OutSystems or Mendix mainly target:",["Business analysts and non-developers","Kernel engineers","Database administrators only","Network technicians"],"Untuk non-developer.","Platform"],
["What enables offline capability in Progressive Web Apps?",["Service workers","Smart contracts","Push notifications","CDN only"],"PWA memakai service workers.","Platform"],
["The variety of devices, screen sizes and operating systems is called:",["Device fragmentation","Cart abandonment","Network latency","Churn"],"Solusi: tes di banyak device, responsive design.","Tantangan m-commerce"],
["Which is the best response to inconsistent network connectivity?",["Offline functionality and caching","Add more images per page","Require a desktop login","Remove feedback messages"],"Caching, offline, dan status koneksi yang jelas.","Tantangan m-commerce"],
["Which strategy reduces cart abandonment?",["Retargeting, incentives and a simpler checkout","Longer checkout forms","Hiding shipping costs","Removing payment options"],"Tiga strategi dari slide.","Tantangan m-commerce"],
["Which regulation governs trade through electronic systems in Indonesia?",["Government Regulation No. 80 of 2019","Law No. 5 of 1999","Law No. 36 of 1999","Law No. 20 of 2016"],"PP 80/2019 (PMSE).","Regulasi"],
["In the YouGov 2023 data, what share of Indonesian consumers shop using mobile?",["96%","67%","50%","25%"],"96% shop using mobile; 67% lewat aplikasi e-commerce.","Tren"],
["To serve users on low-end phones and 3G networks, Tokopedia invested heavily in:",["App performance","Voice commerce","Blockchain payments","Desktop layout"],"Contoh: hanya 5 dari ~25 komponen dimuat di viewport pertama.","Studi kasus"],
["Which pairing of AR toolkits is correct?",["ARKit for iOS, ARCore for Android","ARCore for iOS, ARKit for Android","Unity for iOS only, ARKit for web","Figma for iOS, Sketch for Android"],"ARKit = iOS, ARCore = Android.","Platform"]
],[
["Sebutkan 4 pendekatan cross-platform","React Native, Flutter, Xamarin, PhoneGap/Cordova (plus PWA dan low-code).","Platform"],
["10 tantangan m-commerce","UX, keamanan, pembayaran, device fragmentation, jaringan, performa, persaingan, personalisasi/engagement, regulasi, cart abandonment.","Tantangan m-commerce"],
["3 prinsip PP PMSE","Persamaan perlakuan pelaku usaha; persamaan nasional (penguatan usaha dan produk lokal); perlindungan konsumen.","Regulasi"],
["Metode autentikasi/otorisasi di slide","OAuth dan JWT.","Platform"],
["Faktor sukses aplikasi e-commerce","User-friendly, produk banyak, pembayaran aman, gratis ongkir.","Studi kasus"]
],[
["Sebuah toko online punya cart abandonment tinggi di aplikasinya. Analisis penyebab yang mungkin dan rancang solusinya.",["Checkout rumit, opsi bayar terbatas, performa lambat, kepercayaan","Simplifikasi checkout, banyak metode bayar, payment gateway aman","Retargeting dan insentif","Ukur: cart abandonment rate dan conversion rate, uji A/B"],"Petakan titik drop-off di funnel checkout, sederhanakan langkah, tambah opsi bayar, percepat loading, lalu retargeting dengan insentif dan ukur lewat A/B testing.","Tantangan m-commerce"],
["Kapan kamu memilih cross-platform dibanding native? Beri alasan untuk startup Indonesia.",["Native: performa dan akses fitur perangkat","Cross-platform: satu codebase, lebih cepat dan murah","Fragmentasi device di Indonesia","Kesimpulan sesuai anggaran dan kebutuhan"],"Untuk anggaran terbatas, cross-platform (Flutter/React Native) masuk akal; native dipilih kalau performa dan fitur perangkat kritis.","Platform"]
]);

bank(9,"17-18","E-Business Security and Privacy",[
["Which law is Indonesia's Personal Data Protection (PDP) Law?",["Law No. 27 of 2022","Law No. 11 of 2008","Law No. 19 of 2016","Law No. 1 of 2023"],"UU PDP = UU 27/2022, 17 Oktober 2022.","Regulasi data"],
["How long was the PDP Law transition period?",["Two years","Six months","One year","Five years"],"Masa transisi 2 tahun untuk controller dan processor.","Regulasi data"],
["The PDP Law can apply to a foreign party when:",["There is legal impact in Indonesia or the data subject is an Indonesian citizen","It has an Indonesian domain name only","It earns above a revenue threshold","Never, it is domestic only"],"Berlaku ekstrateritorial.","Regulasi data"],
["Flooding a server with traffic so it becomes unavailable is:",["A DDoS attack","SQL injection","Phishing","Cross-site scripting"],"DDoS = banjir trafik.","Ancaman"],
["Using leaked username and password pairs to break into accounts is:",["Credential stuffing","Man in the middle","Ransomware","Social engineering"],"Credential stuffing (di slide tertulis 'credential staffing').","Ancaman"],
["Which control confirms a user's identity?",["Authentication","Authorization","Rate limiting","Input validation"],"Authentication = siapa kamu; authorization = boleh apa.","Keamanan web"],
["CSRF protection works by:",["Validating the authenticity of requests","Scanning uploaded files","Compressing content","Encrypting backups"],"CSRF: validasi keaslian request.","Keamanan web"],
["Which standard is named for secure payment processing?",["PCI DSS","ISO 9001","GDPR","CCPA"],"PCI DSS untuk data kartu.","Best practices"],
["Which OJK regulation covers P2P lending (IT-based collective financing)?",["POJK No. 10/POJK.05/2022","POJK No. 6/POJK.07/2022","POJK No. 13/POJK.02/2018","PBI No. 22/20/PBI/2020"],"10/2022 = P2P; 6/2022 = perlindungan konsumen.","Regulasi data"],
["Which 2020 incident involved about 15 million user records?",["Tokopedia","Cermati","BRI Life","PLN"],"Tokopedia, Maret 2020.","Kasus"],
["Which is NOT one of the three reasons web application security is essential?",["It increases advertising reach","It safeguards sensitive information","Security is more than just testing","It upholds company image and minimizes losses"],"Tiga alasan ada di slide.","Keamanan web"]
],[
["Sebutkan minimal 8 ancaman siber e-business","Phishing, malware/ransomware, DDoS, SQL injection, unpatched software, XSS, MitM, insider threats, credential stuffing, social engineering.","Ancaman"],
["UU PDP: nomor, tanggal, cakupan","UU 27/2022, 17 Okt 2022; orang/korporasi, badan publik, organisasi internasional; termasuk luar negeri bila berdampak di Indonesia atau subjeknya WNI.","Regulasi data"],
["Beda authentication dan authorization","Authentication memastikan identitas; authorization menentukan apa yang boleh dilakukan.","Keamanan web"],
["7 best practices utama","Enkripsi SSL/TLS, update rutin, MFA, firewall, audit/pentest, pelatihan, backup dan incident response.","Best practices"],
["5 lapis kontrol keamanan web","Identitas-akses, input-konten, data, infrastruktur, monitoring/development.","Keamanan web"]
],[
["Marketplace kamu mengalami kebocoran data pelanggan. Susun langkah penanganan dan pencegahannya.",["Incident response plan: isolasi, investigasi, pulihkan","Kewajiban di bawah UU PDP dan komunikasi ke pengguna","Enkripsi, MFA, access control, patching","Audit, pentest, pelatihan, monitoring"],"Jalankan incident response, beri tahu pihak terkait sesuai UU PDP, tutup celah, lalu perkuat kontrol dan audit berkala.","Best practices"],
["Jelaskan mengapa Indonesia rentan serangan siber dan apa dampaknya bagi e-business.",["Data: anomali BSSN, jutaan serangan","Regulasi PDP baru, sebelumnya tidak ada definisi data pribadi","Contoh kebocoran","Dampak: kepercayaan, reputasi, kerugian"],"Volume serangan tinggi dan perlindungan hukum yang baru matang; dampaknya hilang kepercayaan dan reputasi.","Kasus"]
]);

bank(10,"19-20","Legal and Ethical Issues",[
["Which law covers trademarks, including domain names used in e-commerce?",["Law No. 20 of 2016","Law No. 5 of 1999","Law No. 27 of 2022","Law No. 36 of 2009"],"UU 20/2016 Merek.","Regulasi"],
["Which law addresses anti-monopoly and unfair business competition?",["Law No. 5 of 1999","Law No. 11 of 2008","Law No. 20 of 2016","Law No. 27 of 2022"],"UU 5/1999.","Regulasi"],
["Under GR 80/2019, online marketplaces are required to:",["Register with the Ministry of Trade","Publish source code","Only accept cash on delivery","Stop all third-party selling"],"Wajib registrasi.","Regulasi"],
["Collecting only the data essential for business operations is:",["Data minimization","Data mining","Data fragmentation","Profiling"],"Bagian dari etika data security and privacy.","Etika"],
["Hiding sponsored content from consumers violates which ethical consideration?",["Transparency and honesty","Social responsibility","Data minimization","Competition law only"],"Sponsored content wajib diungkap.","Etika"],
["Price fixing with other sellers is mainly a problem of:",["Fairness and competition","Transparency of reviews","Accessibility","Data privacy"],"Fairness and competition / antitrust.","Etika"],
["Making a website accessible to people with disabilities belongs to:",["Social responsibility and community","Fairness and competition","Payment compliance","Taxation"],"Accessibility and inclusivity.","Etika"],
["Which is a listed challenge of legal compliance?",["Technology and business models outpacing regulation","Too few consumers","Excessive simplicity of laws","No cross-border trade"],"Teknologi mendahului hukum.","Kepatuhan"],
["Which solution integrates processes to identify, assess and manage compliance risk?",["Compliance management system (CMS)","Customer relationship management","Content delivery network","Cost per click"],"CMS di sini = compliance management system.","Kepatuhan"],
["Fake product listings on Tokopedia raise a legal issue mainly of:",["Consumer protection and product liability","Corporate income tax","Quantum computing","Industrial design registration"],"PP 80/2019: platform bisa ikut liable.","Studi kasus"]
],[
["4 pertimbangan etika bisnis online","Transparency and honesty; fairness and competition; social responsibility and community; data security and privacy.","Etika"],
["6 jenis regulasi e-commerce","Data privacy, consumer protection, IP, competition, taxation, payment processing.","Regulasi"],
["Tantangan kepatuhan hukum","Regulasi kompleks/berubah, ambigu, sumber daya terbatas, operasi global, teknologi mendahului hukum.","Kepatuhan"],
["Solusi Tokopedia untuk listing palsu","Algoritma AI, tim review, edukasi seller, user reporting, kerja sama regulator.","Studi kasus"],
["Koreksi: Hak Cipta dan PDP yang benar","Hak Cipta UU 28/2014 (slide: 2000); PDP UU 27/2022 (slide studi kasus: 28/2012).","Regulasi"]
],[
["Bagaimana platform e-commerce menyeimbangkan iklan personal dengan privasi pengguna?",["Consent dan transparansi","Data minimization dan kontrol user","Risiko manipulasi/diskriminasi algoritma","Patuh UU PDP"],"Minta persetujuan jelas, kumpulkan seperlunya, beri opsi opt-out, audit algoritma, patuhi UU PDP.","Etika"],
["Analisis isu etika dan hukum dari barang palsu di marketplace serta solusinya.",["Etika: menyesatkan konsumen, merusak trust","Hukum: PP 80/2019, merek, product liability","Solusi teknologi + manusia","Edukasi seller dan pelaporan"],"Gabungkan deteksi AI, review manual, sanksi dan edukasi seller, serta kanal laporan.","Studi kasus"]
]);

bank(11,"21-22","Strategy Implementation and Change Management",[
["Which is an internal implementation challenge?",["Organizational inertia","Economic recession","New competitor","New privacy regulation"],"Internal: alignment, resources, inertia, data, technology.","Tantangan"],
["Scattered and inconsistent customer data across systems is best addressed by:",["Data governance and integration","More paid advertising","A new logo","Reducing training"],"Data cleaning, integration tools, data ownership.","Tantangan"],
["Kurt Lewin's three phases are:",["Unfreezing, Change, Refreezing","Plan, Do, Check","Reach, Act, Convert","Forming, Storming, Norming"],"Model pionir Lewin.","Change management"],
["What is the FIRST step in Kotter's 8-step process?",["Create a sense of urgency","Form a vision and strategy","Generate short-term wins","Build a guiding coalition"],"Urgency dulu, lalu koalisi.","Change management"],
["In the digital era, the change process is best described as:",["Iterative and overlapping","Strictly one after another","A single one-off event","Unnecessary"],"Proses berulang dan tumpang tindih.","Change management"],
["Reorganization such as downsizing or consolidation is which type of change?",["Structural","Technological","Philosophical","Psychological"],"Structural.","Budaya organisasi"],
["Changing the entire mission and direction of an organization is:",["Philosophical change","Structural change","Technological change","Operational change"],"Philosophical.","Budaya organisasi"],
["Which culture best supports successful change?",["Open, trusting and transparent","Fearful and secretive","Siloed and individualistic","Rigid and conformist"],"Budaya terbuka membuat persepsi positif.","Budaya organisasi"],
["Which company moved from DVDs to streaming thanks to an experimental, data-driven culture?",["Netflix","Zappos","Blibli","Gojek"],"Netflix.","Studi kasus"],
["Tokopedia's motto in the case study is:",["Dekat, Nyaman, Pasti Ada","Temukan Impianmu","Pasti Ada Jalan","Deliver WOW"],"Blibli = Temukan Impianmu; Zappos = WOW.","Studi kasus"],
["Which is part of execution excellence?",["Measure performance and pivot when metrics drop","Avoid defining goals","Keep roles unclear","Stop communicating after launch"],"Ukur dan evaluasi.","Eksekusi"]
],[
["5 tantangan internal","Alignment/buy-in, sumber daya/skill, inertia, data quality/integration, keterbatasan teknologi.","Tantangan"],
["8 langkah Kotter","Urgency, coalition, vision, communicate, remove barriers, short-term wins, consolidate, integrate into culture.","Change management"],
["4 jenis perubahan organisasi","Technological, structural, philosophical, psychological.","Budaya organisasi"],
["5 strategi change management era digital","Agility, technology, people, adaptability, lead by example.","Change management"],
["5 faktor sukses eksekusi","Commit to goal, align roles, communication, measure and evaluate, balance innovation and control.","Eksekusi"],
["5 pilar eksekusi Tokopedia","User-friendly, seller lokal, trust and community, mobile-first, data-driven.","Studi kasus"]
],[
["Tim sales menolak beralih ke influencer marketing. Gunakan model Lewin atau Kotter untuk mengelola perubahan ini.",["Urgency dengan data","Koalisi dan visi","Komunikasi, pelatihan, insentif","Quick wins lalu institusionalisasi"],"Unfreeze dengan data dan urgency, change lewat pilot dan pelatihan, refreeze lewat KPI dan insentif.","Change management"],
["Mengapa budaya organisasi menentukan keberhasilan strategi e-business? Beri contoh.",["Persepsi dan engagement","Komunikasi dan kolaborasi","Adaptability","Contoh Zappos/Netflix/Tokopedia"],"Budaya membentuk cara karyawan menerima perubahan; contoh Netflix dengan eksperimen berbasis data.","Budaya organisasi"]
]);

bank(12,"23-24","Performance Metrics and Evaluation",[
["Which KPI is the average amount spent per order?",["Average Order Value (AOV)","Customer Lifetime Value","Customer Acquisition Cost","Click-Through Rate"],"AOV.","KPI"],
["Customer churn rate measures:",["The percentage of customers who stop doing business with you","The percentage who abandon carts","The share of ad viewers who click","Time to deliver an order"],"Churn = pelanggan berhenti.","KPI"],
["Cart abandonment rate is grouped under which category?",["Operational efficiency","Acquisition and traffic","Marketing and advertising","Conversion and sales"],"Di slide: operational efficiency.","KPI"],
["CPC and CTR belong to:",["Marketing and advertising","Operational efficiency","Engagement and retention","Acquisition and traffic"],"Marketing and advertising.","KPI"],
["The basic ROI formula is:",["(Net Profit / Investment) x 100%","(Revenue / Cost of Ads) x 100%","CLV / CAC","Investment / Net Profit x 100%"],"Basic ROI.","ROI"],
["Ad cost is Rp5 million and ad revenue is Rp20 million. What is ROAS?",["400%","300%","25%","40%"],"20/5 x 100% = 400%. (25% kebalik.)","ROI"],
["CLV is Rp900,000 and CAC is Rp300,000. The CLV-to-CAC ratio is:",["3","0.33","600,000","2"],"900/300 = 3.","ROI"],
["Which method is a cycle of Plan, Do, Check, Act?",["PDCA","Kaizen","5 Whys","Six Sigma"],"PDCA.","Continuous improvement"],
["Which tool provides heatmaps and screen recordings?",["Hotjar","Zendesk","Sprout Social","Zoho Analytics"],"Hotjar.","Tools"],
["Which tool is mainly for customer support ticketing and live chat?",["Zendesk","Clicky","Typeform","BigCommerce Analytics"],"Zendesk.","Tools"],
["Which payment option helped Tokopedia reach people without bank accounts?",["Cash on delivery","Credit cards","Cryptocurrency","Bank transfer"],"COD.","Studi kasus"]
],[
["5 kategori KPI","Acquisition and traffic; conversion and sales; engagement and retention; marketing and advertising; operational efficiency.","KPI"],
["4 rumus ROI","Basic = net profit/investment; ROAS = revenue iklan/biaya iklan; CLV ROI = CLV/CAC; redesign = incremental revenue/biaya redesign.","ROI"],
["4 metode continuous improvement","PDCA, Six Sigma, Kaizen, 5 Whys.","Continuous improvement"],
["5 strategi continuous improvement","Data-driven, customer-centric, optimasi/otomasi proses, inovasi/eksperimen, learning culture.","Continuous improvement"],
["Tools untuk feedback pelanggan","Zendesk, Typeform, Trustpilot.","Tools"]
],[
["Pilih 5 KPI untuk e-commerce fashion baru dan jelaskan alasannya serta cara mengukurnya.",["Mencakup beberapa kategori KPI","Definisi tiap KPI benar","Tool pengukuran","Tindakan bila KPI buruk"],"Misal conversion rate, CAC, AOV, repeat purchase rate, cart abandonment; ukur dengan GA dan analytics toko; tindak lanjuti dengan A/B testing.","KPI"],
["Sebuah redesign website menelan Rp100 juta. Bagaimana mengevaluasi keberhasilannya?",["Incremental revenue / cost","Baseline sebelum redesign","KPI pendukung","PDCA / iterasi"],"Bandingkan revenue tambahan terhadap baseline, hitung rasio terhadap biaya, pantau conversion dan speed, lalu iterasi.","ROI"]
]);

bank(13,"25-26","Future Trends and Strategic Innovation",[
["Which is NOT listed as a characteristic of emerging technologies?",["Fully proven long-term effects","Novelty and innovation","Uncertainty and ambiguity","Continuous evolution"],"Justru dampak jangka panjangnya belum pasti.","Teknologi"],
["Agreements that execute automatically when conditions are met are:",["Smart contracts","Dynamic prices","Service workers","Privacy notices"],"Smart contracts di blockchain.","Blockchain"],
["What property of blockchain enhances transaction security?",["A tamper-proof decentralized ledger","A single central database","Unlimited editing by admins","Faster image loading"],"Ledger terdesentralisasi, sulit diubah.","Blockchain"],
["Which is an AI application in e-commerce?",["Dynamic pricing and fraud detection","Physical packaging recycling","Trademark registration","LED lighting"],"AI: rekomendasi, chatbot, dynamic pricing, fraud detection.","AI"],
["Tokopedia Hijau encourages sellers to:",["Apply environmentally friendly business practices","Use only crypto payments","Open metaverse stores","Sell imported goods"],"Program ramah lingkungan.","Sustainability"],
["Which is a benefit of sustainable practices?",["Cost savings and better brand reputation","Higher packaging waste","Less employee interest","Fewer regulations to follow forever"],"4 manfaat: reputasi, hemat, talenta, future-proof.","Sustainability"],
["Innovating business models, processes and organizational structure is part of:",["Think beyond products and services","Customer-centric innovation","Embrace emerging technologies","Culture of creativity"],"Think beyond products and services.","Inovasi"],
["Partnering with startups and universities and using crowdsourcing is:",["Collaborative innovation","Hyper-personalization","Voice commerce","Data minimization"],"Collaborative innovation.","Inovasi"],
["Ordering coffee by saying a command to a smart speaker is an example of:",["Voice commerce","Social commerce","Browse commerce","Subscription commerce"],"Voice commerce.","Prediksi"],
["Gojek's strategy of combining many services in one app is called:",["Super app","Vertical niche","Pure play","Dropshipping"],"Super app.","Studi kasus"]
],[
["5 ciri emerging technology","Novelty, rapid growth, uncertainty, disruption, continuous evolution.","Teknologi"],
["4 peran AI di e-commerce","Rekomendasi/smart search, chatbot, dynamic pricing/promo, fraud detection.","AI"],
["4 manfaat blockchain di slide","Transaksi aman, tracking supply chain, smart contracts, marketplace terdesentralisasi/pembayaran alternatif.","Blockchain"],
["5 strategi inovasi","Customer-centric, budaya kreatif, kolaboratif, teknologi baru, melampaui produk/jasa.","Inovasi"],
["Area praktik sustainability","Packaging/shipping, sourcing, energi/operasi, transparansi/komunikasi.","Sustainability"]
],[
["Lakukan SWOT singkat atas strategi super app Gojek dan sarankan arah ekspansinya.",["Strengths: ekosistem, data","Weaknesses: kompleksitas, biaya","Opportunities: ASEAN, AI, fintech","Threats: pesaing, regulasi"],"Manfaatkan data dan ekosistem, ekspansi selektif, antisipasi regulasi dan persaingan.","Studi kasus"],
["Pilih satu teknologi (AI atau blockchain) dan rancang penerapannya untuk UMKM e-commerce Indonesia, termasuk risikonya.",["Masalah yang dipecahkan","Cara penerapan","KPI keberhasilan","Risiko dan etika"],"Contoh AI: chatbot CS dan rekomendasi; ukur conversion dan waktu respons; jaga privasi.","AI"]
]);
})();
