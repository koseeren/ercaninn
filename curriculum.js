// 2028 Türkiye Yüzyılı Maarif Modeli YKS (9, 10, 11, 12. Sınıf) Tam Müfredat Verisi
window.MAARIF_CURRICULUM = (() => {
  const raw = [
    // ==================== BÖLÜM 1: TYT (9. VE 10. SINIF) ====================
    // 1. Türk Dili ve Edebiyatı (TYT)
    ["TYT", "9. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "1. Tema: Sözün İnceliği", [
      "Şiir ve dilin estetik işlevi",
      "Şiirde ahenk unsurları (ölçü, uyak, redif, aliterasyon, asonans)",
      "Söz sanatları (teşbih, istiare, mecazımürsel, teşhis, intak, tezat, telmih vb.)"
    ]],
    ["TYT", "9. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "2. Tema: Anlam Arayışı", [
      "Hikâye türünün özellikleri ve tarihsel gelişimi",
      "Hikâyede yapı unsurları (olay örgüsü, kişi, mekân, zaman)",
      "Anlatıcı ve bakış açıları (kahraman, gözlemci, ilahi bakış açısı)",
      "Anlatım teknikleri (gösterme, tahkiye, diyalog, iç konuşma, bilinç akışı)"
    ]],
    ["TYT", "9. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "3. Tema: Anlamın Yapı Taşları", [
      "Metin türlerinin sınıflandırılması (edebi ve öğretici metinler)",
      "Paragrafın yapısı (ana düşünce, yardımcı düşünceler, konu, başlık)",
      "Anlatım biçimleri ve düşünceyi geliştirme yolları",
      "Yazım kuralları ve noktalama işaretleri"
    ]],
    ["TYT", "9. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "4. Tema: Dilin Zenginliği", [
      "Sözcükte anlam (gerçek, mecaz, terim anlam, çok anlamlılık)",
      "Cümlede anlam (öznel-nesnel yargılar, neden-sonuç, amaç-sonuç, koşul cümleleri)",
      "Sözcük türleri (isim, sıfat, zamir, zarf, edat, bağlaç, ünlem, fiil)"
    ]],
    ["TYT", "10. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "1. Tema: Sözün Ezgisi", [
      "İslamiyet Öncesi Türk Şiiri (koşuk, sagu, sav)",
      "Halk Şiiri geleneği (anonim, âşık tarzı ve tekke-tasavuf halk şiiri)",
      "Divan Şiiri geleneği ve nazım biçimleri (gazel, kaside, rubai, şarkı, mesnevi)"
    ]],
    ["TYT", "10. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "2. Tema: Dünden Bugüne", [
      "Destan türü (doğal ve yapma destanlar, Türk destanları)",
      "Efsane ve masal türleri",
      "Dede Korkut Hikâyeleri ve özellikleri",
      "Halk hikâyeleri ve mesnevi geleneği"
    ]],
    ["TYT", "10. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "3. Tema: Nesillerin Mirası", [
      "Geleneksel Türk tiyatrosu (Karagöz, Orta Oyunu, Meddah, Köy Seyirlik Oyunları)",
      "Gezi yazısı türü ve özellikleri",
      "Anı (hatıra) türü ve özellikleri",
      "Biyografi ve otobiyografi türleri"
    ]],
    ["TYT", "10. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "4. Tema: Düşüncenin İzinde", [
      "Makale, deneme, fıkra ve eleştiri türleri",
      "Fiilimsiler (isim-fiil, sıfat-fiil, zarf-fiil)",
      "Cümlenin ögeleri (temel ve yardımcı ögeler)",
      "Cümle türleri (yüklemine, öge dizilişine, anlamına ve yapısına göre cümleler)"
    ]],

    // 2. Matematik ve Geometri (TYT)
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "1. Tema: Sayılar", [
      "Gerçek sayı kümeleri (doğal sayılar, tam sayılar, rasyonel ve irrasyonel sayılar)",
      "Üslü ifadeler ve üslü denklemler",
      "Köklü ifadeler ve köklü denklemler",
      "Gerçek sayı aralıkları ve temel küme işlemleri"
    ]],
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "2. Tema: Nicelikler ve Değişimler", [
      "Birinci dereceden bir bilinmeyenli denklem ve eşitsizlikler",
      "Mutlak değer içeren denklem ve eşitsizlikler",
      "Doğrusal fonksiyonlar ve grafikleri",
      "Parçalı tanımlı fonksiyonlar ve grafikleri"
    ]],
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "3. Tema: Geometrik Şekiller", [
      "Üçgende açılar",
      "Üçgende açı-kenar bağıntıları",
      "Dik üçgen, Pisagor ve Öklid teoremleri",
      "Özel açılı dik üçgenler"
    ]],
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "4. Tema: Eşlik ve Benzerlik", [
      "Geometrik dönüşümler (öteleme, yansıma, dönme)",
      "Üçgenlerde eşlik teoremleri (K.A.K, A.K.A, K.K.K)",
      "Üçgenlerde benzerlik teoremleri ve Temel Orantı Teoremi (Thales)"
    ]],
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "5. Tema: Algoritma ve Bilişim", [
      "Algoritma kavramı ve akış şemaları",
      "Önermeler, mantıksal bağlaçlar (ve, veya, ya da, ise, ancak ve ancak) ve niceleyicilerin algoritmik kullanımı"
    ]],
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "6. Tema: İstatistiksel Araştırma Süreci", [
      "Tek değişkenli veri toplama ve düzenleme",
      "Merkezi eğilim ölçüleri (aritmetik ortalama, medyan, mod)",
      "Merkezi yayılım ölçüleri (açıklık, standart sapma, çeyrekler açıklığı)",
      "Veri görselleştirme (histogram, kutu grafiği, daire ve sütun grafikleri)"
    ]],
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "7. Tema: Veriden Olasılığa", [
      "Deneysel olasılık ve teorik olasılık ilişkisi",
      "Örnek uzay, olay ve basit olayların olasılığı"
    ]],
    ["TYT", "10. Sınıf", "Matematik ve Geometri (TYT)", "1. Tema: Sayılar ve Cebir", [
      "Toplama ve çarpma yoluyla sayma yöntemleri",
      "Faktöriyel kavramı ve permütasyon (sıralama)",
      "Kombinasyon (seçme) ve geometrik kombinasyon uygulamaları",
      "Pascal üçgeni ve Binom açılımı",
      "Polinom kavramı, polinomlarda eşitlik ve dört işlem",
      "Polinomlarda çarpanlara ayırma ve özdeşlikler"
    ]],
    ["TYT", "10. Sınıf", "Matematik ve Geometri (TYT)", "2. Tema: Nicelikler ve Değişimler", [
      "İkinci dereceden bir bilinmeyenli denklemler ve kök bulma yöntemleri",
      "Diskriminant (Δ) incelemesi ve kök-katsayı ilişkileri",
      "Karmaşık sayılar (sanal birim i, eşlenik ve temel işlemler)",
      "İkinci dereceden fonksiyonlar (parabol) ve grafik çizimleri"
    ]],
    ["TYT", "10. Sınıf", "Matematik ve Geometri (TYT)", "3. Tema: Trigonometri (Giriş)", [
      "Dik üçgende dar açıların trigonometrik oranları (sin, cos, tan, cot)",
      "Birim çember kavramı ve temel trigonometrik özdeşlikler",
      "Kosinüs teoremi ve Sinüs teoremi"
    ]],
    ["TYT", "10. Sınıf", "Matematik ve Geometri (TYT)", "4. Tema: Geometrik Şekiller ve Alan", [
      "Çokgenler (dışbükey ve düzgün çokgenlerde açı ve kenar özellikleri)",
      "Özel dörtgenler (yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen, kare, deltoid)",
      "Üçgen ve dörtgenlerde alan bağıntıları"
    ]],
    ["TYT", "10. Sınıf", "Matematik ve Geometri (TYT)", "5. Tema: İstatistiksel Araştırma ve Olasılık", [
      "İki değişkenli veri analizi ve saçılım grafikleri",
      "Koşullu olasılık",
      "Bağımlı ve bağımsız olayların olasılığı"
    ]],

    // 3. Fizik (TYT)
    ["TYT", "9. Sınıf", "Fizik (TYT)", "1. Tema: Fizik Bilimi ve Kariyer Keşfi", [
      "Fizik biliminin alt dalları ve diğer disiplinlerle ilişkisi",
      "Bilimsel araştırma yöntemleri ve bilim araştırma merkezleri",
      "Fiziksel niceliklerin sınıflandırılması (temel-türetilmiş, skaler-vektörel)",
      "Vektörlere giriş ve bileşke vektör kavramı"
    ]],
    ["TYT", "9. Sınıf", "Fizik (TYT)", "2. Tema: Kuvvet ve Hareket", [
      "Temel hareket kavramları (konum, alınan yol, yer değiştirme, sürat, hız, ivme)",
      "Düzgün doğrusal hareket ve hareket grafikleri (konum-zaman, hız-zaman)",
      "Kuvvet kavramı ve Newton'un hareket yasaları (eylemsizlik, temel yasa, etki-tepki)",
      "Sürtünme kuvveti (statik ve kinetik sürtünme)"
    ]],
    ["TYT", "9. Sınıf", "Fizik (TYT)", "3. Tema: Akışkanlar", [
      "Katı basıncı ve basınç kuvveti",
      "Durgun sıvıların basıncı ve Pascal prensibi",
      "Açık hava basıncı ve gaz basıncı",
      "Akışkanlarda basınç ve Bernoulli ilkesi",
      "Kaldırma kuvveti (Arşimet prensibi) ve yüzme-batma şartları"
    ]],
    ["TYT", "9. Sınıf", "Fizik (TYT)", "4. Tema: Enerji", [
      "İş, güç ve enerji kavramları",
      "Öteleme kinetik enerjisi ve yer çekimi potansiyel enerjisi",
      "Mekanik enerjinin korunumu ve verim",
      "Isı, sıcaklık ve iç enerji kavramları",
      "Öz ısı, ısı sığası, hâl değişimi ve ısıl denge",
      "Enerji iletim yolları (iletim, konveksiyon, ışıma) ve ısı yalıtımı"
    ]],
    ["TYT", "10. Sınıf", "Fizik (TYT)", "1. Tema: Elektrik ve Manyetizma", [
      "Elektrik akımı, potansiyel fark ve direnç",
      "Ohm yasası ve dirençlerin bağlanması (seri ve paralel)",
      "Üreteçlerin bağlanması, elektrik enerjisi ve elektriksel güç",
      "Mıknatıslar ve manyetik alan çizgileri",
      "Üzerinden akım geçen düz telin manyetik alanı ve Dünya'nın manyetik alanı"
    ]],
    ["TYT", "10. Sınıf", "Fizik (TYT)", "2. Tema: Dalgalar", [
      "Dalga hareketinin temel değişkenleri (periyot, frekans, dalga boyu, genlik, hız)",
      "Yay dalgaları (atma, yansıma ve iletilme)",
      "Su dalgaları (doğrusal ve dairesel su dalgaları, yansıma, kırılma)",
      "Ses dalgaları (yükseklik, şiddet, tını, rezonans, yankı) ve deprem dalgaları"
    ]],
    ["TYT", "10. Sınıf", "Fizik (TYT)", "3. Tema: Optik", [
      "Aydınlanma şiddeti, ışık akısı ve ışık şiddeti",
      "Gölge ve yarı gölge oluşumu",
      "Işığın yansıması ve düzlem aynalar",
      "Küresel aynalar (çukur ve tümsek aynalarda özel ışınlar ve görüntü oluşumu)",
      "Işığın kırılması, Snell yasası ve tam yansıma",
      "İnce ve kalın kenarlı merceklerde görüntü oluşumu",
      "Prizmalar ve renk teorisi"
    ]],

    // 4. Kimya (TYT)
    ["TYT", "9. Sınıf", "Kimya (TYT)", "1. Tema: Etkileşim", [
      "Kimya bilimi, kimyanın alt disiplinleri ve kimya uygulamaları",
      "Kimya laboratuvarında iş sağlığı ve güvenliği",
      "Atom modelleri (Dalton, Thomson, Rutherford, Bohr, Modern Atom Teorisi giriş)",
      "Atomun yapısı (atom numarası, kütle numarası, izotop, izoton, izobar, izoelektronik)",
      "Periyodik sistem ve periyodik özelliklerin değişimi"
    ]],
    ["TYT", "9. Sınıf", "Kimya (TYT)", "2. Tema: Çeşitlilik", [
      "Kimyasal türler (atom, molekül, iyon, radikal)",
      "Güçlü etkileşimler (iyonik bağ, kovalent bağ, metalik bağ)",
      "Zayıf etkileşimler (Van der Waals kuvvetleri ve hidrojen bağı)",
      "İyonik ve kovalent bileşiklerin sistematik adlandırılması",
      "Maddenin fiziksel hâlleri (katılar, sıvılar, gazlar, plazma) ve hâl değişimleri"
    ]],
    ["TYT", "9. Sınıf", "Kimya (TYT)", "3. Tema: Sürdürülebilirlik", [
      "Yeşil kimya ilkeleri ve nanoteknoloji",
      "Su kimyası, su tasarrufu ve su sertliği",
      "Çevre kimyası (hava, su ve toprak kirliliği) ve enerji kaynakları"
    ]],
    ["TYT", "10. Sınıf", "Kimya (TYT)", "1. Tema: Tepkimeler", [
      "Kimyanın temel kanunları (Kütlenin Korunumu, Sabit Oranlar, Katlı Oranlar)",
      "Mol kavramı ve Avogadro sayısı",
      "Kimyasal tepkime türleri (yanma, sentez, analiz, asit-baz, çözünme-çökelme)",
      "Kimyasal tepkimelerde denkleştirme ve miktar-verim hesaplamaları"
    ]],
    ["TYT", "10. Sınıf", "Kimya (TYT)", "2. Tema: Karışımlar", [
      "Homojen karışımlar (çözeltiler) ve heterojen karışımlar (süspansiyon, emülsiyon, aerosol, koloit, adi karışım)",
      "Çözünme süreci ve derişim birimleri (kütlece yüzde, hacimce yüzde, ppm)",
      "Koligatif özellikler (kaynama noktası yükselmesi, donma noktası alçalması)",
      "Karışımları ayırma ve saflaştırma teknikleri"
    ]],
    ["TYT", "10. Sınıf", "Kimya (TYT)", "3. Tema: Asitler, Bazlar ve Tuzlar", [
      "Asit ve bazların genel özellikleri ve ayırt edilmesi (indikatörler, pH kavramı)",
      "Asitlerin ve bazların metallerle, oksitlerle tepkimeleri",
      "Nötralleşme tepkimeleri ve tuzların oluşumu",
      "Günlük hayatta asit, baz ve tuzların kullanım alanları ve güvenlik önlemleri"
    ]],

    // 5. Biyoloji (TYT)
    ["TYT", "9. Sınıf", "Biyoloji (TYT)", "1. Tema: Yaşam", [
      "Biyolojinin alt dalları ve bilimsel yöntem basamakları",
      "Canlıların ortak özellikleri",
      "İnorganik bileşikler (su, asitler, bazlar, tuzlar, mineraller)",
      "Organik bileşikler (karbonhidratlar, lipitler, proteinler, enzimler, vitaminler, nükleik asitler, ATP, hormonlar)"
    ]],
    ["TYT", "9. Sınıf", "Biyoloji (TYT)", "2. Tema: Organizasyon", [
      "Hücre teorisi ve hücre çeşitleri (prokaryot ve ökaryot hücreler)",
      "Hücre zarı, sitoplazma ve organellerin yapı ve görevleri",
      "Hücre zarından madde geçişleri (pasif taşıma, aktif taşıma, endositoz, ekzositoz)"
    ]],
    ["TYT", "9. Sınıf", "Biyoloji (TYT)", "3. Tema: Sınıflandırma ve Biyoçeşitlilik", [
      "Canlıların sınıflandırılmasında kullanılan ölçütler ve sınıflandırma basamakları",
      "Canlı âlemleri (bakteriler, arkeler, protistler, bitkiler, mantarlar, hayvanlar) ve virüsler",
      "Biyoçeşitlilik ve korunması"
    ]],
    ["TYT", "10. Sınıf", "Biyoloji (TYT)", "1. Tema: Hücre Bölünmeleri ve Kalıtım", [
      "Mitoz ve eşeysiz üreme çeşitleri",
      "Mayoz ve eşeyli üreme",
      "Kalıtımın genel esasları (Mendel ilkeleri, çaprazlamalar, eş baskınlık, çok alellilik, kan grupları, eşeye bağlı kalıtım, soyağacı analizi)"
    ]],
    ["TYT", "10. Sınıf", "Biyoloji (TYT)", "2. Tema: Enerji", [
      "ATP'nin yapısı ve fosforilasyon çeşitleri",
      "Hücresel solunum (oksijenli solunum, oksijensiz solunum, fermantasyon)",
      "Fotosentez mekanizması (ışığa bağımlı ve ışıktan bağımsız tepkimeler) ve kemosentez"
    ]],
    ["TYT", "10. Sınıf", "Biyoloji (TYT)", "3. Tema: Ekoloji", [
      "Ekosistemin canlı ve cansız bileşenleri",
      "Madde ve enerji akışı (besin zinciri, besin ağı, ekolojik piramitler, biyolojik birikim)",
      "Madde döngüleri (su, karbon ve azot döngüleri)",
      "Güncel çevre sorunları ve doğal kaynakların sürdürülebilirliği"
    ]],

    // 6. Sosyal Bilimler (TYT)
    ["TYT", "9. Sınıf", "Tarih (TYT)", "9. Sınıf Tarih", [
      "Geçmişin İnşa Sürecinde Tarih (tarih biliminin yöntemi, zaman ve takvim sistemleri)",
      "Eski Çağ Medeniyetleri (Mezopotamya, Mısır, Anadolu, Yunan, Roma, Hint, Çin)",
      "Orta Çağ'da Dünya (feodalite, ticaret yolları, siyasi yapılar)",
      "İlk ve Orta Çağlarda Türk Dünyası (İslamiyet öncesi Türk devletleri ve kültürü)",
      "Türklerin İslamiyet'i Kabulü ve İlk Türk İslam Devletleri (Karahanlılar, Gazneliler, Büyük Selçuklu)"
    ]],
    ["TYT", "10. Sınıf", "Tarih (TYT)", "10. Sınıf Tarih", [
      "Türkistan'dan Türkiye'ye (1040-1299: Türkiye Selçuklu Devleti ve Beylikler Dönemi)",
      "Beylikten Devlete Osmanlı Siyaseti (1302-1453: Kuruluş Dönemi)",
      "Cihan Devleti Osmanlı (1453-1600: Yükselme Dönemi, fetihler ve deniz hâkimiyeti)",
      "Klasik Çağ'da Osmanlı Toplum Düzeni, Devlet Yönetimi ve Ekonomisi"
    ]],
    ["TYT", "9. Sınıf", "Coğrafya (TYT)", "9. Sınıf Coğrafya", [
      "Coğrafyanın Doğası (doğa ve insan etkileşimi, coğrafi koordinatlar)",
      "Harita Okuryazarlığı ve Mekânsal Bilgi Teknolojileri (CBS, uzaktan algılama)",
      "Doğal Sistemler ve Süreçler (atmosfer, iklim elemanları, büyük iklim tipleri, Türkiye'nin iklimi)",
      "Beşerî Sistemler ve Süreçler (nüfus piramitleri, nüfus dağılışı, yerleşme tipleri)",
      "Ekonomik Faaliyetler ve Etkileri",
      "Afetler ve Sürdürülebilir Çevre"
    ]],
    ["TYT", "10. Sınıf", "Coğrafya (TYT)", "10. Sınıf Coğrafya", [
      "Doğal Sistemler (Dünya'nın tektonik oluşumu, jeolojik zamanlar, iç ve dış kuvvetler, Türkiye'nin yer şekilleri)",
      "Su, Toprak ve Bitki Varlığı (dünyada ve Türkiye'de su kaynakları, toprak ve bitki örtüsü)",
      "Beşerî Sistemler (göçlerin nedenleri ve sonuçları, ekonomik faaliyetlerin sınıflandırılması)",
      "Bölgeler ve Ülkeler (bölge türleri ve sınırlarının değişimi)",
      "Çevre ve Toplum (doğal afetlerin dağılışı ve korunma yolları)"
    ]],
    ["TYT", "10. Sınıf", "Felsefe ve Din Kültürü (TYT)", "10. Sınıf Felsefe", [
      "Felsefenin Doğası (felsefi düşüncenin özellikleri)",
      "Felsefe ile Düşünme (akıl yürütme, tutarlılık, argümantasyon)",
      "Felsefenin Temel Konuları ve Problemleri (Varlık, Bilgi, Bilim, Ahlak, Siyaset, Din ve Sanat felsefesi)",
      "Felsefi Okuma ve Yazma"
    ]],
    ["TYT", "9. ve 10. Sınıf", "Felsefe ve Din Kültürü (TYT)", "9 ve 10. Sınıf Din Kültürü", [
      "İnanç (Allah inancı, imanın esasları)",
      "İbadet (ibadetlerin kapsamı ve önemi)",
      "Ahlak ve Değerler (İslam ahlakının ilkeleri ve değerler)",
      "Kur'an ve Yorumu",
      "Hz. Muhammed'in Hayatı ve Örnekliği",
      "İslam Düşüncesinde İtikadi, Siyasi ve Fıkhi Yorumlar"
    ]],

    // ==================== BÖLÜM 2: AYT — 11. SINIF ====================
    ["AYT", "11. Sınıf", "AYT Matematik", "1. Ünite: Trigonometri (İleri Düzey)", [
      "Yönlü açılar ve açı ölçü birimleri (derece, dakika, saniye, radyan, esas ölçü)",
      "Trigonometrik fonksiyonlar (sin, cos, tan, cot, sec, csc) ve işaret incelemesi",
      "İndirgeme formülleri (90°, 180°, 270°, 360°'ye tamamlayan açılar)",
      "Trigonometrik fonksiyonların periyodu ve grafikleri",
      "Ters trigonometrik fonksiyonlar (arcsin, arccos, arctan)",
      "Toplam-fark formülleri (sin(a±b), cos(a±b), tan(a±b))",
      "İki kat (yarım) açı formülleri (sin2x, cos2x, tan2x)",
      "Trigonometrik denklemler ve çözüm kümeleri"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "2. Ünite: Analitik Geometri", [
      "Noktanın analitiği (iki nokta arası uzaklık, içten/dıştan bölme, orta nokta, ağırlık merkezi)",
      "Doğrunun eğimi ve eğim açısı",
      "Doğru denklemleri (eksenlere paralel, eğimi ve noktası bilinen, iki noktası bilinen)",
      "İki doğrunun birbirine göre durumları (paralellik, diklik, kesişme)",
      "Noktanın doğruya uzaklığı ve paralel iki doğru arası uzaklık"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "3. Ünite: Fonksiyonlarda Uygulamalar", [
      "Fonksiyon grafiği yorumlama (eksenleri kestiği noktalar, pozitif/negatif aralıklar)",
      "Artan, azalan ve sabit fonksiyonlar",
      "Fonksiyonların maksimum ve minimum noktaları",
      "Ortalama değişim hızı",
      "İkinci dereceden fonksiyonlarda (parabol) dönüşümler (öteleme, simetri, genişleme/daralma)"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "4. Ünite: Denklem ve Eşitsizlik Sistemleri", [
      "İkinci dereceden iki bilinmeyenli denklem sistemleri",
      "İkinci dereceden bir bilinmeyenli eşitsizlikler ve işaret tablosu",
      "İkinci dereceden eşitsizlik sistemleri"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "5. Ünite: Çember ve Daire", [
      "Çemberin temel elemanları (merkez, yarıçap, çap, kiriş, kesen, teğet, yay)",
      "Çemberde açılar (merkez, çevre, teğet-kiriş, iç, dış açı, kirişler dörtgeni)",
      "Çemberde teğet ve kiriş özellikleri, çemberde kuvvet",
      "Dairenin çevresi ve alanı, daire diliminin ve parçasının alanı"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "6. Ünite: Uzay Geometri (Katı Cisimler)", [
      "Dik prizmalar (küp, dikdörtgenler prizması, üçgen prizma) alan ve hacim",
      "Dik piramitler ve kesik piramit",
      "Dik dairesel silindir alan ve hacim bağıntıları",
      "Dik dairesel koni ve kesik koni",
      "Küre ve küre dilimi alan ve hacim bağıntıları"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "7. Ünite: Olasılık", [
      "Koşullu olasılık ve çarpım kuralı",
      "Bileşik olayların olasılığı ve deneysel-teorik olasılık uygulamaları"
    ]],

    // 2. AYT Fizik (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Fizik", "1. Ünite: Kuvvet ve Hareket", [
      "Vektörler (2 ve 3 boyutta toplama, çıkarma, bileşenlere ayırma)",
      "Bağıl Hareket (1 ve 2 boyutta bağıl hız, nehir problemleri)",
      "Newton'un Hareket Yasaları (F=m·a, sürtünmeli/sürtünmesiz eğik düzlem, ip gerilmeleri)",
      "Bir Boyutta Sabit İvmeli Hareket (serbest düşme, düşey atış, hareket grafikleri)",
      "İki Boyutta Hareket (yatay atış ve eğik atış, uçuş süresi, menzil)",
      "Enerji ve Hareket (iş-enerji teoremi, Hooke yasası, sürtünmeli sistemler)",
      "İtme ve Çizgisel Momentum (çarpışmalar, patlamalar, momentum korunumu)",
      "Tork ve Denge (tork, paralel kuvvetler, kütle ve ağırlık merkezi)",
      "Basit Makineler (kaldıraç, makara, palanga, eğik düzlem, çıkrık, vida, dişli)"
    ]],
    ["AYT", "11. Sınıf", "AYT Fizik", "2. Ünite: Elektrik ve Manyetizma", [
      "Elektriksel Kuvvet ve Elektrik Alan (Coulomb yasası, alan çizgileri)",
      "Elektriksel Potansiyel (potansiyel enerji, potansiyel fark, iş, eş potansiyel)",
      "Düzgün Elektrik Alan ve Sığa (paralel levhalar, kondansatörler, depolanan enerji)",
      "Manyetizma ve Elektromanyetik İndüklenme (Lorentz kuvveti, Faraday, Lenz, öz indüksiyon)",
      "Alternatif Akım ve Transformatörler (AC/DC, etkin değer, empedans, rezonans, verim)"
    ]],

    // 3. AYT Kimya (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Kimya", "1. Ünite: Modern Atom Teorisi", [
      "Atomun kuantum modeli (De Broglie, Heisenberg, Schrödinger)",
      "Kuantum sayıları (n, l, ml, ms) ve orbitaller (s, p, d, f)",
      "Elektron dizilimi (Aufbau, Pauli, Hund, küresel simetri)",
      "Periyodik sistemde yer bulma ve periyodik özelliklerin değişimi",
      "Elementleri tanıyalım (s, p, d blokları) ve yükseltgenme basamakları"
    ]],
    ["AYT", "11. Sınıf", "AYT Kimya", "2. Ünite: Gazlar", [
      "Gazların genel özellikleri ve gaz yasaları (Boyle, Charles, Gay-Lussac, Avogadro)",
      "İdeal gaz yasası (PV=nRT) ve gaz yoğunluğu",
      "Gazlarda kinetik teori ve Graham difüzyon/efüzyon yasası",
      "Gaz karışımları (Dalton kısmi basınçlar, su üstünde toplanan gazlar)",
      "Gerçek gazlar, faz diyagramları ve Joule-Thomson olayı"
    ]],
    ["AYT", "11. Sınıf", "AYT Kimya", "3. Ünite: Sıvı Çözeltiler ve Çözünürlük", [
      "Çözücü-çözünen etkileşimleri ve çözünme süreci",
      "Derişim birimleri (molarite, molalite, kütlece/hacimce %, ppm, mol kesri)",
      "Koligatif özellikler (Raoult yasası, kaynama/donma noktası, ozmotik basınç)",
      "Çözünürlük ve etki eden faktörler (sıcaklık, basınç, ortak iyon)"
    ]],
    ["AYT", "11. Sınıf", "AYT Kimya", "4. Ünite: Kimyasal Tepkimelerde Enerji", [
      "Tepkimelerde ısı değişimi, endotermik ve ekzotermik tepkimeler",
      "Standart oluşum entalpisi ve bağ enerjileri ile ΔH hesaplama",
      "Tepkime ısılarının toplanabilirliği (Hess Yasası)"
    ]],
    ["AYT", "11. Sınıf", "AYT Kimya", "5. Ünite: Kimyasal Tepkimelerde Hız", [
      "Tepkime hızlarının ölçülmesi ve ortalama/anlık hız hesaplamaları",
      "Çarpışma teorisi, aktifleşme enerjisi ve potansiyel enerji diyagramları",
      "Tek basamaklı ve mekanizmalı tepkimelerde hız bağıntısı ve hız sabiti (k)",
      "Tepkime hızına etki eden faktörler (derişim, sıcaklık, katalizör, temas yüzeyi)"
    ]],
    ["AYT", "11. Sınıf", "AYT Kimya", "6. Ünite: Kimyasal Tepkimelerde Denge", [
      "Fiziksel ve kimyasal denge (Kc, Kp, Qc)",
      "Dengeye etki eden faktörler (Le Chatelier İlkesi)",
      "Sulu çözelti dengeleri (suyun otoiyonizasyonu, pH/pOH, Brønsted-Lowry)",
      "Kuvvetli ve zayıf asit-baz dengeleri (Ka, Kb), tampon çözeltiler, hidroliz, titrasyon",
      "Çözünürlük dengesi (Kçç) ve ortak iyon, sıcaklık, pH etkisi"
    ]],

    // 4. AYT Biyoloji (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Biyoloji", "1. Ünite: İnsan Fizyolojisi", [
      "Sinir sistemi (nöron, glia, impuls iletimi, sinapslar)",
      "Merkezi sinir sistemi (beyin, omurilik) ve çevresel sinir sistemi",
      "Endokrin sistem (hipofiz, tiroit, paratiroit, böbrek üstü, pankreas, hormonlar)",
      "Sinir sistemi ve endokrin sistem hastalıkları",
      "Duyu organları (göz, kulak, burun, dil, deri ve kusurları)",
      "Destek ve hareket sistemi (kemik, kıkırdak, eklem çeşitleri)",
      "Kas dokusu ve çizgili kasların kasılma mekanizması (Huxley hipotezi)",
      "Sindirim sistemi organları ve yardımcı bezler",
      "Karbonhidrat, protein ve yağların mekanik ve kimyasal sindirimi",
      "Besinlerin ince bağırsaktan emilimi ve taşınma yolları",
      "Kalbin yapısı, çalışması ve kalp döngüsü",
      "Kan damarları (atardamar, toplardamar, kılcal damarlar, Starling hipotezi)",
      "Büyük/küçük kan dolaşımı, kan dokusu ve lenf dolaşımı",
      "Bağışıklık çeşitleri (özgül/özgül olmayan, aktif/pasif, aşı, serum)",
      "Solunum sistemi organları ve soluk alıp verme mekanizması",
      "Solunum gazlarının (O2, CO2) taşınması ve solunum hastalıkları",
      "Üriner sistem: Böbrek ve nefronun yapısı",
      "İdrar oluşumu (süzülme, geri emilim, salgılama) ve homeostasi",
      "Dişi ve erkek üreme sistemleri ve hormonal kontrol",
      "Spermatogenez, oogenez ve menstrual döngü",
      "Döllenme ve embriyonik gelişim (segmentasyon, gastrulasyon, organogenez)"
    ]],
    ["AYT", "11. Sınıf", "AYT Biyoloji", "2. Ünite: Komünite ve Popülasyon Ekolojisi", [
      "Komünite yapısı, baskın ve kilit taşı türler, ekolojik niş, rekabet",
      "Simbiyotik ilişkiler (mutualizm, kommensalizm, parazitizm) ve süksesyon",
      "Popülasyon dinamiği (yoğunluk, büyüklük, dağılım, yaş piramitleri)",
      "Popülasyon büyüme eğrileri (S tipi ve J tipi) ve taşıma kapasitesi"
    ]],

    // 5. AYT Türk Dili ve Edebiyatı (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Türk Dili ve Edebiyatı", "1. Ünite: Giriş (Edebiyat ve Toplum)", [
      "Edebiyat-toplum ilişkisi",
      "Edebiyat akımları (Klasisizm, Romantizm, Realizm, Natüralizm, Sembolizm vb.)"
    ]],
    ["AYT", "11. Sınıf", "AYT Türk Dili ve Edebiyatı", "2. Ünite: Hikâye", [
      "1923-1940 ve 1940-1960 Cumhuriyet Dönemi hikâyesi",
      "Milli Edebiyat zevk ve anlayışını sürdüren hikâye",
      "Toplumcu gerçekçi, bireyin iç dünyasını esas alan ve modernist hikâye"
    ]],
    ["AYT", "11. Sınıf", "AYT Türk Dili ve Edebiyatı", "3. Ünite: Şiir", [
      "Tanzimat Dönemi şiiri (I. ve II. Dönem)",
      "Servetifünun ve Fecriati dönemi şiiri",
      "Milli Edebiyat Dönemi şiiri (Beş Hececiler dahil)",
      "Cumhuriyet Dönemi şiiri (Saf şiir, Toplumcu, Garip, İkinci Yeni, Hisarcılar, Maviciler)"
    ]],
    ["AYT", "11. Sınıf", "AYT Türk Dili ve Edebiyatı", "4-9. Üniteler ve Dil Bilgisi", [
      "Makale (bilimsel ve edebi makale)",
      "Sohbet (söyleşi) ve Fıkra (köşe yazısı)",
      "Tanzimat, Servetifünun, Milli Edebiyat ve Cumhuriyet (1923-1950) Romanı",
      "Cumhuriyet Dönemi Türk Tiyatrosu ve modern tiyatro terimleri",
      "Eleştiri türleri ve Mülakat / Röportaj",
      "Dil Bilgisi: Cümlenin ögeleri, cümle türleri ve anlatım bozuklukları"
    ]],

    // 6. AYT Tarih (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Tarih", "1. Ünite: Değişen Dünya Dengeleri (1595-1774)", [
      "Uzun Savaşlar (Osmanlı-Habsburg ve Osmanlı-Safevi)",
      "Zitvatorok, Kasr-ı Şirin, Vasvar, Bucaş ve Bahçesaray antlaşmaları",
      "Otuz Yıl Savaşları ve Vestfalya Barışı",
      "Karlofça ve Pasarofça antlaşmaları"
    ]],
    ["AYT", "11. Sınıf", "AYT Tarih", "2. Ünite: Değişim Çağında Avrupa ve Osmanlı", [
      "Rönesans, Reform, Bilim Devrimi, Aydınlanma Çağı ve Sanayi İnkılabı",
      "Lale Devri yenilikleri ve III. Selim (Nizam-ı Cedit) ıslahatları"
    ]],
    ["AYT", "11. Sınıf", "AYT Tarih", "3. Ünite: Uluslararası İlişkilerde Denge (1774-1914)", [
      "Şark Meselesi ve Büyük Güçlerin Osmanlı politikaları",
      "Küçük Kaynarca, Kırım Savaşı ve Paris Antlaşması",
      "93 Harbi ve Berlin Antlaşması",
      "II. Abdülhamit dönemi denge siyaseti ve Balkan Savaşları"
    ]],
    ["AYT", "11. Sınıf", "AYT Tarih", "4-6. Üniteler: Devrimler, Sermaye ve Gündelik Hayat", [
      "Fransız İhtilali, milliyetçilik akımı ve çok uluslu imparatorluklara etkisi",
      "Sened-i İttifak, Tanzimat ve Islahat Fermanları, I. ve II. Meşrutiyet",
      "Osmanlı'yı kurtarma fikir akımları (Osmanlıcılık, İslamcılık, Türkçülük, Batıcılık)",
      "Sanayi İnkılabı etkileri (Baltalimanı), Dış borçlar, Muharrem Kararnamesi, Düyun-u Umumiye",
      "XIX. ve XX. Yüzyılda modernleşme, şehirleşme ve basın-yayın hayatı"
    ]],

    // 7. AYT Coğrafya (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Coğrafya", "1-2. Üniteler: Doğal ve Beşerî Sistemler", [
      "Biyoçeşitlilik ve biyomlar",
      "Ekosistemlerin işleyişi, enerji akışı, madde döngüleri ve su ekosistemleri",
      "Nüfus politikaları (Türkiye ve dünya örnekleri)",
      "Şehirlerin fonksiyonları, etki alanları ve Türkiye'de şehirleşme"
    ]],
    ["AYT", "11. Sınıf", "AYT Coğrafya", "3-5. Üniteler: Ekonomi, Bölgeler ve Çevre", [
      "Üretim, dağıtım, tüketim ve doğal kaynaklar-ekonomi ilişkisi",
      "Türkiye'nin ekonomi politikaları, tarım, hayvancılık, maden, enerji ve sanayi",
      "İlk medeniyet merkezleri, kültür bölgeleri ve Türk kültür havzası",
      "Küresel ticaret, turizm ve uluslararası örgütler (BM, NATO, AB, TDT, OPEC, G20)",
      "Çevre sorunları, sürdürülebilir kullanım, geri dönüşüm ve küresel sözleşmeler"
    ]],

    // 8. AYT Felsefe Grubu ve Din Kültürü (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Felsefe Grubu ve Din Kültürü", "11. Sınıf Felsefe", [
      "MÖ 6. Yüzyıl - MS 2. Yüzyıl Felsefesi (İlk Çağ, Sokrates, Platon, Aristoteles)",
      "MS 2. Yüzyıl - MS 15. Yüzyıl Felsefesi (Hristiyan ve İslam Felsefesi)",
      "15-17. Yüzyıl Felsefesi (Rönesans ve Bilim Devrimi)",
      "18-19. Yüzyıl Felsefesi (Aydınlanma Çağı)",
      "20. Yüzyıl Felsefesi (Fenomenoloji, Hermeneutik, Varoluşçuluk, Yeni Ontoloji)"
    ]],
    ["AYT", "11. Sınıf", "AYT Felsefe Grubu ve Din Kültürü", "Seçmeli Felsefe Grubu & Din Kültürü", [
      "Psikoloji: Temel süreçler, öğrenme-bellek-düşünme, ruh sağlığı",
      "Sosyoloji: Birey ve toplum, toplumsal yapı, değişme, kültür ve kurumlar",
      "Mantık: Klasik mantık (kavram, önerme, çıkarım), mantık-dil ve sembolik mantık",
      "11. Sınıf Din: Dünya ve Ahiret Hayatı & Kur'an'a Göre Hz. Muhammed",
      "11. Sınıf Din: Kur'an'da Kavramlar (hidayet, ihsan, ihlas, takva vb.)",
      "11. Sınıf Din: İnançla İlgili Felsefi Yaklaşımlar (teizm, deizm, ateizm vb.) & Yahudilik-Hristiyanlık"
    ]],

    // ==================== BÖLÜM 3: 12. SINIF (2028 AYT TAMAMLAYICI) ====================
    ["AYT", "12. Sınıf", "AYT Matematik", "12. Sınıf İleri Matematik", [
      "Üstel ve Logaritmik Fonksiyonlar (özellikler, denklem/eşitsizlikler)",
      "Diziler (gerçek sayı dizileri, aritmetik ve geometrik diziler)",
      "Limit ve Süreklilik (sağdan/soldan limit, 0/0 belirsizliği, süreklilik)",
      "Türev (alma kuralları, geometrik yorum, artan-azalan, ekstremum, max-min)",
      "İntegral (belirsiz, değişken değiştirme, Riemann, belirli integral ve alan)",
      "Analitik Geometri: Dönüşümler ve Çemberin Analitiği (doğru-çember durumları)"
    ]],
    ["AYT", "12. Sınıf", "AYT Fizik", "12. Sınıf İleri Fizik", [
      "Çembersel Hareket (merkezcil kuvvet, dönerek öteleme, açısal momentum, Kepler)",
      "Basit Harmonik Hareket (konum-hız-ivme, yay ve basit sarkaç periyotları)",
      "Dalga Mekaniği (kırınım, girişim, Doppler olayı, elektromanyetik dalgalar)",
      "Atom Fiziğine Giriş ve Radyoaktivite (Big Bang, Standart Model, fisyon/füzyon)",
      "Modern Fizik ve Teknolojideki Uygulamaları (görelilik, fotoelektrik, Compton, De Broglie, lazer)"
    ]],
    ["AYT", "12. Sınıf", "AYT Kimya", "12. Sınıf İleri Kimya", [
      "Kimya ve Elektrik (redoks, galvanik piller, Nernst, elektroliz, Faraday, korozyon)",
      "Karbon Kimyasına Giriş (allotroplar, Lewis, hibritleşme sp/sp²/sp³, VSEPR)",
      "Organik Bileşikler (alkan, alken, alkin, aromatik, alkol, eter, aldehit, keton, asit, ester)",
      "Enerji Kaynakları ve Bilimsel Gelişmeler (fosil, yenilenebilir enerji, nanoteknoloji)"
    ]],
    ["AYT", "12. Sınıf", "AYT Biyoloji", "12. Sınıf İleri Biyoloji", [
      "Genden Proteine (DNA/RNA, replikasyon, transkripsiyon, translasyon, biyoteknoloji)",
      "Canlılarda Enerji Dönüşümleri (ileri düzey hücresel solunum ve fotosentez)",
      "Bitki Biyolojisi (dokular, madde taşınması, hormonlar, tropizma/nasti, eşeyli üreme)",
      "Canlılar ve Çevre (yapay seçilim ve varyasyon)"
    ]],
    ["AYT", "12. Sınıf", "AYT Türk Dili ve Edebiyatı", "12. Sınıf Edebiyat", [
      "1950 Sonrası Türk Hikâyesi ve Romanı (modernist, postmodernist, toplumcu)",
      "Cumhuriyet Dönemi Şiiri (1960 ve 1980 sonrası)",
      "Cumhuriyet Dönemi Tiyatrosu (1950 sonrası: epik, absürt, geleneksel)",
      "Deneme ve Söylev (Nutuk)"
    ]],
    ["AYT", "12. Sınıf", "AYT Tarih", "12. Sınıf T.C. İnkılap Tarihi ve Atatürkçülük", [
      "20. Yüzyıl Başlarında Osmanlı ve Dünya (Trablusgarp, Balkan, I. Dünya Savaşı, Mondros)",
      "Millî Mücadele (cemiyetler, kongreler, TBMM, cepheler, Mudanya, Lozan)",
      "Atatürkçülük ve Türk İnkılabı (ilkeler ve siyasi, hukuki, eğitim, ekonomi inkılapları)",
      "İki Savaş Arası Dönemde Türkiye ve Dünya (dış politika, totaliter rejimler)",
      "II. Dünya Savaşı Sürecinde Türkiye ve Dünya (denge politikası)",
      "II. Dünya Savaşı Sonrasında Türkiye ve Dünya (Soğuk Savaş, çok partili hayat, küreselleşme)"
    ]],
    ["AYT", "12. Sınıf", "AYT Coğrafya", "12. Sınıf Coğrafya", [
      "Doğal Sistemler: Ekstrem doğa olayları ve küresel iklim değişimi",
      "Beşerî Sistemler: İşlevsel bölgeler, kalkınma projeleri (GAP, DAP, KOP vb.), ulaşım",
      "Bölgeler ve Ülkeler: Türkiye'nin jeopolitiği, Türk dünyası, sıcak çatışma bölgeleri",
      "Çevre ve Toplum: Doğal çevrenin sınırlılığı, çevre politikaları ve doğal miras"
    ]]
  ];

  const topics = [];
  let idx = 1;
  for (const [exam, grade, subject, unit, items] of raw) {
    for (const name of items) {
      topics.push({
        id: `m28-${idx++}`,
        exam,
        grade,
        subject,
        unit,
        name
      });
    }
  }
  return topics;
})();
