import type { Thinker } from "@/types/iktisat";

export const thinkers: Thinker[] = [
  {
    id: "ibn-haldun",
    name: "İbn Haldun",
    lifespan: "1332-1406",
    school: "Erken dönem",
    oneLiner:
      "İş bölümünü, arz-talebi ve vergi oranı ile vergi geliri ilişkisini Mukaddime'de tarif etti.",
    contributions: [
      "İş bölümünün üretkenliği artırdığını yazdı",
      "Aşırı vergilemenin geliri düşürdüğünü söyledi; Laffer eğrisinin öncüsü",
      "Devlet ve iktisadi hayat arasındaki ilişkiyi döngüsel bir kuramla açıkladı",
    ],
    quote: {
      text: "Hanedanın başlangıcında vergilendirme küçük değerlendirmelerle büyük gelir sağlar.",
      source: "Mukaddime, 1377",
    },
    lessonId: "antik-ve-ortacag",
  },
  {
    id: "quesnay",
    name: "François Quesnay",
    lifespan: "1694-1774",
    school: "Fizyokrasi",
    oneLiner: "Ekonomiyi bir akım sistemi olarak modelleyen ilk tabloyu çizdi.",
    contributions: [
      "Tableau Économique (1758) ile sınıflar arası gelir akımlarını gösterdi",
      "Doğal düzen ve laissez-faire fikrini savundu",
      "Tarımı tek net artık üreten sektör saydı",
    ],
    lessonId: "merkantilizm-ve-fizyokratlar",
  },
  {
    id: "adam-smith",
    name: "Adam Smith",
    lifespan: "1723-1790",
    school: "Klasik",
    oneLiner:
      "İktisadı ayrı bir disiplin olarak kuran Milletlerin Zenginliği'nin yazarı.",
    contributions: [
      "Zenginliği altın stoku değil üretim olarak tanımladı",
      "İş bölümü ve pazar büyüklüğü ilişkisini kurdu",
      "Rekabet koşullarında bireysel çıkarın toplumsal yarar üretebileceğini gösterdi",
      "Ahlaki Duygular Kuramı ile davranışın toplumsal boyutunu inceledi",
    ],
    quote: {
      text: "Akşam yemeğimizi kasabın hayırseverliğinden değil, kendi çıkarını gözetmesinden bekleriz.",
      source: "Milletlerin Zenginliği, 1776",
    },
    lessonId: "adam-smith",
  },
  {
    id: "malthus",
    name: "Thomas Robert Malthus",
    lifespan: "1766-1834",
    school: "Klasik",
    oneLiner: "Nüfus ve kaynak sınırı tartışmasını iktisadın gündemine soktu.",
    contributions: [
      "Nüfusun gıdadan hızlı artacağını öne sürdü (1798)",
      "Kaynak sınırları ve sürdürülebilirlik tartışmasının atası",
      "Darwin'in doğal seçilim fikrini doğrudan etkiledi",
    ],
    lessonId: "klasik-okul",
  },
  {
    id: "ricardo",
    name: "David Ricardo",
    lifespan: "1772-1823",
    school: "Klasik",
    oneLiner:
      "Karşılaştırmalı üstünlük ve rant kuramıyla soyut iktisadi analizin kurucusu.",
    contributions: [
      "Karşılaştırmalı üstünlük kuramı (1817)",
      "Diferansiyel rant kuramı",
      "Tahıl Yasaları'na karşı serbest ticaret savunusu",
    ],
    lessonId: "klasik-okul",
  },
  {
    id: "mill",
    name: "John Stuart Mill",
    lifespan: "1806-1873",
    school: "Klasik",
    oneLiner:
      "Üretimin yasalarıyla bölüşümün kurumlarını ayırarak reformist liberalizmin yolunu açtı.",
    contributions: [
      "Ekonomi Politiğin İlkeleri (1848) yarım yüzyıl standart ders kitabı oldu",
      "Bölüşümün değiştirilebilir olduğunu savundu",
      "Kadın-erkek eşitliğini ve durağan durum ekonomisini savundu",
    ],
    lessonId: "klasik-okul",
  },
  {
    id: "marx",
    name: "Karl Marx",
    lifespan: "1818-1883",
    school: "Eleştirel gelenek",
    oneLiner:
      "Kapitalizmi kendi araçlarıyla çözümleyip bölüşüm ve kriz sorusunu merkeze koydu.",
    contributions: [
      "Artı değer ve sömürü çözümlemesi",
      "Sermaye yoğunlaşması ve kriz kuramı",
      "Yabancılaşma kavramı",
    ],
    lessonId: "marx",
  },
  {
    id: "menger",
    name: "Carl Menger",
    lifespan: "1840-1921",
    school: "Avusturya",
    oneLiner:
      "Öznel değer kuramının kurucularından; Avusturya Okulu'nu başlattı.",
    contributions: [
      "Marjinal fayda kuramını bağımsız olarak geliştirdi (1871)",
      "Paranın kendiliğinden ortaya çıkışını açıkladı",
      "Kurumların planlanmadan oluşabileceğini savundu",
    ],
    lessonId: "marjinalist-devrim",
  },
  {
    id: "walras",
    name: "Léon Walras",
    lifespan: "1834-1910",
    school: "Neoklasik",
    oneLiner:
      "Tüm piyasaların eşanlı dengesini modelleyen genel denge kuramının kurucusu.",
    contributions: [
      "Genel denge sistemi (1874)",
      "İktisadın matematikselleşmesinde belirleyici rol",
      "Piyasaların karşılıklı bağımlılığını formelleştirdi",
    ],
    lessonId: "marjinalist-devrim",
  },
  {
    id: "marshall",
    name: "Alfred Marshall",
    lifespan: "1842-1924",
    school: "Neoklasik",
    oneLiner: "Arz ve talebi bir makasın iki ağzı olarak birleştirdi.",
    contributions: [
      "İktisadın İlkeleri (1890) ile kısmi denge yöntemi",
      "Esneklik, tüketici rantı ve kısa/uzun dönem ayrımı",
      "Modern arz-talep grafiğinin bugünkü biçimi",
    ],
    lessonId: "marjinalist-devrim",
  },
  {
    id: "schumpeter",
    name: "Joseph Schumpeter",
    lifespan: "1883-1950",
    school: "Avusturya kökenli",
    oneLiner:
      "Kapitalizmin motorunun fiyat rekabeti değil yenilik olduğunu savundu.",
    contributions: [
      "Yaratıcı yıkım kavramı",
      "Girişimciyi büyümenin merkezine koydu",
      "İktisadi Analiz Tarihi ile disiplinin kendi tarihini yazdı",
    ],
    lessonId: "avusturya-okulu",
  },
  {
    id: "mises",
    name: "Ludwig von Mises",
    lifespan: "1881-1973",
    school: "Avusturya",
    oneLiner:
      "Sosyalizmde iktisadi hesaplamanın imkânsızlığı tezini ortaya attı.",
    contributions: [
      "1920 tarihli iktisadi hesaplama makalesi",
      "Praksiyoloji: insan eyleminden yola çıkan yöntem",
      "Para ve kredi kuramı",
    ],
    lessonId: "avusturya-okulu",
  },
  {
    id: "hayek",
    name: "Friedrich A. Hayek",
    lifespan: "1899-1992",
    school: "Avusturya",
    oneLiner:
      "Fiyat sistemini bir bilgi aktarım mekanizması olarak yeniden tanımladı.",
    contributions: [
      "Toplumda Bilginin Kullanımı (1945)",
      "Kendiliğinden düzen kavramı",
      "1974 Nobel İktisat Ödülü",
    ],
    quote: {
      text: "Fiyat sistemi, insanlığın anlamadan kullanmayı öğrendiği bir tür makinedir.",
      source: "1945",
    },
    lessonId: "avusturya-okulu",
  },
  {
    id: "keynes",
    name: "John Maynard Keynes",
    lifespan: "1883-1946",
    school: "Keynesyen",
    oneLiner:
      "Makroiktisadı kurdu; talep yetersizliğinin kalıcı olabileceğini gösterdi.",
    contributions: [
      "Genel Teori (1936): etkin talep, çarpan, likidite tercihi",
      "Say Yasası'nın reddi",
      "Bretton Woods düzeninin mimarlarından",
    ],
    quote: {
      text: "Uzun vadede hepimiz ölmüş oluruz.",
      source: "A Tract on Monetary Reform, 1923",
    },
    lessonId: "keynes-ve-buyuk-buhran",
  },
  {
    id: "samuelson",
    name: "Paul Samuelson",
    lifespan: "1915-2009",
    school: "Neoklasik sentez",
    oneLiner:
      "Keynesyen makro ile neoklasik mikroyu birleştirdi ve iktisadı matematikselleştirdi.",
    contributions: [
      "Foundations of Economic Analysis (1947)",
      "1948 tarihli ders kitabıyla kuşaklar yetiştirdi",
      "1970'te Nobel alan ilk Amerikalı iktisatçı",
    ],
    lessonId: "savas-sonrasi-duzen",
  },
  {
    id: "friedman",
    name: "Milton Friedman",
    lifespan: "1912-2006",
    school: "Monetarizm",
    oneLiner:
      "Enflasyonun parasal bir olgu olduğunu savundu, kural temelli politikayı önerdi.",
    contributions: [
      "ABD Para Tarihi (1963, Anna Schwartz ile)",
      "Doğal işsizlik oranı ve beklentilerle güçlendirilmiş Phillips eğrisi",
      "Sürekli gelir hipotezi; 1976 Nobel",
    ],
    lessonId: "monetarizm-ve-beklentiler",
  },
  {
    id: "lucas",
    name: "Robert Lucas",
    lifespan: "1937-2023",
    school: "Yeni klasik",
    oneLiner: "Rasyonel beklentileri makro modellerin merkezine taşıdı.",
    contributions: [
      "Lucas eleştirisi (1976)",
      "Rasyonel beklentiler devrimi",
      "1995 Nobel Ödülü",
    ],
    lessonId: "monetarizm-ve-beklentiler",
  },
  {
    id: "coase",
    name: "Ronald Coase",
    lifespan: "1910-2013",
    school: "Kurumsal",
    oneLiner: "İşlem maliyeti kavramıyla firmanın ve hukukun iktisadını kurdu.",
    contributions: [
      "Firmanın Doğası (1937)",
      "Sosyal Maliyet Sorunu (1960) ve Coase teoremi",
      "1991 Nobel Ödülü",
    ],
    lessonId: "kurumlar-kalkinma-davranis",
  },
  {
    id: "ostrom",
    name: "Elinor Ostrom",
    lifespan: "1933-2012",
    school: "Kurumsal",
    oneLiner:
      "Ortak kaynakların topluluk kurallarıyla sürdürülebilir yönetilebildiğini gösterdi.",
    contributions: [
      "Governing the Commons (1990)",
      "Müştereklerin trajedisinin kaçınılmaz olmadığını kanıtladı",
      "Nobel alan ilk kadın iktisatçı (2009)",
    ],
    lessonId: "piyasa-basarisizliklari",
  },
  {
    id: "sen",
    name: "Amartya Sen",
    lifespan: "1933-",
    school: "Kalkınma",
    oneLiner:
      "Kalkınmayı gelirle değil, insanların yapabilirlikleriyle tanımladı.",
    contributions: [
      "Yapabilirlik yaklaşımı",
      "Kıtlıkların üretim değil hak yoksunluğu sorunu olduğu tezi",
      "İnsani Gelişme Endeksi'nin kuramsal temeli; 1998 Nobel",
    ],
    lessonId: "kurumlar-kalkinma-davranis",
  },
  {
    id: "kahneman",
    name: "Daniel Kahneman",
    lifespan: "1934-2024",
    school: "Davranışsal",
    oneLiner: "Psikolojiyi iktisada taşıyıp rasyonellik varsayımını sınadı.",
    contributions: [
      "Beklenti teorisi (1979, Amos Tversky ile)",
      "Kayıptan kaçınma ve çerçeveleme etkisi",
      "2002 Nobel Ödülü",
    ],
    lessonId: "davranissal-iktisat-temelleri",
  },
  {
    id: "thaler",
    name: "Richard Thaler",
    lifespan: "1945-",
    school: "Davranışsal",
    oneLiner: "Davranışsal bulguları kamu politikası araçlarına dönüştürdü.",
    contributions: [
      "Zihinsel muhasebe ve sahiplik etkisi",
      "Dürtme (nudge) yaklaşımı ve otomatik katılım",
      "2017 Nobel Ödülü",
    ],
    lessonId: "davranissal-iktisat-temelleri",
  },
  {
    id: "solow",
    name: "Robert Solow",
    lifespan: "1924-2023",
    school: "Büyüme",
    oneLiner:
      "Büyümenin asıl kaynağının teknolojik ilerleme olduğunu modelledi.",
    contributions: [
      "Solow büyüme modeli (1956)",
      "Büyüme muhasebesi ve Solow artığı",
      "1987 Nobel Ödülü",
    ],
    lessonId: "buyume-ve-verimlilik",
  },
  {
    id: "romer",
    name: "Paul Romer",
    lifespan: "1955-",
    school: "İçsel büyüme",
    oneLiner:
      "Fikirlerin rakip olmayan doğasını büyüme kuramının merkezine koydu.",
    contributions: [
      "İçsel büyüme kuramı (1986, 1990)",
      "Ar-Ge ve fikir üretiminin modellenmesi",
      "2018 Nobel Ödülü",
    ],
    lessonId: "buyume-ve-verimlilik",
  },
];

export function getThinker(id: string): Thinker | undefined {
  return thinkers.find((thinker) => thinker.id === id);
}
