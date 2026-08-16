import type { Lesson } from "@/types/iktisat";

export const tarihLessons: Lesson[] = [
  {
    id: "antik-ve-ortacag",
    moduleId: "tarih",
    order: 1,
    title: "Antik dünyadan Ortaçağa",
    subtitle: "İktisat bir bilim olmadan önce ahlakın bir dalıydı.",
    minutes: 8,
    keyTerms: [
      "oikonomia",
      "adil fiyat",
      "faiz yasağı",
      "asabiyet",
      "Laffer'in atası",
    ],
    sections: [
      {
        kind: "text",
        body: "İktisat sözcüğünün kökeni Yunanca oikonomia'dır: ev (oikos) yönetimi (nomos). Aristoteles, ev ve şehir yönetimi için gerekli edinme sanatını meşru sayarken, sınırsız zenginlik biriktirmeyi (khrematistike) ve faizi doğaya aykırı buldu. Bu ayrım, sonraki iki bin yıl boyunca Avrupa düşüncesinde iktisadi faaliyetin ahlaki sınırlarını belirledi.",
      },
      {
        kind: "text",
        title: "Skolastikler ve adil fiyat",
        body: "Ortaçağ Avrupa'sında Thomas Aquinas ve skolastik düşünürler 'adil fiyat' ve faiz yasağı üzerine yoğunlaştı. Zamanla bu katı çerçeve esnedi: 16. yüzyılda Salamanca Okulu düşünürleri, adil fiyatın soyut bir maliyet hesabı değil, alıcı ve satıcıların ortak değerlendirmesiyle oluşan piyasa fiyatı olduğunu savundular. Ayrıca Yeni Dünya gümüşünün İspanya'ya akışıyla fiyatların yükselmesini gözlemleyerek paranın miktarıyla fiyatlar arasındaki ilişkiyi erken biçimde tarif ettiler.",
      },
      {
        kind: "text",
        title: "İbn Haldun",
        body: "1377'de yazdığı Mukaddime ile İbn Haldun, iktisadi çözümlemenin en özgün erken örneklerinden birini verdi. İş bölümünün üretkenliği artırdığını, değerin emekten doğduğunu, arz ve talebin fiyatı belirlediğini ve nüfus yoğunluğunun refahı yükselttiğini yazdı. Vergiler üzerine tespiti özellikle çarpıcıdır: düşük vergi oranlarının üretimi teşvik ederek toplam vergi gelirini artırabileceğini, aşırı vergilemenin ise üretimi ve dolayısıyla geliri çökerteceğini söyledi. Bu, 20. yüzyılda Laffer eğrisi adıyla anılacak fikrin altı yüzyıl öncesinden ifadesidir.",
      },
      {
        kind: "quote",
        text: "Hanedanın başlangıcında vergilendirme, küçük değerlendirmelerle büyük gelir sağlar; sonunda ise büyük değerlendirmelerle küçük gelir sağlar.",
        source: "İbn Haldun, Mukaddime, 1377",
      },
      {
        kind: "text",
        title: "Neden bilim değildi?",
        body: "Bu dönem düşünürleri keskin gözlemler yaptı, ama iktisadı özerk bir inceleme alanı olarak kurmadılar. Ekonomiyi kendi yasaları olan bir sistem olarak görme fikri, ticaretin genişlediği, ulus devletlerin oluştuğu ve verinin toplanmaya başladığı 17-18. yüzyıllarda ortaya çıkacaktır.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt:
          "İbn Haldun'un vergilerle ilgili tespiti hangi modern fikrin öncüsüdür?",
        options: [
          "Karşılaştırmalı üstünlük",
          "Laffer eğrisi",
          "Phillips eğrisi",
          "Miktar teorisi",
        ],
        answerIndex: 1,
        explanation:
          "Aşırı vergi oranlarının vergi tabanını daraltarak geliri düşürebileceği fikri, Laffer eğrisinin özüdür.",
      },
      {
        id: "q2",
        prompt: "Salamanca Okulu'nun adil fiyat konusundaki katkısı nedir?",
        options: [
          "Fiyatın devletçe belirlenmesi gerektiğini savunmaları",
          "Adil fiyatı, tarafların ortak değerlendirmesiyle oluşan piyasa fiyatı olarak tanımlamaları",
          "Faizi tümüyle serbest bırakmaları",
          "Değerin yalnızca emekten geldiğini söylemeleri",
        ],
        answerIndex: 1,
        explanation:
          "Skolastik geleneği piyasa gözlemiyle yumuşattılar ve fiyatın öznel değerlendirmelerden doğduğunu vurguladılar.",
      },
      {
        id: "q3",
        prompt: "Aristoteles'in khrematistike ile eleştirdiği şey neydi?",
        options: [
          "Tarımsal üretim",
          "Ev yönetimi",
          "Sınırsız zenginlik biriktirme ve faiz",
          "Uluslararası ticaret",
        ],
        answerIndex: 2,
        explanation:
          "Aristoteles ihtiyaç için edinmeyi meşru sayıp sınırsız birikimi ve paradan para kazanmayı doğaya aykırı buldu.",
      },
    ],
  },
  {
    id: "merkantilizm-ve-fizyokratlar",
    moduleId: "tarih",
    order: 2,
    title: "Merkantilizm ve Fizyokratlar",
    subtitle: "Zenginlik altın mıdır, toprak mıdır?",
    minutes: 8,
    keyTerms: [
      "merkantilizm",
      "ticaret fazlası",
      "fizyokrasi",
      "tableau économique",
      "laissez-faire",
    ],
    sections: [
      {
        kind: "text",
        body: "16-18. yüzyıllarda Avrupa devletlerine yön veren merkantilist düşünce, bir ülkenin zenginliğini biriktirdiği değerli maden miktarıyla ölçüyordu. Sonuç, ihracatı teşvik eden, ithalatı gümrüklerle kısan, sömürgeleri hammadde kaynağı ve kapalı pazar olarak gören bir politika demetiydi. Bunun arkasında sabit bir dünya serveti varsayımı vardı: bir ülkenin kazancı diğerinin kaybıydı.",
      },
      {
        kind: "list",
        title: "Merkantilizmin araçları",
        items: [
          "Yüksek gümrük tarifeleri ve ithalat yasakları.",
          "İhracat primleri ve tekel imtiyazları verilen ticaret şirketleri.",
          "Denizcilik yasalarıyla taşımacılığın millileştirilmesi.",
          "Sömürgelerin yalnızca ana ülkeyle ticarete zorlanması.",
        ],
      },
      {
        kind: "text",
        title: "Fizyokratlar: ilk sistem",
        body: "18. yüzyıl Fransa'sında François Quesnay ve çevresi, zenginliğin altında değil üretimde olduğunu savundu. Onlara göre yalnızca tarım net bir artık üretiyordu; sanayi ve ticaret bu artığı dönüştürüyordu. Quesnay'nin 1758 tarihli Tableau Économique'i, sınıflar arasındaki gelir akımlarını gösteren ilk sistematik ekonomi modeli sayılır ve modern girdi-çıktı analizinin uzak atasıdır.",
      },
      {
        kind: "text",
        title: "Laissez-faire'in doğuşu",
        body: "Fizyokratlar doğal bir düzen fikrine inanıyordu: ekonominin kendi yasaları vardır ve devlet müdahalesi bu düzeni bozar. 'Laissez faire, laissez passer' sloganı bu çevrede yaygınlaştı. Tarımın tek üretken sektör olduğu tezi yanlış çıktı, ama ekonominin kendi kendini düzenleyen bir sistem olduğu fikri Adam Smith'i doğrudan etkiledi; Smith Fransa'da Quesnay ile tanışmış ve Milletlerin Zenginliği'ni ona ithaf etmeyi düşünmüştü.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Merkantilizmin temel varsayımı neydi?",
        options: [
          "Dünya serveti sabittir, ticaret sıfır toplamlıdır",
          "Ticaret her iki tarafı da zenginleştirir",
          "Zenginlik yalnızca tarımdan gelir",
          "Fiyatlar arz ve talebe göre oluşur",
        ],
        answerIndex: 0,
        explanation:
          "Bu varsayım, ihracat fazlasıyla altın biriktirmeyi ve komşuyu zayıflatmayı politika hedefi hâline getiriyordu.",
      },
      {
        id: "q2",
        prompt: "Tableau Économique neyi gösterir?",
        options: [
          "Döviz kurlarının seyrini",
          "Sınıflar arasındaki gelir ve ürün akımlarını",
          "Enflasyon oranını",
          "Nüfus artışını",
        ],
        answerIndex: 1,
        explanation:
          "Quesnay'nin tablosu ekonomiyi birbirini besleyen akımlar sistemi olarak modelleyen ilk çalışmadır.",
      },
      {
        id: "q3",
        prompt: "Fizyokratlara göre net artığı hangi sektör üretir?",
        options: ["Sanayi", "Ticaret", "Tarım", "Bankacılık"],
        answerIndex: 2,
        explanation:
          "Yalnızca toprağın doğa yardımıyla harcanandan fazlasını ürettiğini savundular; bu tez sonradan reddedildi.",
      },
    ],
  },
  {
    id: "adam-smith",
    moduleId: "tarih",
    order: 3,
    title: "Adam Smith ve iktisadın kuruluşu",
    subtitle: "1776: bir kitabın bir disiplini başlatması.",
    minutes: 9,
    keyTerms: [
      "görünmez el",
      "iş bölümü",
      "Ahlaki Duygular Kuramı",
      "doğal fiyat",
    ],
    sections: [
      {
        kind: "text",
        body: "Adam Smith 1776'da Milletlerin Zenginliğinin Doğası ve Nedenleri Üzerine Bir İnceleme'yi yayımladığında, dağınık gözlemleri tutarlı bir sistemde birleştirdi. Kitabın ilk cümlelerinde zenginliğin altın stoku değil, kişi başına üretilen mal ve hizmet olduğunu söyler. Bu tanım değişikliği tek başına merkantilizmi temelinden sarsar.",
      },
      {
        kind: "text",
        title: "İş bölümü ve pazar büyüklüğü",
        body: "Smith kitaba ünlü toplu iğne fabrikası örneğiyle başlar: tek başına çalışan bir işçi günde belki yirmi iğne yaparken, on sekiz ayrı işleme bölünmüş bir atölyede kişi başına binlerce iğne düşer. Ancak iş bölümü pazarın büyüklüğüyle sınırlıdır; bu yüzden ticaretin serbestleşmesi ve ulaşımın ucuzlaması verimliliği artıran temel etkenlerdir.",
      },
      {
        kind: "quote",
        text: "Akşam yemeğimizi kasabın, biracının ya da fırıncının hayırseverliğinden değil, kendi çıkarlarını gözetmelerinden bekleriz.",
        source: "Adam Smith, Milletlerin Zenginliği, 1776",
      },
      {
        kind: "text",
        title: "Görünmez el yanlış anlaşılıyor",
        body: "'Görünmez el' ifadesi Milletlerin Zenginliği'nde yalnızca bir kez geçer. Smith, bireysel çıkar arayışının rekabet koşullarında toplumsal yarar üretebileceğini söyler; ama bunu koşulsuz bir yasa olarak değil, belirli kurumsal koşullara bağlı bir eğilim olarak sunar. Aynı kitapta tüccarların gizli anlaşma eğilimini, tekelleri ve işverenlerin işçiler karşısındaki pazarlık üstünlüğünü sert biçimde eleştirir. Devlete savunma, adalet, eğitim ve altyapı gibi görevler yükler.",
      },
      {
        kind: "text",
        title: "Ahlak filozofu Smith",
        body: "Smith'in 1759 tarihli ilk kitabı Ahlaki Duygular Kuramı, insan davranışını sempati ve 'tarafsız gözlemci' kavramları üzerinden açıklar. Uzun süre iki kitap arasında çelişki olduğu düşünüldü. Bugünkü yaygın yorum, Smith'in insanı hem kendi çıkarını gözeten hem de toplumsal onay arayan bütünlüklü bir varlık olarak gördüğüdür. Davranışsal iktisadın ilgi alanlarının birçoğu bu ilk kitapta zaten mevcuttur.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Smith'e göre iş bölümünün sınırı nedir?",
        options: [
          "Sermaye miktarı",
          "Pazarın büyüklüğü",
          "Nüfusun eğitimi",
          "Devletin izni",
        ],
        answerIndex: 1,
        explanation:
          "Uzmanlaşmanın karşılığını bulabilmesi için yeterince geniş bir pazar gerekir; bu yüzden ticaret verimliliği artırır.",
      },
      {
        id: "q2",
        prompt: "Smith'in devlete biçtiği rol için hangisi doğrudur?",
        options: [
          "Devletin hiçbir işlevi olmamalıdır",
          "Devlet tüm fiyatları belirlemelidir",
          "Savunma, adalet, eğitim ve altyapı gibi alanlarda görev üstlenmelidir",
          "Devlet dış ticareti tekeline almalıdır",
        ],
        answerIndex: 2,
        explanation:
          "Smith saf bir devletsizlik savunucusu değildi; kamusal görevleri açıkça sıraladı.",
      },
      {
        id: "q3",
        prompt: "Smith zenginliği neyle ölçmeyi önerdi?",
        options: [
          "Altın ve gümüş stokuyla",
          "Ordu büyüklüğüyle",
          "Üretilen mal ve hizmet miktarıyla",
          "Sömürge sayısıyla",
        ],
        answerIndex: 2,
        explanation:
          "Bu tanım, merkantilist altın biriktirme hedefini geçersiz kılan temel kaymadır.",
      },
    ],
  },
  {
    id: "klasik-okul",
    moduleId: "tarih",
    order: 4,
    title: "Ricardo, Malthus ve Mill",
    subtitle: "Klasik sistemin olgunlaşması ve karamsar bilim.",
    minutes: 9,
    keyTerms: [
      "rant kuramı",
      "karşılaştırmalı üstünlük",
      "nüfus kuramı",
      "emek-değer kuramı",
    ],
    sections: [
      {
        kind: "text",
        body: "Smith'ten sonraki kuşak, iktisadı daha soyut ve mantıksal bir yapıya kavuşturdu. David Ricardo, 1817'de yayımlanan Ekonomi Politiğin ve Vergilendirmenin İlkeleri ile bugün hâlâ kullanılan iki büyük fikri verdi: rant kuramı ve karşılaştırmalı üstünlük. Rant kuramına göre toprağın getirisi verimlilik farkından doğar ve fiyatın nedeni değil sonucudur; tahıl pahalı olduğu için verimsiz topraklar ekilir, verimsiz topraklar ekildiği için rant yükselir.",
      },
      {
        kind: "text",
        title: "Tahıl Yasaları tartışması",
        body: "Ricardo'nun kuramı soyut bir egzersiz değildi. İngiltere'de tahıl ithalatını kısıtlayan Tahıl Yasaları, toprak sahiplerinin rantını yükseltirken sanayi ücretlerini ve kârı baskılıyordu. Ricardo bu yasaların kaldırılmasını savundu; yasalar 1846'da kaldırıldı. Bu, iktisadi kuramın somut bir politika mücadelesini biçimlendirdiği ilk büyük örnektir.",
      },
      {
        kind: "text",
        title: "Malthus ve karamsar bilim",
        body: "Thomas Malthus 1798'de nüfusun geometrik, gıda üretiminin aritmetik arttığını ve bu nedenle yaşam standardının geçim düzeyine geri döneceğini savundu. Öngörüsü sanayi devrimi ve tarımsal teknolojiyle doğrulanmadı; verimlilik nüfustan hızlı arttı. Yine de Malthus, kaynak sınırlarını iktisadın gündemine sokan ilk isim oldu ve Darwin'i doğrudan etkiledi. İktisada 'karamsar bilim' denmesinin kökeni de bu dönemdir.",
      },
      {
        kind: "text",
        title: "John Stuart Mill: köprü",
        body: "Mill'in 1848 tarihli Ekonomi Politiğin İlkeleri, yaklaşık yarım yüzyıl boyunca standart ders kitabı oldu. Mill önemli bir ayrım yaptı: üretimin yasaları teknik ve doğaldır, ama bölüşüm bir kurumlar ve tercihler meselesidir, yani değiştirilebilir. Bu ayrım, piyasa mekanizmasını savunurken yeniden dağıtımı ve sosyal reformu meşru gören liberal geleneğin kapısını açtı. Mill ayrıca kadınların eşitliğini ve durağan durum ekonomisinde yaşam kalitesini savunarak çağının ötesine geçti.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Ricardo'nun rant kuramına göre ilişki hangi yöndedir?",
        options: [
          "Rant yüksek olduğu için tahıl pahalıdır",
          "Tahıl pahalı olduğu için rant yüksektir",
          "Rant ile fiyat arasında ilişki yoktur",
          "Rantı devlet belirler",
        ],
        answerIndex: 1,
        explanation:
          "Ricardo'ya göre rant, fiyatın nedeni değil sonucudur; verimsiz topraklar ekilmeye başlayınca ortaya çıkar.",
      },
      {
        id: "q2",
        prompt: "Malthus'un öngörüsü neden gerçekleşmedi?",
        options: [
          "Nüfus hiç artmadığı için",
          "Tarımsal ve sınai verimlilik nüfustan hızlı arttığı için",
          "Devletler gıda ithalatını yasakladığı için",
          "Ücretler düştüğü için",
        ],
        answerIndex: 1,
        explanation:
          "Teknolojik ilerleme ve tarımsal devrim, gıda üretimini Malthus'un varsaydığı aritmetik sınırın çok üstüne çıkardı.",
      },
      {
        id: "q3",
        prompt: "Mill'in üretim ve bölüşüm ayrımı neyi savunur?",
        options: [
          "İkisi de değiştirilemez doğa yasalarıdır",
          "Üretim yasaları teknik, bölüşüm ise kurumsal ve değiştirilebilirdir",
          "Bölüşüm doğa yasasıdır, üretim tercihtir",
          "İkisi de tamamen devlete bağlıdır",
        ],
        answerIndex: 1,
        explanation:
          "Bu ayrım, piyasayı reddetmeden yeniden bölüşüm politikalarını savunmanın kuramsal zeminini kurdu.",
      },
    ],
  },
  {
    id: "marx",
    moduleId: "tarih",
    order: 5,
    title: "Marx ve eleştirel gelenek",
    subtitle: "Kapitalizmin içeriden çözümlenmesi.",
    minutes: 9,
    keyTerms: [
      "artı değer",
      "sermaye birikimi",
      "yabancılaşma",
      "kâr oranının düşme eğilimi",
    ],
    sections: [
      {
        kind: "text",
        body: "Karl Marx, klasik iktisadın araçlarını, özellikle emek-değer kuramını devraldı ve onları kapitalizmi eleştirmek için kullandı. Kapital'in birinci cildi 1867'de yayımlandı. Marx'a göre işçi, emek gücünü yeniden üretim maliyeti kadar bir ücretle satar; ama çalıştığı sürede bu değerden fazlasını üretir. Aradaki fark, artı değerdir ve kârın kaynağıdır.",
      },
      {
        kind: "list",
        title: "Marx'ın ana tezleri",
        items: [
          "Kapitalizm dinamik ve devrimci bir sistemdir; üretici güçleri tarihte görülmemiş hızda geliştirir.",
          "Rekabet sermayeyi yoğunlaştırır ve merkezileştirir.",
          "Sermaye yoğunluğu arttıkça kâr oranı düşme eğilimi gösterir.",
          "Krizler sistemin arızası değil, işleyişinin düzenli bir parçasıdır.",
          "İşçi, ürününe, sürece ve kendine yabancılaşır.",
        ],
      },
      {
        kind: "text",
        title: "Eleştiriler",
        body: "Marjinalist devrimden sonra emek-değer kuramı ana akım iktisatta terk edildi: değerin emek zamanıyla değil, son birimin faydasıyla belirlendiği gösterildi. Marx'ın kâr oranının düşme eğilimi tezi ve devrim öngörüsü de tarihsel olarak doğrulanmadı; sanayi ülkelerinde reel ücretler yükseldi. Böhm-Bawerk'in 19. yüzyıl sonundaki eleştirisi, Kapital'in birinci ve üçüncü ciltleri arasındaki değer-fiyat dönüşümü sorununa odaklanır ve hâlâ tartışılır.",
      },
      {
        kind: "text",
        title: "Kalıcı miras",
        body: "Marx'ın kuramsal aygıtı ana akımın dışında kalsa da, sorduğu sorular iktisadın gündeminden hiç çıkmadı: sermaye ile emek arasında gelirin nasıl bölüşüldüğü, teknolojinin işi nasıl dönüştürdüğü, finansal krizlerin neden tekrarladığı ve gücün piyasadaki rolü. 2008 krizinden sonra bu sorular yeniden merkeze geldi; Thomas Piketty'nin 2013 tarihli Yirmi Birinci Yüzyılda Kapital çalışması, farklı bir yöntemle de olsa aynı bölüşüm sorusunu veri temelli biçimde yeniden sordu.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Marx'a göre kârın kaynağı nedir?",
        options: [
          "Malın kıtlığı",
          "Emek gücünün değeri ile ürettiği değer arasındaki fark",
          "Girişimcinin riski",
          "Faiz oranı",
        ],
        answerIndex: 1,
        explanation:
          "Bu farka artı değer denir ve Marx'ın sömürü analizinin merkezindedir.",
      },
      {
        id: "q2",
        prompt: "Emek-değer kuramı ana akım iktisatta neden terk edildi?",
        options: [
          "Matematiksel olarak ifade edilemediği için",
          "Değerin marjinal faydayla açıklanmasının daha tutarlı bulunması nedeniyle",
          "Marx siyasi olduğu için",
          "Veri bulunamadığı için",
        ],
        answerIndex: 1,
        explanation:
          "1870'lerin marjinalist devrimi, değeri üretim maliyetiyle değil son birimin faydasıyla açıkladı.",
      },
      {
        id: "q3",
        prompt: "Marx kapitalizmin üretici gücünü nasıl değerlendirdi?",
        options: [
          "Durgun ve verimsiz buldu",
          "Tarihte görülmemiş ölçüde dinamik ve devrimci buldu",
          "Tarımdan geri saydı",
          "Hiç değerlendirmedi",
        ],
        answerIndex: 1,
        explanation:
          "Komünist Manifesto'da burjuvazinin üretici güçleri muazzam biçimde geliştirdiğini açıkça yazar; eleştirisi bölüşüm ve kriz üzerinedir.",
      },
    ],
  },
  {
    id: "marjinalist-devrim",
    moduleId: "tarih",
    order: 6,
    title: "Marjinalist devrim ve neoklasik iktisat",
    subtitle: "1870'ler: değer sorusunun yeniden yanıtlanması.",
    minutes: 8,
    keyTerms: [
      "marjinal fayda",
      "genel denge",
      "Marshall makası",
      "ceteris paribus",
    ],
    sections: [
      {
        kind: "text",
        body: "1871-1874 arasında birbirinden bağımsız üç isim, William Stanley Jevons, Carl Menger ve Léon Walras, aynı fikri ortaya koydu: bir malın değeri, içerdiği emekten değil, tüketicinin son birime atfettiği öznel faydadan gelir. Bu, değer paradoksunu çözdü ve iktisadın odağını üretim maliyetinden bireysel karara kaydırdı.",
      },
      {
        kind: "list",
        title: "Üç farklı yol",
        items: [
          "Jevons: matematiksel, fayda hesabına dayalı bir iktisat önerdi.",
          "Menger: matematik kullanmadan, öznel değer ve bilgi vurgusuyla Avusturya Okulu'nu başlattı.",
          "Walras: tüm piyasaların birbirine bağlı denklem sistemi olarak çözüldüğü genel denge kuramını kurdu.",
        ],
      },
      {
        kind: "text",
        title: "Marshall'ın sentezi",
        body: "Alfred Marshall'ın 1890 tarihli İktisadın İlkeleri, arz ve talebi bir makasın iki ağzı gibi birleştirdi: değeri hangisinin belirlediği sorusu, kâğıdı makasın hangi ağzının kestiği sorusu kadar anlamsızdır. Marshall kısmi denge yöntemini, esneklik kavramını, tüketici rantını ve kısa dönem-uzun dönem ayrımını yerleştirdi. Bugün ilk derste görülen arz-talep grafiğinin bugünkü hâli büyük ölçüde Marshall'ın eseridir.",
      },
      {
        kind: "text",
        title: "Kazanç ve bedel",
        body: "Neoklasik program iktisada matematiksel kesinlik ve karşılaştırılabilirlik kazandırdı. Bedeli ise, kuramın çalışabilmesi için gereken varsayımların gerçeklikten uzaklaşmasıydı: tam bilgi, tutarlı tercihler, veri alınan kurumlar. 20. yüzyılın geri kalanı, bir bakıma bu varsayımların tek tek gevşetilmesinin tarihidir; bilgi iktisadı, oyun teorisi, kurumsal iktisat ve davranışsal iktisat bu gevşetmelerden doğdu.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Marjinalist devrimin çözdüğü klasik paradoks nedir?",
        options: [
          "Enflasyon paradoksu",
          "Su-elmas değer paradoksu",
          "Tasarruf paradoksu",
          "Oy paradoksu",
        ],
        answerIndex: 1,
        explanation:
          "Değerin toplam faydayla değil son birimin faydasıyla belirlendiği anlaşılınca paradoks ortadan kalktı.",
      },
      {
        id: "q2",
        prompt: "Walras'ın ayırt edici katkısı nedir?",
        options: [
          "Genel denge kuramı",
          "Esneklik kavramı",
          "Beklenti teorisi",
          "Karşılaştırmalı üstünlük",
        ],
        answerIndex: 0,
        explanation:
          "Walras tüm piyasaların eşanlı çözüldüğü bir denklem sistemi olarak ekonomiyi modelledi.",
      },
      {
        id: "q3",
        prompt: "Marshall'ın 'makas' benzetmesi neyi anlatır?",
        options: [
          "Vergi ve harcamanın dengelenmesini",
          "Değeri arz ve talebin birlikte belirlediğini",
          "Kısa ve uzun dönemin ayrılmasını",
          "Enflasyon ve işsizlik değiş tokuşunu",
        ],
        answerIndex: 1,
        explanation:
          "Değeri yalnızca maliyet ya da yalnızca fayda belirlemez; ikisi birlikte çalışır.",
      },
    ],
  },
  {
    id: "avusturya-okulu",
    moduleId: "tarih",
    order: 7,
    title: "Avusturya Okulu ve hesaplama tartışması",
    subtitle: "Bilgi kimde? Planlama neden zordur?",
    minutes: 8,
    keyTerms: [
      "iktisadi hesaplama",
      "dağınık bilgi",
      "girişimci keşif",
      "yaratıcı yıkım",
    ],
    sections: [
      {
        kind: "text",
        body: "Carl Menger'in başlattığı gelenek, Ludwig von Mises ve Friedrich Hayek ile 20. yüzyılda belirgin bir kimlik kazandı. Avusturya Okulu, dengeye değil sürece; toplulaştırılmış verilere değil bireysel karara ve bilgiye odaklanır. Matematiksel modellemeye mesafelidir.",
      },
      {
        kind: "text",
        title: "Sosyalist hesaplama tartışması",
        body: "Mises 1920'de, üretim araçlarında özel mülkiyet olmadan gerçek fiyatların oluşamayacağını, fiyat yoksa merkezî planlamacının hangi üretim yönteminin daha az kaynak kullandığını hesaplayamayacağını savundu. Oskar Lange ve Abba Lerner, planlamacının deneme-yanılmayla fiyatları taklit edebileceği yanıtını verdi. Hayek 1945 tarihli 'Toplumda Bilginin Kullanımı' makalesiyle tartışmayı yeniden kurdu: asıl sorun hesaplama kapasitesi değil, bilginin doğasıdır. Zamana ve yere özgü bilgi dağınıktır, çoğu zaman sözelleştirilemez ve merkeze aktarılamaz.",
      },
      {
        kind: "quote",
        text: "Fiyat sistemi, insanlığın anlamadan kullanmayı öğrendiği bir tür makinedir.",
        source: "F. A. Hayek, The Use of Knowledge in Society, 1945",
      },
      {
        kind: "text",
        title: "Schumpeter ve yaratıcı yıkım",
        body: "Aynı Viyana ortamından çıkan Joseph Schumpeter, kapitalizmin özünün fiyat rekabeti değil yenilik olduğunu savundu. Girişimci, yeni ürün, yöntem ya da örgütlenmeyle mevcut yapıyı yıkar; bu 'yaratıcı yıkım' süreci ilerlemenin motorudur. Schumpeter aynı zamanda büyük firmaların Ar-Ge kapasitesine dikkat çekerek, tekel kârının bazen yenilik için gerekli olabileceğini öne sürdü.",
      },
      {
        kind: "text",
        title: "Bugünkü yeri",
        body: "Avusturya Okulu ana akım iktisadın merkezine yerleşmedi, ama bazı fikirleri tamamen içselleştirildi: bilginin dağınıklığı, teşviklerin merkeziliği, yeniliğin büyümedeki rolü. Hayek 1974'te Nobel aldı. Öte yandan okulun ampirik teste mesafeli tutumu ve iş çevrimi kuramı, ana akım tarafından yeterince desteklenmemiş bulunur.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Hayek'e göre merkezî planlamanın temel sorunu nedir?",
        options: [
          "Bilgisayar gücünün yetersizliği",
          "Bilginin dağınık ve büyük ölçüde aktarılamaz olması",
          "Planlamacıların kötü niyeti",
          "Nüfusun fazlalığı",
        ],
        answerIndex: 1,
        explanation:
          "Hayek sorunu bir hesap sorunu değil bilgi sorunu olarak tanımladı; fiyatlar bu dağınık bilgiyi özetler.",
      },
      {
        id: "q2",
        prompt: "Mises'in 1920 tarihli iddiası neydi?",
        options: [
          "Sosyalizmde enflasyon yükselir",
          "Özel mülkiyet olmadan anlamlı fiyat ve dolayısıyla iktisadi hesaplama olmaz",
          "Planlama daha verimlidir",
          "Faiz oranı sıfır olmalıdır",
        ],
        answerIndex: 1,
        explanation:
          "Üretim araçları piyasada alınıp satılmazsa göreli kıtlığı yansıtan fiyatlar oluşmaz.",
      },
      {
        id: "q3",
        prompt: "Schumpeter'e göre kapitalizmin itici gücü nedir?",
        options: [
          "Fiyat rekabeti",
          "Yenilik ve yaratıcı yıkım",
          "Devlet yatırımı",
          "Nüfus artışı",
        ],
        answerIndex: 1,
        explanation:
          "Yeni ürün ve yöntemler mevcut yapıları yıkarak yerine yenilerini kurar; asıl rekabet buradadır.",
      },
    ],
  },
  {
    id: "keynes-ve-buyuk-buhran",
    moduleId: "tarih",
    order: 8,
    title: "Büyük Buhran ve Keynes devrimi",
    subtitle: "Piyasa kendini toparlamazsa ne olur?",
    minutes: 10,
    keyTerms: [
      "etkin talep",
      "Say Yasası",
      "likidite tuzağı",
      "tasarruf paradoksu",
      "hayvani ruhlar",
    ],
    sections: [
      {
        kind: "text",
        body: "1929'da başlayan çöküş, ABD'de sanayi üretiminin üçte birden fazla daralmasına ve işsizliğin dörtte bire yaklaşmasına yol açtı. Hâkim görüş, ücretler ve fiyatlar düşerse ekonominin kendiliğinden tam istihdama döneceğiydi. Yıllar geçti, dönüş gelmedi. Bu, kuramsal bir kriz demekti.",
      },
      {
        kind: "text",
        title: "Say Yasası'nın reddi",
        body: "Klasik çerçevede 'her arz kendi talebini yaratır' sayılırdı: üretim gelir yaratır, gelir harcanır. Keynes 1936'da yayımladığı İstihdam, Faiz ve Paranın Genel Teorisi'nde bunu reddetti. Belirsizlik altında insanlar ve firmalar parayı tutmayı, harcamayı ertelemeyi tercih edebilir. O zaman toplam talep, tam istihdamı sağlayacak düzeyin altında kalır ve ekonomi eksik istihdamda uzun süre dengede kalabilir.",
      },
      {
        kind: "list",
        title: "Keynes'in getirdiği kavramlar",
        items: [
          "Etkin talep: üretimi belirleyen, arz kapasitesi değil harcama düzeyidir.",
          "Çarpan: bir birimlik harcama artışı, gelirde birden fazla birim artış yaratır.",
          "Tasarruf paradoksu: herkes aynı anda tasarrufu artırırsa toplam gelir düşer, tasarruf da artmayabilir.",
          "Likidite tercihi ve likidite tuzağı: faiz çok düşükken para politikası etkisini yitirir.",
          "Hayvani ruhlar: yatırım kararları hesaplanamaz belirsizlik altında psikolojik güvene bağlıdır.",
        ],
      },
      {
        kind: "quote",
        text: "Uzun vadede hepimiz ölmüş oluruz. Fırtınalı mevsimlerde iktisatçıların bize söyleyebildiği tek şey fırtına geçince denizin yeniden duracağıysa, işleri fazlasıyla kolay demektir.",
        source: "J. M. Keynes, A Tract on Monetary Reform, 1923",
      },
      {
        kind: "text",
        title: "Devrimin sonuçları",
        body: "Keynes'in çerçevesi makroiktisadı ayrı bir alan olarak kurdu ve devlete konjonktürü yönetme görevi verdi. II. Dünya Savaşı sonrasında toplam talep yönetimi, milli gelir muhasebesinin kurumsallaşması ve refah devleti bu çerçeveyle şekillendi. Keynes ayrıca 1944 Bretton Woods konferansının başlıca mimarlarından biri oldu; uluslararası bir hesap birimi ve kliring birliği önerisi kabul edilmese de IMF ve Dünya Bankası'nın kuruluşuna damga vurdu.",
      },
      {
        kind: "text",
        title: "Neyi söylemedi?",
        body: "Keynes ne sosyalistti ne de sürekli bütçe açığı savunucusu. Önerisi, durgunlukta açık verip canlanmada fazla vererek çevrim boyunca dengeyi korumaktı. Uygulamada ikinci yarısının siyaseten çok daha zor olduğu görüldü; bu asimetri, sonraki on yıllarda Keynesyen politikaya yöneltilen eleştirilerin merkezinde yer aldı.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Keynes'in reddettiği Say Yasası ne diyordu?",
        options: [
          "Para arzı fiyatları belirler",
          "Her arz kendi talebini yaratır",
          "İşsizlik doğaldır",
          "Ticaret sıfır toplamlıdır",
        ],
        answerIndex: 1,
        explanation:
          "Keynes, belirsizlik altında gelirin tamamının harcanmayabileceğini ve talep yetersizliğinin kalıcı olabileceğini gösterdi.",
      },
      {
        id: "q2",
        prompt: "Tasarruf paradoksu neyi ifade eder?",
        options: [
          "Tasarruf her zaman zararlıdır",
          "Herkes aynı anda tasarrufu artırırsa toplam gelir düşer ve tasarruf da artmayabilir",
          "Tasarruf faizi yükseltir",
          "Tasarruf enflasyon yaratır",
        ],
        answerIndex: 1,
        explanation:
          "Bireysel olarak akılcı olan davranış, toplamda talebi düşürerek herkesin gelirini azaltabilir.",
      },
      {
        id: "q3",
        prompt: "Likidite tuzağında ne olur?",
        options: [
          "Faiz çok düşüktür ve para politikası talebi canlandırmakta etkisiz kalır",
          "Enflasyon hızla artar",
          "Bankalar kapanır",
          "Döviz kuru sabitlenir",
        ],
        answerIndex: 0,
        explanation:
          "Faiz taban seviyeye yaklaşınca ek para talebi artırmaz; maliye politikası öne çıkar.",
      },
    ],
  },
  {
    id: "savas-sonrasi-duzen",
    moduleId: "tarih",
    order: 9,
    title: "Bretton Woods ve altın çağ",
    subtitle: "1944-1971: kurallı düzen ve neoklasik sentez.",
    minutes: 8,
    keyTerms: [
      "Bretton Woods",
      "neoklasik sentez",
      "IS-LM",
      "refah devleti",
      "Nixon şoku",
    ],
    sections: [
      {
        kind: "text",
        body: "1944'te New Hampshire'daki Bretton Woods konferansında, savaşlar arası dönemin rekabetçi devalüasyonlarını ve korumacılığını önleyecek bir düzen kuruldu. Dolar altına sabitlendi, diğer paralar dolara bağlandı; IMF ödemeler dengesi sorunlarına kısa vadeli destek, Dünya Bankası yeniden inşa finansmanı sağlayacaktı. Ticaretin serbestleşmesi GATT ile yürütüldü.",
      },
      {
        kind: "text",
        title: "Neoklasik sentez",
        body: "Paul Samuelson'ın öncülüğünde Keynesyen makro ile neoklasik mikro birleştirildi: kısa vadede talep yönetimi gerekir, uzun vadede piyasa mekanizması ve neoklasik kurallar geçerlidir. John Hicks'in IS-LM modeli Keynes'i grafiklerle öğretilebilir hâle getirdi. Samuelson'ın 1948 tarihli ders kitabı milyonlarca öğrencinin iktisatla ilk temasını belirledi ve disiplinin matematikselleşmesini hızlandırdı.",
      },
      {
        kind: "list",
        title: "Altın çağın özellikleri (1945-1973)",
        items: [
          "Batı Avrupa, Japonya ve ABD'de tarihsel olarak yüksek ve istikrarlı büyüme.",
          "Düşük işsizlik ve görece düşük enflasyon.",
          "Sosyal güvenlik, kamu sağlığı ve eğitim harcamalarının genişlemesi.",
          "Sermaye hareketlerinin sınırlı, finansal sistemin sıkı düzenlenmiş olması.",
          "Gelir eşitsizliğinin birçok gelişmiş ülkede gerilemesi.",
        ],
      },
      {
        kind: "text",
        title: "Çöküş",
        body: "1960'ların sonunda ABD'nin Vietnam ve sosyal program harcamaları, dolar arzını altın rezervinin taşıyamayacağı düzeye çıkardı. Robert Triffin'in daha 1960'ta işaret ettiği çelişki buydu: dünyaya rezerv para sağlayan ülke, aynı anda hem yeterli dolar üretmek hem de dolarına güveni korumak zorundadır. 15 Ağustos 1971'de Başkan Nixon doların altına çevrilebilirliğini askıya aldı. 1973'e gelindiğinde büyük paralar dalgalanmaya geçmişti ve savaş sonrası kurallı düzen sona ermişti.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Bretton Woods sisteminde kurlar nasıl belirleniyordu?",
        options: [
          "Tamamen serbest dalgalanıyordu",
          "Dolar altına, diğer paralar dolara sabitlenmişti",
          "Her ülke kendi altın parasını basıyordu",
          "IMF günlük kur ilan ediyordu",
        ],
        answerIndex: 1,
        explanation:
          "Sistem altına dolaylı bağlıydı; ayarlanabilir sabit kur rejimi olarak tasarlanmıştı.",
      },
      {
        id: "q2",
        prompt: "Triffin ikilemi neyi anlatır?",
        options: [
          "Enflasyon-işsizlik değiş tokuşunu",
          "Rezerv para ülkesinin likidite sağlamak ile güveni korumak arasındaki çelişkisini",
          "Bütçe açığı ile cari açığın ilişkisini",
          "Vergi ve harcama dengesini",
        ],
        answerIndex: 1,
        explanation:
          "Dünyaya yeterli dolar sağlamak, doların altın karşılığına duyulan güveni zamanla aşındırıyordu.",
      },
      {
        id: "q3",
        prompt: "Neoklasik sentez neyi birleştirir?",
        options: [
          "Marx ile Ricardo'yu",
          "Kısa dönem Keynesyen talep yönetimi ile uzun dönem neoklasik analizi",
          "Merkantilizm ile fizyokrasiyi",
          "Davranışsal iktisat ile oyun teorisini",
        ],
        answerIndex: 1,
        explanation:
          "Samuelson'ın formülasyonunda iki çerçeve farklı zaman ufuklarına yerleştirilerek uzlaştırıldı.",
      },
    ],
  },
  {
    id: "monetarizm-ve-beklentiler",
    moduleId: "tarih",
    order: 10,
    title: "Monetarizm, stagflasyon ve beklentiler devrimi",
    subtitle: "1970'ler: Keynesyen mutabakatın çözülüşü.",
    minutes: 9,
    keyTerms: [
      "monetarizm",
      "stagflasyon",
      "rasyonel beklentiler",
      "Lucas eleştirisi",
      "Volcker şoku",
    ],
    sections: [
      {
        kind: "text",
        body: "1973 ve 1979 petrol şokları, sanayi ülkelerini o güne dek görülmemiş bir bileşimle karşı karşıya bıraktı: yüksek enflasyon ve yüksek işsizlik aynı anda. Basit Phillips eğrisi bu durumu açıklayamıyordu. Kuramsal boşluk, uzun süredir azınlıkta kalmış bir görüşün öne çıkmasına zemin hazırladı.",
      },
      {
        kind: "text",
        title: "Friedman ve monetarizm",
        body: "Milton Friedman, Anna Schwartz ile birlikte yazdığı 1963 tarihli ABD Para Tarihi'nde Büyük Buhran'ın piyasa başarısızlığından çok Fed'in para arzının üçte bir daralmasına izin vermesinden kaynaklandığını savundu. Friedman'ın temel tezi, 'enflasyonun her zaman ve her yerde parasal bir olgu olduğu' ve para politikasının ince ayar yerine istikrarlı bir kurala bağlanması gerektiğiydi. 1968'de Phelps'ten bağımsız olarak, beklentiler uyum sağladıkça enflasyon-işsizlik değiş tokuşunun kaybolacağını öngördü; 1970'ler bu öngörüyü doğruladı.",
      },
      {
        kind: "text",
        title: "Rasyonel beklentiler ve Lucas eleştirisi",
        body: "Robert Lucas 1976'da köklü bir itiraz getirdi: geçmiş verilerden tahmin edilen ilişkiler, politika değiştiğinde geçerliliğini yitirir, çünkü insanlar davranışlarını yeni politikaya göre uyarlar. Bu 'Lucas eleştirisi', modellerin derin parametrelere, yani tercih ve teknolojiye dayandırılmasını zorunlu kıldı ve mikro temelli makro modellerin yolunu açtı. Yeni klasik iktisat, sistematik para politikasının reel etkisinin olmayacağını savundu.",
      },
      {
        kind: "text",
        title: "Yeni Keynesyen yanıt",
        body: "Yeni Keynesyenler rasyonel beklentileri kabul etti ama fiyat ve ücret katılıklarını mikro temellerle açıkladı: menü maliyetleri, örtüşen sözleşmeler, etkin ücretler, koordinasyon başarısızlıkları. Sonuç, bugün merkez bankalarının kullandığı modellerin ortak zeminidir: rasyonel beklentiler artı nominal katılıklar, dolayısıyla para politikasının kısa vadede reel etkisi vardır.",
      },
      {
        kind: "example",
        title: "Volcker şoku",
        body: "1979'da Fed başkanlığına gelen Paul Volcker, enflasyonu kırmak için faizleri %20'ye yakın düzeye çıkardı. ABD 1981-82'de savaş sonrası dönemin en sert resesyonlarından birini yaşadı, işsizlik %10'u aştı. Ancak enflasyon 1980'de %13 civarından 1983'te %3-4 bandına indi. Bu deneyim, enflasyonla mücadelenin maliyetli ama mümkün olduğunu gösterdi ve merkez bankası bağımsızlığı ile kredibilite kavramlarını politikaların merkezine yerleştirdi.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Lucas eleştirisinin özü nedir?",
        options: [
          "Veriler hatalıdır",
          "Politika değiştiğinde davranış da değişir, geçmişe dayalı ilişkiler bozulur",
          "Enflasyon ölçülemez",
          "Para politikası her zaman etkilidir",
        ],
        answerIndex: 1,
        explanation:
          "Tahmin edilen katsayılar politika rejimine bağlıdır; bu yüzden modeller derin parametrelere dayandırılmalıdır.",
      },
      {
        id: "q2",
        prompt: "Friedman'a göre enflasyonun temel kaynağı nedir?",
        options: [
          "Sendikalar",
          "Petrol fiyatları",
          "Para arzının üretimden hızlı artması",
          "Bütçe açığı",
        ],
        answerIndex: 2,
        explanation:
          "'Enflasyon her zaman ve her yerde parasal bir olgudur' sözü bu tezi özetler.",
      },
      {
        id: "q3",
        prompt: "Volcker şokunun sonucu ne oldu?",
        options: [
          "Enflasyon düştü, ancak sert bir resesyon yaşandı",
          "Enflasyon ve işsizlik birlikte düştü",
          "Hiçbir şey değişmedi",
          "Dolar altına yeniden bağlandı",
        ],
        answerIndex: 0,
        explanation:
          "Yüksek faizler enflasyonu kırdı ama 1981-82'de işsizlik %10'un üzerine çıktı.",
      },
    ],
  },
  {
    id: "kurumlar-kalkinma-davranis",
    moduleId: "tarih",
    order: 11,
    title: "İktisadın çoğullaşması",
    subtitle: "Kurumlar, kalkınma, bilgi ve davranış.",
    minutes: 9,
    keyTerms: [
      "işlem maliyeti",
      "kurumlar",
      "yapabilirlik yaklaşımı",
      "ortak havuz",
      "asimetrik bilgi",
    ],
    sections: [
      {
        kind: "text",
        body: "20. yüzyılın son çeyreğinde iktisat, tek bir merkezden çok sayıda alt programa yayıldı. Ortak nokta, neoklasik modelin varsayımlarının teker teker gevşetilmesiydi: bilgi eksikti, sözleşmeler tam değildi, kurumlar veri değildi, insanlar hesap makinesi değildi.",
      },
      {
        kind: "list",
        title: "Dört büyük genişleme",
        items: [
          "Kurumsal iktisat: Ronald Coase firmanın neden var olduğunu işlem maliyetleriyle açıkladı; Douglass North kurumların uzun dönemli büyümeyi belirlediğini gösterdi; Oliver Williamson yönetişim yapılarını inceledi.",
          "Bilgi iktisadı: Akerlof, Spence ve Stiglitz asimetrik bilginin piyasaları nasıl bozduğunu ve sinyal ile taramanın nasıl geliştiğini gösterdi (2001 Nobel).",
          "Kalkınma iktisadı: Amartya Sen kalkınmayı gelirle değil insanların yapabilirlikleriyle tanımladı; Banerjee, Duflo ve Kremer rastgele kontrollü deneyleri saha çalışmasının merkezine koydu (2019 Nobel).",
          "Davranışsal iktisat: Kahneman ve Tversky'nin psikoloji temelli çalışmaları, Thaler'in uygulamalarıyla politika aracına dönüştü.",
        ],
      },
      {
        kind: "text",
        title: "Ostrom'un katkısı",
        body: "Elinor Ostrom, ortak havuz kaynaklarının ne özelleştirme ne de merkezî denetim olmadan, kullanıcıların kendi geliştirdiği kurallarla sürdürülebilir biçimde yönetilebildiğini onlarca saha çalışmasıyla gösterdi. İsviçre mera birliklerinden Nepal sulama sistemlerine kadar örnekler, 'müştereklerin trajedisi'nin kaçınılmaz olmadığını ortaya koydu. Ostrom 2009'da Nobel alan ilk kadın iktisatçı oldu.",
      },
      {
        kind: "text",
        title: "Ampirik dönüş",
        body: "1990'lardan itibaren iktisat, kuram üretmekten çok nedensellik ölçmeye yöneldi. Doğal deneyler, fark-içinde-fark, araç değişkenler ve süreksizlik tasarımları standart araç hâline geldi. Card, Angrist ve Imbens'in 2021 Nobel'i bu 'kredibilite devrimi'ni taçlandırdı. Card ve Krueger'in asgari ücret çalışması, kuramsal beklentinin veriyle sınandığı ve tartışmanın yeniden açıldığı simgesel bir örnektir.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Coase'a göre firmalar neden vardır?",
        options: [
          "Devlet zorunlu kıldığı için",
          "Piyasada işlem yapmanın maliyeti olduğu için",
          "Vergi avantajı sağladığı için",
          "Ölçek ekonomisi olmadığı için",
        ],
        answerIndex: 1,
        explanation:
          "Her işlemi piyasada pazarlıkla yapmak maliyetlidir; firma bu maliyetleri içselleştiren bir örgütlenmedir.",
      },
      {
        id: "q2",
        prompt: "Ostrom'un bulgusu neydi?",
        options: [
          "Ortak kaynaklar mutlaka tükenir",
          "Ortak kaynaklar ancak devletleştirilirse korunur",
          "Yerel topluluklar kendi kurallarıyla ortak kaynakları sürdürülebilir yönetebilir",
          "Ortak kaynaklar özelleştirilmelidir",
        ],
        answerIndex: 2,
        explanation:
          "Saha çalışmaları, izleme ve yaptırım kuralları geliştiren toplulukların başarılı olduğunu gösterdi.",
      },
      {
        id: "q3",
        prompt: "Sen'in yapabilirlik yaklaşımı kalkınmayı neyle ölçer?",
        options: [
          "Kişi başına gelirle",
          "İnsanların değer verdikleri hayatı yaşayabilme özgürlük ve imkânlarıyla",
          "İhracat hacmiyle",
          "Sanayi payıyla",
        ],
        answerIndex: 1,
        explanation:
          "Gelir bir araçtır; Sen'e göre amaç, sağlık, eğitim ve katılım gibi gerçek yapabilirliklerin genişlemesidir.",
      },
    ],
  },
  {
    id: "2008-ve-sonrasi",
    moduleId: "tarih",
    order: 12,
    title: "2008 krizi ve bugünün gündemi",
    subtitle: "Finansallaşma, eşitsizlik, salgın ve iklim.",
    minutes: 9,
    keyTerms: [
      "menkul kıymetleştirme",
      "sistemik risk",
      "kemer sıkma",
      "eşitsizlik",
      "karbon fiyatlaması",
    ],
    sections: [
      {
        kind: "text",
        body: "2007-2008 krizi, ABD konut piyasasındaki riskli kredilerin menkul kıymetleştirme yoluyla küresel bilançolara yayılmasıyla başladı. Lehman Brothers'ın Eylül 2008'de batışı, kredi piyasalarını dondurdu. Kriz, tek tek kurumların sağlıklı görünmesinin sistemin sağlıklı olduğu anlamına gelmediğini gösterdi; sistemik risk kavramı düzenlemenin merkezine yerleşti.",
      },
      {
        kind: "list",
        title: "Krizin bıraktığı dersler",
        items: [
          "Finansal sistem, makroekonomik modellerde yeterince temsil edilmiyordu.",
          "Mikro ihtiyati düzenleme yetmez; makro ihtiyati araçlar gerekir.",
          "Batmasına izin verilemeyecek kadar büyük kurumlar ahlaki tehlike yaratır.",
          "Kurtarma paketlerinin dağıtımı, kurumlara duyulan güveni uzun süre etkiler.",
          "Kriz sonrası kemer sıkma politikalarının zamanlaması yoğun biçimde tartışıldı.",
        ],
      },
      {
        kind: "text",
        title: "Eşitsizliğin geri dönüşü",
        body: "Thomas Piketty ve çalışma arkadaşları, vergi kayıtlarına dayanan uzun serilerle gelir ve servetin tepe dilimlerdeki payının 1980'lerden itibaren yeniden yükseldiğini gösterdi. Piketty'nin sermaye getirisinin büyümeyi aştığı dönemlerde servet yoğunlaşmasının artacağı tezi tartışmalıdır, ama veri altyapısı alanı kalıcı olarak değiştirdi. Eşitsizlik, otuz yıl kenarda kaldıktan sonra ana akım araştırmanın merkezine döndü.",
      },
      {
        kind: "text",
        title: "Salgın ve enflasyonun dönüşü",
        body: "2020'de Kovid-19 salgını, arz ve talebi aynı anda vuran alışılmadık bir şok yarattı. Devletler tarihsel ölçekte destek paketleri açtı, merkez bankaları bilançolarını genişletti. 2021-2023 döneminde tedarik zinciri tıkanıklıkları, enerji fiyatları ve güçlü talebin birleşmesiyle gelişmiş ekonomilerde onlarca yılın en yüksek enflasyonu görüldü ve merkez bankaları hızlı bir sıkılaştırma dönemine girdi. Bu deneyim, enflasyonun 'geride kalmış bir sorun' sayılamayacağını hatırlattı.",
      },
      {
        kind: "text",
        title: "Bugünün açık soruları",
        body: "İklim değişikliğinin fiyatlanması, William Nordhaus'un 2018 Nobel'iyle taçlanan bir araştırma programının konusudur ve karbon vergisi ile emisyon ticareti arasındaki tercih hâlâ tartışılır. Yapay zekânın verimlilik ve işgücü üzerindeki etkisi, sanayi politikasının geri dönüşü, küresel tedarik zincirlerinin yeniden yapılanması ve merkez bankası dijital paraları bugünün gündemindedir. İktisat tarihinin gösterdiği tek düzenlilik şudur: her büyük kriz, hâkim kuramın kör noktasını açığa çıkarır ve alanı yeniden şekillendirir.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "2008 krizinde 'sistemik risk' kavramı neyi ifade eder?",
        options: [
          "Tek bir bankanın iflas etmesi",
          "Kurumların tek tek sağlıklı görünürken bağlantılar yoluyla sistemin bir bütün olarak kırılgan olması",
          "Enflasyonun yükselmesi",
          "Bütçe açığının büyümesi",
        ],
        answerIndex: 1,
        explanation:
          "Karşılıklı bağlantılar ve ortak maruziyetler, bireysel sağlamlığın toplam güvenliği garanti etmemesine yol açar.",
      },
      {
        id: "q2",
        prompt: "Piketty'nin çalışmasının en kalıcı katkısı hangisidir?",
        options: [
          "Sermaye getirisi tezi",
          "Uzun dönemli gelir ve servet dağılımı veri altyapısı",
          "Yeni bir büyüme modeli",
          "Enflasyon ölçümü",
        ],
        answerIndex: 1,
        explanation:
          "Tezleri tartışılsa da, vergi kayıtlarına dayanan uzun seriler eşitsizlik araştırmasının zeminini değiştirdi.",
      },
      {
        id: "q3",
        prompt:
          "2021-2023 enflasyon dalgasının nedenleri arasında hangisi sayılmaz?",
        options: [
          "Tedarik zinciri tıkanıklıkları",
          "Enerji fiyat şokları",
          "Salgın sonrası güçlü talep",
          "Küresel nüfusun azalması",
        ],
        answerIndex: 3,
        explanation:
          "Dönemin enflasyonu arz kısıtları, enerji şoku ve toparlanan talebin birleşiminden kaynaklandı.",
      },
    ],
  },
  {
    id: "turkiye-ekonomi-tarihi",
    moduleId: "tarih",
    order: 13,
    title: "Türkiye ekonomi tarihine kısa bakış",
    subtitle: "Osmanlı'nın son yüzyılından bugüne dönüm noktaları.",
    minutes: 10,
    keyTerms: [
      "Düyun-u Umumiye",
      "devletçilik",
      "ithal ikamesi",
      "24 Ocak Kararları",
      "enflasyon hedeflemesi",
    ],
    sections: [
      {
        kind: "list",
        title: "Osmanlı'nın son dönemi",
        items: [
          "1838 Balta Limanı Ticaret Sözleşmesi, iç ticarette yabancılara geniş imtiyaz tanıyarak korumacılık imkânını daralttı.",
          "1854'te Kırım Savaşı finansmanı için ilk dış borç alındı; borçlanma hızla arttı.",
          "1875'te moratoryum ilan edildi; 1881'de Muharrem Kararnamesi ile Düyun-u Umumiye İdaresi kuruldu ve bazı gelir kalemleri alacaklılara devredildi.",
          "1881-1914 arasında demiryolu ve liman yatırımları büyük ölçüde yabancı sermayeyle yapıldı.",
        ],
      },
      {
        kind: "text",
        title: "Cumhuriyetin kuruluşu ve devletçilik",
        body: "1923 İzmir İktisat Kongresi, özel girişimi destekleyen bir çerçeve çizdi; ancak sermaye birikimi ve girişimci sınıf zayıftı. 1929 Büyük Buhran ve gümrük tarifelerini serbestçe belirleme yetkisinin aynı yıl kazanılması, politikayı korumacılığa yöneltti. 1934'te Birinci Beş Yıllık Sanayi Planı yürürlüğe girdi; Sümerbank ve Etibank gibi kurumlarla dokuma, şeker, kâğıt, demir-çelik ve madencilikte kamu öncülüğünde sanayileşme yürütüldü. Bu model, dönemin dünyasında yaygın olan devlet öncülüğünde sanayileşme anlayışının Türkiye uygulamasıdır.",
      },
      {
        kind: "text",
        title: "1950-1980: tarımdan sanayiye, planlı ithal ikamesi",
        body: "1950'lerde Marshall yardımı, traktörleşme ve karayolu yatırımlarıyla tarımsal üretim ve kentleşme hızlandı; dönem sonunda döviz darboğazı ve 1958 istikrar programı geldi. 1960'tan sonra Devlet Planlama Teşkilatı kuruldu ve beş yıllık kalkınma planlarıyla ithal ikameci sanayileşme benimsendi: iç pazara dönük üretim, yüksek koruma, sabit ve düşük tutulan kur. Model dayanıklı tüketim malı sanayisini kurdu, ancak ihracat üretmediği için 1970'lerin petrol şoklarında döviz krizine dayanamadı; 1977-1980 arasında ithalat tıkandı, karaborsa ve yüksek enflasyon yaşandı.",
      },
      {
        kind: "text",
        title: "1980 sonrası dışa açılma",
        body: "24 Ocak 1980 Kararları, ithal ikamesinden ihracata dönük büyümeye geçişi ilan etti: devalüasyon, fiyat kontrollerinin gevşetilmesi, ihracat teşvikleri, faizlerin serbestleşmesi. 1989'da 32 sayılı Karar'la sermaye hareketleri serbest bırakıldı ve Türk lirası konvertibl hâle geldi. Bu, büyümeyi dış kaynağa duyarlı kıldı: 1994, 1999 ve 2001 krizlerinde ani sermaye çıkışları belirleyici oldu. Yüksek ve kronik enflasyon 1980'lerin sonundan 2000'lerin başına kadar ekonominin tanımlayıcı sorunu hâline geldi.",
      },
      {
        kind: "text",
        title: "2001 sonrası ve bugün",
        body: "Şubat 2001 krizinin ardından Güçlü Ekonomiye Geçiş Programı uygulandı: dalgalı kur, bağımsızlığı yasayla güçlendirilen bir merkez bankası, bankacılık sektöründe yeniden yapılandırma ve BDDK denetimi, mali disiplin. 2002-2007 arasında enflasyon tek haneye indi, 2005'te liradan altı sıfır atıldı ve 2006'da açık enflasyon hedeflemesine geçildi. 2008 küresel krizinden sonra büyüme yeniden dış finansmana ve iç talebe dayandı; 2018'de sert bir kur şoku yaşandı. 2021'den itibaren düşük faiz tercihiyle birlikte enflasyon yeniden çok yüksek düzeylere çıktı, 2023 ortasından itibaren para politikasında sıkılaştırmaya dönüldü. Türkiye deneyimi, kurumsal çerçeve ile makroekonomik istikrar arasındaki bağın en öğretici örneklerinden biridir.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Düyun-u Umumiye İdaresi hangi gelişmenin sonucudur?",
        options: [
          "1838 Balta Limanı Sözleşmesi",
          "1875 moratoryumu ve 1881 Muharrem Kararnamesi",
          "1923 İzmir İktisat Kongresi",
          "1934 Sanayi Planı",
        ],
        answerIndex: 1,
        explanation:
          "Borç ödemelerinin durdurulmasının ardından alacaklılarla yapılan düzenlemeyle bazı gelir kalemleri bu idareye devredildi.",
      },
      {
        id: "q2",
        prompt: "İthal ikameci sanayileşme modelinin temel zaafı neydi?",
        options: [
          "Sanayi kurulamaması",
          "İhracat ve dolayısıyla döviz üretmemesi",
          "Enflasyonun sıfırlanması",
          "Tarımın çökmesi",
        ],
        answerIndex: 1,
        explanation:
          "İç pazara dönük üretim döviz kazandırmadığı için ithal girdi bağımlılığı dış şoklarda krize dönüştü.",
      },
      {
        id: "q3",
        prompt: "24 Ocak 1980 Kararları'nın ana yönelimi neydi?",
        options: [
          "İhracata dönük büyüme ve piyasa fiyatlarının serbestleşmesi",
          "Devletçiliğin güçlendirilmesi",
          "Sabit kura geçiş",
          "Sermaye hareketlerinin yasaklanması",
        ],
        answerIndex: 0,
        explanation:
          "Program, korumacı iç pazar modelinden dışa açık bir büyüme stratejisine geçişi hedefliyordu.",
      },
    ],
  },
];
