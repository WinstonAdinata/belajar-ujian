/* Bank soal Final Test - DBT. Di mcq, opsi PERTAMA adalah jawaban benar (urutan diacak saat tampil). */
(function(){
function bank(s, sesi, title, mcq, cards, essay){
  const src = "ringkasan session "+sesi;
  registerBank({course:"Digital Business Transformation", final:true,
    session:"Session "+sesi+" - "+title,
    mcq: mcq.map((q,i)=>({id:"dbt"+s+"-q"+(i+1), q:q[0], options:q[1], answer:0, explain:q[2], topic:q[3], source:src})),
    flashcards: cards.map((c,i)=>({id:"dbt"+s+"-f"+(i+1), front:c[0], back:c[1], topic:c[2]})),
    essay: essay.map((e,i)=>({id:"dbt"+s+"-e"+(i+1), q:e[0], keyPoints:e[1], model:e[2], topic:e[3]}))});
}

bank(15,"15-16","Customer Relationship Management",[
["e-CRM applies digital technology mainly to:",["Acquire and retain customers","Manufacture products faster","Replace all employees","File taxes"],"Definisi e-CRM.","e-CRM"],
["Sales representatives using tools to arrange and record customer visits is:",["Sales force automation","Campaign management","Data mining","Online PR"],"SFA.","e-CRM"],
["Cross-selling and up-selling belong to which CRM activity?",["Customer extension","Customer selection","Customer acquisition","Reach"],"Extension.","Aktivitas CRM"],
["Deciding who to target and what their value is belongs to:",["Customer selection","Customer retention","Customer extension","Convert"],"Selection.","Aktivitas CRM"],
["The correct order of the RACE model is:",["Reach, Act, Convert, Engage","Retain, Acquire, Convert, Extend","Reach, Attract, Close, Engage","Act, Reach, Engage, Convert"],"RACE.","RACE"],
["Bounce rate and pages per visit are KPIs of which RACE stage?",["Act","Reach","Convert","Engage"],"Act.","RACE"],
["Repeat conversion and fan engagement are KPIs of:",["Engage","Reach","Act","Convert"],"Engage = retensi.","RACE"],
["At the top (Step 6) of the campaign measurement ladder is:",["Lifetime value","Cost per click","Unique visitors","Bounce rate"],"0 volume sampai 6 lifetime value.","Metrik"],
["Which SEO factor scored highest (4.9/5) in the slide?",["Title tag","Meta keywords","Meta description","Keyword in document name"],"Title tag.","SEO dan SEM"],
["Fraudulent clicks that drain a paid search budget are called:",["Click fraud","Link velocity","Day parting","Negative match"],"Click fraud.","SEO dan SEM"],
["Social media monitoring and response is an online PR activity for:",["Brand protection","Buzz building","SEO","Sales force automation"],"Defensive/crisis.","Social CRM dan PR"],
["Which tool is described as AI CRM from Salesforce?",["Einstein","Pipedrive","Freshsales","ClickUp"],"Salesforce Einstein.","AI dalam CRM"]
],[
["Definisi e-CRM","Menerapkan teknologi digital untuk acquire dan retain customers dengan meningkatkan pengetahuan pelanggan, targeting, layanan, kepuasan.","e-CRM"],
["4 aktivitas klasik CRM","Selection, acquisition, retention, extension.","Aktivitas CRM"],
["RACE dan contoh KPI","Reach (unique visitors), Act (bounce rate), Convert (conversion rate), Engage (repeat conversion).","RACE"],
["8 driver of trust","Brand strength, privacy, security, navigation, advice, community, order fulfilment, absence of errors.","Trust"],
["6 tahap buying process","Unaware, aware of need, supplier search, evaluate and select, purchase, post-purchase.","Buying process"],
["AI dalam CRM","Chatbot, customer insights, personalization, predictive analytics, segmentation, sentiment analysis, sales automation.","AI dalam CRM"]
],[
["Susun rencana digital untuk mengakuisisi dan mempertahankan pelanggan sebuah UMKM memakai model RACE.",["Reach: kanal digital","Act: interaksi di web/sosmed","Convert: penawaran dan checkout","Engage: retensi, cross/up-sell","KPI tiap tahap"],"Jabarkan kanal, aksi, dan KPI tiap tahap, tutup dengan program retensi.","RACE"],
["Bagaimana AI memperkuat CRM? Beri contoh dan risikonya.",["Chatbot","Predictive analytics dan segmentasi","Personalisasi","Privasi dan trust"],"AI mempercepat layanan dan menajamkan penargetan, tetapi harus menjaga privasi agar trust tidak turun.","AI dalam CRM"]
]);

bank(17,"17-18","Reach and Engagement",[
["According to the slides, the future of advertising will be driven more by:",["Science than art","Art than science","Print than digital","Intuition than data"],"Data science.","Reach"],
["Which is one of the five elements of smart out-of-home media?",["Demand-side exchanges","Reverse logistics","Smart contracts","Citizen database"],"Ad assets, supply side network, measurability, demand-side exchanges, single view of consumer.","Reach"],
["In the digital OOH marketplace, brands:",["Buy ad inventory through exchanges","Own every billboard","Stop tracking consumers","Sell devices"],"Exchanges mempertemukan inventory dan brand.","Reach"],
["The move described for marketers is from:",["Interruption marketing to engagement marketing","Engagement to interruption","Online to print","B2C to C2C"],"Dua arah.","Engage"],
["Underlying all interaction between brands and consumers there must be:",["A value exchange","A discount","A contract","An agency"],"Value exchange.","Engage"],
["Which is given as a loyalty program example?",["Alibaba 88VIP","Xcode","Hotjar","QRIS"],"Starbucks, Amazon Prime, 88VIP, airline, kartu kredit.","Loyalty"],
["A loyalty consortium's main benefit is:",["Seamless, sticky and higher ROI than each brand alone","Higher CAC for each brand","Removing all partners","No data sharing needed"],"Figure 3.2.","Loyalty"],
["Which is NOT one of the intangibles in the intangibles exchange?",["Cash rebate","Gamification","Status","Community"],"Uang itu tangible.","Intangibles"],
["In the new creative value chain, production becomes:",["Synthetic production supported by AI","Only TV studios","Handmade only","Unnecessary"],"Figure 2.4.","Reach"],
["The stage 'share their experience while using your products' is:",["Advocacy","Awareness","Consideration","Purchase"],"Advocacy.","Consumer journey"]
],[
["5 elemen smart OOH","Ad assets, supply side networks, measurability, demand-side exchanges, single view of consumer (retargeting).","Reach"],
["Interruption vs engagement marketing","Satu arah mengganggu vs dialog dua arah dengan value exchange.","Engage"],
["5 intangibles","Education, gamification, content, status, community.","Intangibles"],
["6 tahap consumer journey","Awareness, consideration, purchase, usage, re-purchase, advocacy.","Consumer journey"],
["Contoh brand penyedia nilai lewat produk digital","Red Bull, Under Armour, H&M, Zara, L'Oreal, IKEA.","Engage"]
],[
["Rancang cara sebuah brand F&B menjangkau dan melibatkan konsumen di masa depan.",["Reach berbasis data","Value exchange","Loyalty","Intangibles","Ukuran keberhasilan"],"Gunakan data untuk targeting, bangun program loyalty, tambah konten/komunitas/gamifikasi, ukur retensi.","Engage"],
["Mengapa loyalty consortium bisa lebih menguntungkan? Apa risikonya?",["Berbagi biaya akuisisi dan data","Lebih sticky bagi konsumen","Risiko: kontrol brand, berbagi data/privasi"],"Biaya dan manfaat dibagi sehingga ROI naik; risikonya identitas brand dan tata kelola data.","Loyalty"]
]);

bank(19,"19-20","Transactions and Products & Brands",[
["In the e-commerce vs digital transaction comparison, a digital transaction is:",["The payment method used at checkout","The online store itself","The delivery truck","The product catalogue"],"E-commerce = toko; digital transaction = pembayaran.","Transaksi"],
["Which is a key risk of digital payments?",["Fake QRIS stickers and phishing","24/7 availability","Automatic record keeping","Broader access"],"Phishing dan spoofing.","Transaksi"],
["A purchase where the consumer wants to interact with the product before buying is:",["Browse commerce","Voice commerce","On-the-go commerce","Consultation"],"Browse commerce.","Belanja masa depan"],
["The neighborhood vending wall illustrates the future of:",["On-the-go commerce","Consultation","Consumer research","Government"],"Optimalkan waktu.","Belanja masa depan"],
["In the disaggregation of e-commerce services, the consumer uses:",["A unified front-end and checkout, then last-mile delivery","A separate app and checkout for every item","No delivery partners","Only physical stores"],"Figure 4.1.","Belanja masa depan"],
["The fundamental limit of human consultation is that:",["Scalability depends on adding more humans","Humans cannot use phones","It is always free","It needs no supply"],"Digital menambah kapasitas.","Belanja masa depan"],
["Which is one of the pathways of future consumer research?",["Passive metering","Price fixing","Package-less solutions","Credential stuffing"],"Media processing, passive metering, individu, AI, konvergensi.","Riset konsumen"],
["The historical problem of personalization was:",["Doing it affordably at scale","Consumers never wanting it","Lack of brands","Too little demand for products"],"Biaya di skala besar.","Personalisasi"],
["Which is one of the five reasons for brand relevance?",["Ethical stance","Lowest price only","Office location","Number of employees"],"Trust and quality, status and community, functionality and value, habit, ethics.","Brand"],
["'From global to glocal' means:",["Local brands built on global marketing platforms","Removing all local products","One global recipe only","Stopping local distribution"],"Figure 5.4.","Brand"],
["BNPL refers to:",["Buy Now, Pay Later","Buy New, Pay Less","Bank Network Payment Link","Basic National Payment Law"],"PayLater.","Transaksi"]
],[
["4 jenis belanja masa depan","At home e-commerce, on-the-go, browse purchases, consultation.","Belanja masa depan"],
["5 jenis pembayaran digital","Transfer/mobile banking, QR/contactless, e-wallet, kartu, BNPL.","Transaksi"],
["5 jalur riset konsumen","Media processing tools, passive metering, aggregates ke individuals, AI/predictive, konvergensi insight dan performance.","Riset konsumen"],
["5 alasan relevansi brand","Trust and quality; status and community; functionality and value; depth and breadth of habit; ethical stance.","Brand"],
["3 langkah mengolah masukan pelanggan","Kumpulkan, kelompokkan, perbaiki dan kabari.","Riset konsumen"]
],[
["Bagaimana digital mengubah cara konsumen bertransaksi dalam sepuluh tahun ke depan? Kaitkan dengan bisnismu.",["4 jenis commerce","Unified checkout","Metode pembayaran","Risiko dan mitigasi"],"Belanja rutin makin otomatis, belanja eksploratif fokus edukasi, pembayaran menyatu; mitigasi fraud.","Transaksi"],
["Apa yang membuat brand tetap relevan di era digital?",["5 alasan","Perubahan bobot","Peran digital","Contoh"],"Ethical stance dan komunitas makin penting; fungsi saja mudah ditiru.","Brand"]
]);

bank(21,"21-22","Supply Chain and Company Functions",[
["Which are the four Industry 4.0 principles in the slides?",["Decentralization, interfacing, self-regulation, virtualization","Reach, act, convert, engage","Plan, do, check, act","Trust, status, habit, value"],"Factory of the future.","Industry 4.0"],
["'Uberization of logistics' is an example of:",["Decentralization","Virtualization","Celebration of non-leadership","Data minimization"],"Decentralization di logistik.","Logistik"],
["Reverse logistics grows mainly because of:",["E-commerce returns and recycling needs","Fewer online orders","Cheaper TV ads","Citizen databases"],"Retur dan daur ulang.","Logistik"],
["In the route to market, B2C and B2B marketplaces are expected to:",["Converge","Disappear","Be banned","Stay fully separate forever"],"Akan menyatu.","Route to market"],
["Which is part of the circular economy discussion?",["Package-less solutions","Click fraud","Smart contracts only","Title tags"],"Package-less, edukasi, return logistics, pricing, transparansi.","Circular economy"],
["The future finance function will move from:",["A process-oriented hygiene function to a strategic one","Strategic to clerical","Digital to paper","Data use to data collection"],"Hyper-automation.","Finance"],
["Which is one of the leadership tweaks listed?",["Orchestration over synthesis","Bigger hierarchies","Avoiding all difficulties","Command and control"],"Smaller orgs, orchestration, non-leadership, difficulties, affective balance.","Leadership"],
["The new type of organization shown consists of:",["A core team plus own talent and talent marketplaces","One strict pyramid","No leader and no team","Only outsourced agencies"],"Figure 7.3: leader as orchestrator.","Leadership"],
["People left behind by digital government are called:",["The digital have-nots","Smart citizens","Early adopters","Aggregators"],"Digital have-nots.","Government"],
["Which methodology is said to find its rightful form in organizations?",["Agile","Waterfall","Six Sigma","Kaizen"],"Agile.","Employment"]
],[
["4 prinsip Industry 4.0","Decentralization, interfacing, self-regulation, virtualization.","Industry 4.0"],
["4 topik manufaktur dan distribusi","Factory, warehousing/logistics, route to market, reverse logistics.","Logistik"],
["4 area 'how companies work together'","Finance, employment, leadership, government.","Organisasi"],
["5 penyesuaian model leadership","Smaller organizations, orchestration over synthesis, celebration of non-leadership, creating difficulties, affective balance.","Leadership"],
["5 hal soal masa depan government","Citizen database, big tech, alternative movements, smart cities, digital have-nots.","Government"]
],[
["Rancang masa depan supply chain perusahaan makanan memakai prinsip Industry 4.0 dan circular economy.",["Otomasi dan self-regulation","Logistik terdesentralisasi","Route to market digital","Reverse logistics dan kemasan"],"Otomasi pabrik dan gudang, partner logistik fleksibel, data ke toko, kurangi kemasan dan sediakan retur.","Logistik"],
["Bagaimana peran CFO dan pemimpin berubah karena digital?",["Hyper-automation","Data untuk strategi","Orkestrasi","Dampak ke talenta"],"CFO jadi mitra strategis; pemimpin mengorkestrasi tim kecil dan talent marketplace.","Organisasi"]
]);
})();
