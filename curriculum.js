// 2028 Türkiye Yüzyılı Maarif Modeli TYT (9. ve 10. Sınıf) Tam Müfredat Verisi
window.MAARIF_CURRICULUM = (() => {
  const raw = [
    // 1. Matematik ve Geometri (TYT) - 34 Konu
    ["TYT", "9. Sınıf", "Matematik ve Geometri (TYT)", "9. Sınıf Matematik ve Geometri", [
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
    ["TYT", "10. Sınıf", "Matematik ve Geometri (TYT)", "10. Sınıf Matematik ve Geometri", [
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

    // 2. Türkçe (TYT) - 22 Konu
    ["TYT", "9. Sınıf", "Türkçe (TYT)", "9. Sınıf Türkçe", [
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
    ["TYT", "10. Sınıf", "Türkçe (TYT)", "10. Sınıf Türkçe", [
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

    // 3. Fizik (TYT) - 12 Konu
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

    // 4. Kimya (TYT) - 9 Konu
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

    // 5. Biyoloji (TYT) - 17 Konu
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

    // 6. Tarih (TYT) - 6 Konu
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

    // 7. Coğrafya (TYT) - 14 Konu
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

    // 8. Felsefe (TYT) - 9 Konu
    ["TYT", "10. Sınıf", "Felsefe (TYT)", "10. Sınıf Felsefe", [
      "Felsefenin Doğası",
      "Felsefe, Mantık ve Argümantasyon",
      "Varlık Felsefesi",
      "Bilgi Felsefesi",
      "Ahlak Felsefesi",
      "Estetik ve Sanat Felsefesi",
      "Siyaset Felsefesi",
      "Din Felsefesi",
      "Bilim Felsefesi"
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
