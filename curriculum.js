// 2028 Türkiye Yüzyılı Maarif Modeli YKS (9, 10, 11, 12. Sınıf) Tam Müfredat Verisi
window.MAARIF_CURRICULUM = (() => {
  const raw = [
    // ==================== BÖLÜM 1: TYT (9. VE 10. SINIF — MAARİF MODELİ) ====================
    // 1. Türk Dili ve Edebiyatı / Türkçe (TYT)
    ["TYT", "9. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "9. Sınıf Türkçe & Edebiyat", [
      "Edebiyat ve İletişim",
      "Metin Türleri",
      "Şiir Bilgisi",
      "Hikaye",
      "Gezi",
      "Roman",
      "Türk Edebiyatının Dönemleri",
      "Şiir Bilgisi - Kafiye - Redif",
      "Koşuk - Koşma - Bent ve Kavuştak",
      "Masal",
      "İsim - Sıfat - Tamlamalar"
    ]],
    ["TYT", "10. Sınıf", "Türk Dili ve Edebiyatı (TYT)", "10. Sınıf Türkçe & Edebiyat", [
      "Gazel",
      "Divan Edebiyatı - Nazım Biçimleri",
      "Modern Türk Şiiri",
      "Zamir - Edat, Bağlaç ve Ünlem",
      "Destan - Mesnevi - Fabl",
      "Halk Edebiyatı",
      "Zarf - Fiil",
      "Dede Korkut",
      "Tanzimat",
      "Milli Edebiyat",
      "Fiilimsi"
    ]],

    // 2. Matematik ve Geometri (TYT)
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "9. Sınıf Sayılar, Fonksiyonlar ve Geometri", [
      "Üslü Sayılar",
      "Köklü Sayılar",
      "Sayı Kümeleri",
      "Mutlak Değer",
      "İşlem Özellikleri",
      "Mantık",
      "Cebirsel İfadeler",
      "Doğrusal Fonksiyon",
      "Parçalı Fonksiyon",
      "Mutlak Değer Fonksiyonu",
      "Doğrusal Denklem ve Eşitsizlikler",
      "Mutlak Değerli Denklem ve Eşitsizlikler",
      "Üçgende Açı ve Kenar",
      "Eşlik ve Benzerlik",
      "Algoritma",
      "İstatistik",
      "Olasılık"
    ]],
    ["TYT", "10. Sınıf", "Matematik ve Geometri (TYT)", "10. Sınıf Fonksiyonlar, Geometri, Sayma ve Olasılık", [
      "Dik Üçgende Trigonometrik Oranlar ve Özdeşlikler",
      "Üçgende Yardımcı Elemanlar",
      "Üçgende Alan",
      "Sinüs ve Kosinüs Teoremleri",
      "İstatistiksel Araştırma Süreci",
      "Asal Çarpanlar ve Bölenler",
      "EBOB - EKOK",
      "Bölünebilme",
      "Gerçek Sayılarda Tanımlı Fonksiyonlar",
      "Karesel Fonksiyonlar",
      "Karekök Fonksiyonlar",
      "Rasyonel Fonksiyonlar",
      "Ters Fonksiyonlar",
      "Denklem ve Eşitsizlikler",
      "Sayma Stratejileri",
      "Algoritmik Yapı / Analitik İnceleme",
      "Koşullu Olasılık ve Bayes Teoremi"
    ]],

    // 3. Fizik (TYT)
    ["TYT", "9. Sınıf", "Fizik (TYT)", "9. Sınıf Fizik", [
      "Fizik Bilimine Giriş",
      "Vektörler",
      "Hareket ve Hareket Türleri",
      "Basınç",
      "Isı ve Sıcaklık"
    ]],
    ["TYT", "10. Sınıf", "Fizik (TYT)", "10. Sınıf Fizik", [
      "Sabit Hızlı Hareket",
      "Bir Boyutta Sabit Hızlı Hareket",
      "Serbest Düşme",
      "İki Boyutta Sabit Hızlı Hareket",
      "İş - Enerji ve Güç",
      "Elektrik",
      "Dalgalar"
    ]],

    // 4. Kimya (TYT)
    ["TYT", "9. Sınıf", "Kimya (TYT)", "9. Sınıf Kimya", [
      "Kimya Hayattır",
      "Periyodik Tablo",
      "Etkileşimler",
      "Sürdürülebilirlik (9. Sınıf)"
    ]],
    ["TYT", "10. Sınıf", "Kimya (TYT)", "10. Sınıf Kimya", [
      "Kimyasal Tepkimeler",
      "Mol Kavramı",
      "Gazlar",
      "Çözeltiler",
      "Sürdürülebilirlik (10. Sınıf)"
    ]],

    // 5. Biyoloji (TYT)
    ["TYT", "9. Sınıf", "Biyoloji (TYT)", "9. Sınıf Biyoloji", [
      "Biyoloji Bilimi",
      "Bilim, Bilimsel Yöntem",
      "Canlıların Ortak Özellikleri",
      "Canlıların Sınıflandırılması",
      "Moleküller",
      "Hücre",
      "Hücre Zarından Madde Geçişi"
    ]],
    ["TYT", "10. Sınıf", "Biyoloji (TYT)", "10. Sınıf Biyoloji", [
      "Enerjinin Önemi",
      "Fotosentez - Kemosentez",
      "Sindirim",
      "Hücresel Solunum",
      "Fermantasyon",
      "Ekosistem",
      "Komünite ve Popülasyon",
      "Madde ve Enerji Akışı",
      "Madde Döngüleri",
      "Ekoloji"
    ]],

    // 6. Sosyal Bilimler (TYT)
    ["TYT", "9. Sınıf", "Tarih (TYT)", "9. Sınıf Tarih", [
      "Tarih Bilimi",
      "Eski Çağ Medeniyetleri",
      "Orta Çağ Medeniyetleri"
    ]],
    ["TYT", "10. Sınıf", "Tarih (TYT)", "10. Sınıf Tarih", [
      "Türkistan'dan Türkiye'ye",
      "Beylikten Devlete Osmanlı",
      "Cihan Devleti Osmanlı"
    ]],
    ["TYT", "9. Sınıf", "Coğrafya (TYT)", "9. Sınıf Coğrafya", [
      "Coğrafya Bilimi",
      "Harita Okuryazarlığı",
      "İklim Sistemi",
      "Nüfus Dinamikleri",
      "Ekonomik Faaliyetler",
      "Afetler",
      "Bölgeler, Ülkeler ve Küresel Bağlantılar (9. Sınıf)"
    ]],
    ["TYT", "10. Sınıf", "Coğrafya (TYT)", "10. Sınıf Coğrafya", [
      "Coğrafi Bakış",
      "Mekansal Bilgi Teknolojileri",
      "Doğal Sistemler ve Süreçler",
      "Beşerî Sistemler ve Süreçler",
      "Ekonomik Faaliyetler ve Etkileri",
      "Afetler ve Sürdürülebilir Çevre",
      "Bölgeler, Ülkeler ve Küresel Bağlantılar (10. Sınıf)"
    ]],
    ["TYT", "10. Sınıf", "Felsefe ve Din Kültürü (TYT)", "10. Sınıf Felsefe", [
      "Felsefenin Doğası",
      "Felsefe, Mantık ve Argümantasyon",
      "Varlık Felsefesi",
      "Bilgi Felsefesi",
      "Ahlak Felsefesi",
      "Estetik ve Sanat Felsefesi",
      "Siyaset Felsefesi",
      "Din Felsefesi",
      "Bilim Felsefesi"
    ]],

    // ==================== BÖLÜM 2: AYT — 11. SINIF (MAARİF MODELİ) ====================
    // 1. AYT Matematik (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Matematik", "1. Tema: Nicelikler ve Değişimler", [
      "Trigonometrik Referans Fonksiyonlar",
      "Üstel ve Logaritmik Referans Fonksiyonlar",
      "Fonksiyonlarla Dört İşlem ve Fonksiyonların Bileşkesi"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "2. Tema: Geometrik Şekiller", [
      "Çokgenler",
      "Dörtgenler",
      "Özel Dörtgenler"
    ]],
    ["AYT", "11. Sınıf", "AYT Matematik", "3. Tema: İstatistiksel Araştırma Süreci", [
      "İki Nicel Değişkenin İlişkililiğini İçeren İstatistiksel Problemi Oluşturma",
      "Verileri Toplama ve Analize Hazır Hâle Getirme",
      "Bulgulara Ulaşma ve Bulguları Yorumlama",
      "İstatistiksel Görsel, Özet, Sonuç, Yorum, Çıkarım veya Tahminleri Değerlendirme"
    ]],

    // 2. AYT Fizik (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Fizik", "1. Ünite: Kuvvet ve Hareket", [
      "Newton Hareket Yasaları",
      "Sürtünme Kuvveti",
      "Limit Hız",
      "Çembersel Hareket"
    ]],
    ["AYT", "11. Sınıf", "AYT Fizik", "2. Ünite: Elektrik ve Manyetizma", [
      "Elektriksel Kuvvet ve Elektriksel Alan",
      "Manyetik Alan ve Manyetik Kuvvet",
      "İndüksiyon Akımı",
      "Transformatörler"
    ]],
    ["AYT", "11. Sınıf", "AYT Fizik", "3. Ünite: Madde ve Doğası", [
      "Yarı İletkenlik",
      "Süper İletkenlik"
    ]],
    ["AYT", "11. Sınıf", "AYT Fizik", "4. Ünite: Optik", [
      "Işık Şiddeti, Işık Akısı ve Aydınlanma",
      "Düzlem Aynalar",
      "Küresel Aynalar",
      "Kırılma",
      "Görünür Derinlik",
      "Fiber Optik",
      "Prizmalar"
    ]],

    // 3. AYT Kimya (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Kimya", "1. Tema: Etkileşim", [
      "Kimyasal Tepkimelerde Enerji",
      "Kimyasal Tepkimelerde Hız"
    ]],
    ["AYT", "11. Sınıf", "AYT Kimya", "2. Tema: Çeşitlilik", [
      "Denge",
      "Asit ve Baz Çözeltilerinde Denge",
      "Çözünürlük Dengesi"
    ]],
    ["AYT", "11. Sınıf", "AYT Kimya", "3. Tema: Sürdürülebilirlik", [
      "Nanoteknoloji ve Sürdürülebilirlik"
    ]],

    // 4. AYT Biyoloji (11. Sınıf)
    ["AYT", "11. Sınıf", "AYT Biyoloji", "1. Tema: Tepki", [
      "Bitkilerde Tepki",
      "Bitkilerde Hormonlar ve Tepki",
      "Tropizma (Yönelim), Nasti (Irganım, İrkime)",
      "Hayvanlarda Tepki",
      "Sinir Sistemi",
      "Refleksler",
      "Kemik, Eklem ve Kaslar",
      "Bağışıklık"
    ]],
    ["AYT", "11. Sınıf", "AYT Biyoloji", "2. Tema: Homeostazi", [
      "Homeostazi ve Canlılar İçin Önemi",
      "Endokrin Sistemi",
      "Dolaşım Sistemi",
      "Solunum Sistemi",
      "Boşaltım Sistemi",
      "Homeostazinin Sağlanamadığı Durumlarda Oluşabilecek Sağlık Problemleri",
      "Diabetes Mellitus (Kan Şekeri Dengesi Bozukluğu)",
      "Diabetes İnsipidus (Osmotik Denge Bozukluğu)",
      "Hipertansiyon (Kan Basıncı Dengesi Bozukluğu)",
      "Obezite (Vücut Ağırlığı Dengesi Bozukluğu)"
    ]],

    // ==================== BÖLÜM 3: 12. SINIF (2028 AYT TAMAMLAYICI) ====================
    ["AYT", "12. Sınıf", "AYT Matematik", "12. Sınıf İleri Matematik", [
      "Diziler (gerçek sayı dizileri, aritmetik ve geometrik diziler)",
      "Limit ve Süreklilik (sağdan/soldan limit, 0/0 belirsizliği, süreklilik)",
      "Türev (alma kuralları, geometrik yorum, artan-azalan, ekstremum, max-min)",
      "İntegral (belirsiz, değişken değiştirme, Riemann, belirli integral ve alan)",
      "Analitik Geometri: Doğru ve Çemberin Analitiği"
    ]],
    ["AYT", "12. Sınıf", "AYT Fizik", "12. Sınıf İleri Fizik", [
      "Basit Harmonik Hareket (konum-hız-ivme, yay ve basit sarkaç periyotları)",
      "Dalga Mekaniği (kırınım, girişim, Doppler olayı, elektromanyetik dalgalar)",
      "Atom Fiziğine Giriş ve Radyoaktivite (Big Bang, Standart Model, fisyon/füzyon)",
      "Modern Fizik ve Teknolojideki Uygulamaları (görelilik, fotoelektrik, Compton, De Broglie, lazer)"
    ]],
    ["AYT", "12. Sınıf", "AYT Kimya", "12. Sınıf İleri Kimya", [
      "Kimya ve Elektrik (redoks, galvanik piller, Nernst, elektroliz, Faraday, korozyon)",
      "Karbon Kimyasına Giriş (allotroplar, Lewis, hibritleşme sp/sp²/sp³, VSEPR)",
      "Organik Bileşikler (alkan, alken, alkin, aromatik, alkol, eter, aldehit, keton, asit, ester)",
      "Enerji Kaynakları ve Bilimsel Gelişmeler"
    ]],
    ["AYT", "12. Sınıf", "AYT Biyoloji", "12. Sınıf İleri Biyoloji", [
      "Genden Proteine (DNA/RNA, replikasyon, transkripsiyon, translasyon, biyoteknoloji)",
      "Canlılarda Enerji Dönüşümleri (ileri düzey hücresel solunum ve fotosentez)",
      "Bitki Biyolojisi (dokular, madde taşınması, eşeyli üreme)",
      "Canlılar ve Çevre (yapay seçilim ve varyasyon)"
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
