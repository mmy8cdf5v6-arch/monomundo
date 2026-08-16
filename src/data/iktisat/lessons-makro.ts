import type { Lesson } from "@/types/iktisat";

export const makroLessons: Lesson[] = [
  {
    id: "gsyh-ve-milli-gelir",
    moduleId: "makro",
    order: 1,
    title: "GSYH: bir ekonomi nasıl ölçülür?",
    subtitle: "Ne ölçtüğünü bilmeden büyümeyi tartışmak zordur.",
    minutes: 8,
    keyTerms: [
      "GSYH",
      "nominal ve reel",
      "kişi başına gelir",
      "satın alma gücü paritesi",
    ],
    sections: [
      {
        kind: "text",
        body: "Gayrisafi yurt içi hasıla, bir ülkede belirli bir dönemde üretilen nihai mal ve hizmetlerin piyasa değeridir. Tanımdaki her kelime önemlidir: 'nihai' ara malların iki kez sayılmasını önler, 'üretilen' ikinci el satışları dışarıda bırakır, 'yurt içi' üretimin yerini esas alır, 'piyasa değeri' ise fiyatlanmayan faaliyetlerin kapsam dışında kaldığını söyler.",
      },
      {
        kind: "formula",
        title: "Harcama yöntemiyle GSYH",
        expression: "Y = C + I + G + (X − M)",
        note: "C tüketim, I yatırım, G kamu harcamaları, X ihracat, M ithalattır. Aynı büyüklük gelir ve üretim yöntemleriyle de hesaplanır; üçü teorik olarak eşittir.",
      },
      {
        kind: "text",
        title: "Nominal mi, reel mi?",
        body: "Nominal GSYH cari fiyatlarla ölçülür ve fiyatlar arttığında üretim artmasa bile yükselir. Reel GSYH, sabit fiyatlarla hesaplanarak fiyat etkisini ayıklar. Büyümeyi konuşurken kastedilen daima reel büyümedir. Nominali reele bölüp 100 ile çarpınca GSYH deflatörü, yani ekonomi genelindeki fiyat düzeyinin bir ölçüsü elde edilir.",
      },
      {
        kind: "list",
        title: "GSYH'nin ölçemedikleri",
        items: [
          "Ev içi karşılıksız emek ve gönüllü çalışma.",
          "Gelirin nasıl dağıldığı; ortalama yükselirken medyan yerinde sayabilir.",
          "Doğal kaynak tükenmesi ve çevresel bozulma.",
          "Boş zaman, sağlık ve yaşam kalitesi.",
          "Kayıt dışı ekonomi; tahmin edilir ama tam ölçülemez.",
        ],
      },
      {
        kind: "text",
        title: "Ülkeler nasıl karşılaştırılır?",
        body: "Kişi başına GSYH'yi piyasa döviz kuruyla dönüştürmek yanıltıcı olabilir; fiyat düzeyleri ülkeler arasında farklıdır. Bu yüzden refah karşılaştırmalarında satın alma gücü paritesiyle düzeltilmiş rakamlar kullanılır. Simon Kuznets, 1930'larda milli gelir hesaplarını kurarken bile bu ölçünün refahın kendisi sayılmaması gerektiği uyarısını yapmıştı.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Aşağıdakilerden hangisi bu yılın GSYH'sine dahil edilir?",
        options: [
          "Geçen yıl üretilmiş bir dairenin bu yıl satılması",
          "Bir fabrikanın bu yıl ürettiği yeni makine",
          "Borsada hisse senedi alım satımı",
          "Emekli maaşı ödemesi",
        ],
        answerIndex: 1,
        explanation:
          "GSYH cari dönemde üretilen nihai malları sayar. İkinci el satışlar, finansal işlemler ve transfer ödemeleri yeni üretim yaratmaz.",
      },
      {
        id: "q2",
        prompt: "Fiyatlar %20, nominal GSYH %20 arttıysa reel büyüme nedir?",
        options: [
          "Yaklaşık %40",
          "Yaklaşık %20",
          "Yaklaşık %0",
          "Yaklaşık −%20",
        ],
        answerIndex: 2,
        explanation:
          "Nominal artışın tamamı fiyatlardan geliyorsa üretim miktarı değişmemiştir; reel büyüme sıfıra yakındır.",
      },
      {
        id: "q3",
        prompt: "Satın alma gücü paritesi neden kullanılır?",
        options: [
          "Enflasyonu hesaplamak için",
          "Ülkeler arasındaki fiyat düzeyi farklarını düzelterek karşılaştırma yapmak için",
          "Bütçe açığını ölçmek için",
          "İşsizliği tahmin etmek için",
        ],
        answerIndex: 1,
        explanation:
          "Aynı sepetin farklı ülkelerde farklı fiyatlanması nedeniyle piyasa kuru refahı yanlış gösterebilir.",
      },
    ],
  },
  {
    id: "enflasyon",
    moduleId: "makro",
    order: 2,
    title: "Enflasyon ve paranın değeri",
    subtitle: "Fiyatlar neden yükselir, kim kaybeder?",
    minutes: 9,
    keyTerms: [
      "TÜFE",
      "çekirdek enflasyon",
      "hiperenflasyon",
      "beklentiler",
      "endeksleme",
    ],
    sections: [
      {
        kind: "text",
        body: "Enflasyon, genel fiyat düzeyinin sürekli artışıdır. Tek bir malın pahalanması enflasyon değildir; enflasyon paranın satın alma gücünün genel olarak azalmasıdır. En yaygın ölçü, hanehalkının tükettiği temsilî bir sepetin maliyetini izleyen tüketici fiyat endeksidir. Gıda ve enerji gibi oynak kalemler çıkarıldığında elde edilen çekirdek enflasyon, eğilimi görmek için kullanılır.",
      },
      {
        kind: "formula",
        title: "Miktar teorisi",
        expression: "M × V = P × Y",
        note: "M para arzı, V paranın dolanım hızı, P fiyat düzeyi, Y reel hasıla. V ve Y kısa vadede görece istikrarlıysa, para arzındaki kalıcı artış fiyat düzeyine yansır.",
      },
      {
        kind: "list",
        title: "Enflasyonun kaynakları",
        items: [
          "Talep çekişli: toplam talep, ekonominin üretim kapasitesini aşar.",
          "Maliyet itişli: enerji, ithal girdi ya da ücret şokları maliyetleri yükseltir.",
          "Parasal: para arzının üretimden hızlı ve kalıcı artışı.",
          "Beklenti kaynaklı: herkes fiyatların artacağını beklerse fiyat ve ücretler önden ayarlanır, beklenti kendini gerçekleştirir.",
        ],
      },
      {
        kind: "text",
        title: "Kim kaybeder, kim kazanır?",
        body: "Beklenmeyen enflasyon serveti yeniden dağıtır. Sabit faizle borçlananlar kazanır, alacaklılar kaybeder; nominal geliri geç ayarlanan ücretliler ve emekliler kaybeder. Ayrıca enflasyon göreli fiyatları bulanıklaştırır, uzun vadeli sözleşmeleri zorlaştırır ve tasarrufu yabancı paraya ya da gayrimenkule kaçırır. Hiperenflasyon örneklerinde, 1923 Almanyası ya da 2000'lerin Zimbabve'sinde, para birimi işlevini tamamen yitirmiştir.",
      },
      {
        kind: "text",
        title: "Deflasyon da tehlikelidir",
        body: "Fiyatların sürekli düşmesi kulağa iyi gelir ama borç yükünü reel olarak ağırlaştırır ve tüketimi erteletir. Japonya'nın 1990 sonrası uzun durgunluğu ve 1930'ların Büyük Buhranı, deflasyonun ne kadar inatçı olabileceğini gösterir. Bu yüzden merkez bankaları sıfırı değil, genellikle %2 civarında bir enflasyon hedefler.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Beklenmeyen yüksek enflasyondan en çok kim kazanır?",
        options: [
          "Sabit faizli uzun vadeli borcu olanlar",
          "Sabit faizli tahvil sahipleri",
          "Maaşı yılda bir kez artan ücretliler",
          "Nakit tutan tasarruf sahipleri",
        ],
        answerIndex: 0,
        explanation:
          "Borcun reel değeri erir; borçlu kazanır, alacaklı ve nakit tutan kaybeder.",
      },
      {
        id: "q2",
        prompt: "Çekirdek enflasyon neden hesaplanır?",
        options: [
          "Sadece zorunlu malları ölçmek için",
          "Oynak kalemleri dışlayarak eğilimi daha net görmek için",
          "İthalat fiyatlarını izlemek için",
          "Kayıt dışını ölçmek için",
        ],
        answerIndex: 1,
        explanation:
          "Gıda ve enerji fiyatları geçici şoklarla çok dalgalandığı için kalıcı eğilimi gizleyebilir.",
      },
      {
        id: "q3",
        prompt:
          "Merkez bankaları neden sıfır yerine düşük pozitif bir enflasyon hedefler?",
        options: [
          "Vergi geliri artsın diye",
          "Deflasyon riskinden ve ücret katılıklarından kaçınmak için",
          "Döviz kuru sabit kalsın diye",
          "Bütçe açığını kapatmak için",
        ],
        answerIndex: 1,
        explanation:
          "Küçük pozitif enflasyon, reel ücret ayarlamalarını kolaylaştırır ve deflasyon sarmalına karşı tampon sağlar.",
      },
    ],
  },
  {
    id: "issizlik",
    moduleId: "makro",
    order: 3,
    title: "İşsizlik türleri ve Phillips eğrisi",
    subtitle: "Her işsizlik aynı sebeple ortaya çıkmaz.",
    minutes: 8,
    keyTerms: [
      "friksiyonel",
      "yapısal",
      "konjonktürel",
      "doğal işsizlik oranı",
      "Phillips eğrisi",
    ],
    sections: [
      {
        kind: "list",
        title: "Üç temel tür",
        items: [
          "Friksiyonel: iş arama ve eşleşme sürecinde geçen dönem. Sağlıklı bir işgücü piyasasında her zaman bir miktar bulunur.",
          "Yapısal: becerilerin ya da coğrafyanın talep edilenle uyuşmaması. Teknolojik dönüşümde artar, çözümü uzun sürer.",
          "Konjonktürel: talep daralmasıyla, resesyonlarda ortaya çıkar. Maliye ve para politikasının hedefi budur.",
        ],
      },
      {
        kind: "text",
        title: "İşsiz kimdir?",
        body: "Resmî tanımda işsiz sayılmak için çalışmıyor olmak yetmez; son dönemde aktif iş aramış ve işbaşı yapmaya hazır olmak gerekir. Bu yüzden iş bulma umudunu yitirenler işsizlik oranına girmez ve oran gerçek durumu olduğundan iyi gösterebilir. İşgücüne katılım oranı ve geniş tanımlı işsizlik göstergeleri bu nedenle birlikte okunmalıdır.",
      },
      {
        kind: "text",
        title: "Phillips eğrisi ve çöküşü",
        body: "1958'de A. W. Phillips, İngiltere verilerinde ücret enflasyonu ile işsizlik arasında ters bir ilişki buldu. 1960'larda bu, politika yapıcılar için bir menü gibi okundu: biraz daha enflasyona razı olun, işsizlik düşsün. 1970'lerde aynı anda yüksek enflasyon ve yüksek işsizlik, yani stagflasyon yaşanınca bu okuma çöktü. Friedman ve Phelps'in daha önce söylediği doğrulandı: değiş tokuş ancak beklentiler şaşırtıldığı sürece, yani kısa vadede geçerlidir.",
      },
      {
        kind: "text",
        title: "Doğal oran",
        body: "Uzun vadede işsizlik, enflasyondan bağımsız olarak kurumsal ve yapısal etkenlerin belirlediği bir düzeye, doğal orana yönelir. İşe alma-çıkarma kuralları, işsizlik sigortasının cömertliği, mesleki eğitim ve eşleşme teknolojileri bu oranı değiştirir. Politika, doğal oranın altına inmeye çalıştığında kalıcı bir kazanç değil, hızlanan enflasyon elde eder.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt:
          "Otomasyon nedeniyle mesleği ortadan kalkan bir işçinin işsizliği hangi türdür?",
        options: ["Friksiyonel", "Yapısal", "Konjonktürel", "Mevsimsel"],
        answerIndex: 1,
        explanation:
          "Beceriler ile talep arasındaki uyumsuzluk yapısal işsizliktir; yeniden eğitim gerektirir.",
      },
      {
        id: "q2",
        prompt: "1970'lerdeki stagflasyon deneyimi neyi gösterdi?",
        options: [
          "Enflasyon-işsizlik değiş tokuşunun kalıcı olduğunu",
          "İşsizliğin ölçülemeyeceğini",
          "Beklentiler uyum sağladığında uzun dönemli değiş tokuşun kaybolduğunu",
          "Para politikasının etkisiz olduğunu",
        ],
        answerIndex: 2,
        explanation:
          "Friedman ve Phelps'in beklenti temelli eleştirisi doğrulandı; uzun dönem Phillips eğrisi dikeydir.",
      },
      {
        id: "q3",
        prompt:
          "İş aramaktan vazgeçen kişiler resmî işsizlik oranını nasıl etkiler?",
        options: [
          "Oranı yükseltir",
          "Oranı düşürür, çünkü işgücünün dışında sayılırlar",
          "Etkilemez",
          "Sadece enflasyonu etkiler",
        ],
        answerIndex: 1,
        explanation:
          "Umudunu yitirenler işgücü dışına çıktığı için hem pay hem payda küçülür ve oran olduğundan iyi görünür.",
      },
    ],
  },
  {
    id: "para-ve-merkez-bankasi",
    moduleId: "makro",
    order: 4,
    title: "Para, bankacılık ve merkez bankası",
    subtitle: "Para nereden gelir, faiz nasıl belirlenir?",
    minutes: 9,
    keyTerms: [
      "para arzı",
      "kaydi para",
      "politika faizi",
      "zorunlu karşılık",
      "bağımsızlık",
    ],
    sections: [
      {
        kind: "text",
        body: "Para üç işlevle tanımlanır: değişim aracı, hesap birimi ve değer saklama aracı. Modern ekonomilerde paranın büyük kısmı banknot değil, bankaların kredi açarken yarattığı kaydi paradır. Banka kredi verdiğinde mevduatı yaratır; bu süreç zorunlu karşılıklar, sermaye yeterliliği ve kredi talebiyle sınırlanır.",
      },
      {
        kind: "list",
        title: "Merkez bankasının araçları",
        items: [
          "Politika faizi: bankalara uyguladığı kısa vadeli borç verme ve borçlanma faizi.",
          "Açık piyasa işlemleri: tahvil alıp satarak sistemdeki likiditeyi ayarlama.",
          "Zorunlu karşılık oranları: bankaların tutmak zorunda olduğu rezerv payı.",
          "Niceliksel gevşeme: faiz sıfıra yaklaştığında uzun vadeli varlık alımı.",
          "İletişim ve yönlendirme: geleceğe dair sözlü taahhütlerle beklentileri yönetme.",
        ],
      },
      {
        kind: "text",
        title: "Aktarım mekanizması",
        body: "Politika faizindeki değişiklik ekonomiye tek bir kanaldan ulaşmaz. Kredi faizleri üzerinden tüketim ve yatırımı, varlık fiyatları üzerinden serveti, döviz kuru üzerinden ithalat fiyatlarını ve ihracat rekabetini, beklentiler üzerinden fiyatlama davranışını etkiler. Bu kanalların işlemesi zaman alır; para politikasının etkisi genellikle birkaç çeyreklik gecikmeyle ortaya çıkar.",
      },
      {
        kind: "text",
        title: "Bağımsızlık neden tartışılır?",
        body: "Seçilmiş iktidarların kısa vadede büyümeyi desteklemek için faizi düşük tutma isteği, uzun vadede enflasyon beklentilerini bozabilir. Kydland ve Prescott'un 'zaman tutarsızlığı' analizi, kural ve taahhüdün keyfî müdahaleye üstünlüğünü gösterdi ve 2004 Nobel'ini getirdi. Bu nedenle birçok ülkede merkez bankasına araç bağımsızlığı ve açık bir enflasyon hedefi verilmiştir; hesap verebilirlik, bağımsızlığın dengeleyicisidir.",
      },
      {
        kind: "example",
        title: "Örnek: 2008 sonrası",
        body: "Kriz sonrasında politika faizleri sıfıra dayandı ve geleneksel araç tükendi. Merkez bankaları bilançolarını büyüterek tahvil satın aldı. Bu politika finansal çöküşü engelledi ama varlık fiyatlarını yükselterek servet eşitsizliği tartışmasını da büyüttü. 2021-2023 döneminde enflasyonun geri dönüşü, bu araçların çıkışının da en az girişi kadar zor olduğunu gösterdi.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Modern ekonomilerde paranın büyük kısmı nasıl yaratılır?",
        options: [
          "Merkez bankası banknot bastığında",
          "Ticari bankalar kredi açtığında",
          "Devlet vergi topladığında",
          "İhracat yapıldığında",
        ],
        answerIndex: 1,
        explanation:
          "Kredi açıldığında karşılığında mevduat yaratılır; kaydi para toplam para arzının büyük bölümünü oluşturur.",
      },
      {
        id: "q2",
        prompt: "Politika faizinin artırılmasının beklenen etkisi nedir?",
        options: [
          "Kredi talebi ve toplam talep azalır, enflasyon baskısı hafifler",
          "Yatırımlar hemen artar",
          "Döviz kuru mutlaka yükselir",
          "İşsizlik anında düşer",
        ],
        answerIndex: 0,
        explanation:
          "Sıkılaştırma borçlanmayı pahalılaştırır, talebi soğutur; etkisi gecikmeli olarak ortaya çıkar.",
      },
      {
        id: "q3",
        prompt: "Zaman tutarsızlığı sorunu neyi anlatır?",
        options: [
          "Verilerin geç yayımlanmasını",
          "Bugün optimal görünen politikanın taahhüt edilen politikadan sapma isteği yaratmasını",
          "Faiz kararlarının aylık alınmasını",
          "Bütçenin yıllık hazırlanmasını",
        ],
        answerIndex: 1,
        explanation:
          "Sürpriz enflasyonun kısa vadeli cazibesi, taahhüde uymayı zorlaştırır; sonuçta kimse taahhüde inanmaz ve enflasyon yerleşir.",
      },
    ],
  },
  {
    id: "maliye-politikasi",
    moduleId: "makro",
    order: 5,
    title: "Maliye politikası ve kamu borcu",
    subtitle: "Vergi, harcama ve çarpan etkisi.",
    minutes: 8,
    keyTerms: [
      "bütçe açığı",
      "çarpan",
      "otomatik dengeleyiciler",
      "borç/GSYH",
      "dışlama etkisi",
    ],
    sections: [
      {
        kind: "text",
        body: "Maliye politikası, devletin harcama ve vergi kararlarıyla toplam talebi ve kaynak dağılımını etkilemesidir. Genişletici maliye politikası harcamayı artırır ya da vergiyi düşürür; daraltıcı politika bunun tersidir. Keynesyen çerçevede resesyonda genişleme, aşırı ısınmada daralma önerilir.",
      },
      {
        kind: "formula",
        title: "Basit harcama çarpanı",
        expression: "k = 1 / (1 − MPC)",
        note: "MPC marjinal tüketim eğilimidir. MPC 0,8 ise çarpan 5'tir; vergi, ithalat ve tasarruf sızıntıları gerçek çarpanı belirgin biçimde düşürür.",
      },
      {
        kind: "list",
        title: "Otomatik dengeleyiciler",
        items: [
          "Artan oranlı gelir vergisi: daralmada vergi yükü kendiliğinden hafifler.",
          "İşsizlik sigortası: gelir kaybını kısmen telafi eder, talebi destekler.",
          "Sosyal yardımlar: kriz dönemlerinde otomatik olarak artar.",
          "Bu mekanizmalar karar gecikmesi olmadan devreye girer; takdiri politikanın en büyük zaafı ise zamanlamadır.",
        ],
      },
      {
        kind: "text",
        title: "Borç ne zaman sorun olur?",
        body: "Kamu borcunun mutlak büyüklüğü değil, GSYH'ye oranı ve çevrilebilirliği önemlidir. Faiz oranı büyüme oranının altındaysa borç oranı kendiliğinden erir; üstündeyse birincil fazla vermek gerekir. Borcun para birimi, vadesi ve kimin elinde olduğu da kritiktir: kısa vadeli ve yabancı para cinsinden borç, kur şoklarına karşı kırılganlık yaratır.",
      },
      {
        kind: "text",
        title: "Dışlama etkisi ve sınırlar",
        body: "Kamunun borçlanması faizleri yükselterek özel yatırımı dışlayabilir. Bu etkinin büyüklüğü ekonominin durumuna bağlıdır: atıl kapasite ve düşük faiz ortamında çarpan yüksek, dışlama zayıftır; tam istihdamda tersi geçerlidir. 2010'lardaki kemer sıkma tartışmasının özü, resesyon içinde çarpanın ne kadar büyük olduğuydu; IMF'nin kendi değerlendirmesi çarpanların başlangıçta hafife alındığı yönündeydi.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "MPC 0,75 ise basit harcama çarpanı kaçtır?",
        options: ["1,75", "3", "4", "7,5"],
        answerIndex: 2,
        explanation:
          "k = 1 / (1 − 0,75) = 4. Sızıntılar dikkate alındığında pratikte daha küçüktür.",
      },
      {
        id: "q2",
        prompt: "Otomatik dengeleyicilerin avantajı nedir?",
        options: [
          "Bütçeyi her zaman dengede tutmaları",
          "Yasama süreci beklemeden devreye girmeleri",
          "Enflasyonu doğrudan düşürmeleri",
          "Kamu borcunu azaltmaları",
        ],
        answerIndex: 1,
        explanation:
          "Takdiri politikada karar ve uygulama gecikmesi vardır; otomatik dengeleyiciler anında çalışır.",
      },
      {
        id: "q3",
        prompt:
          "Borç/GSYH oranı hangi durumda kendiliğinden düşme eğilimindedir?",
        options: [
          "Faiz oranı nominal büyümenin altındayken",
          "Faiz oranı nominal büyümenin üstündeyken",
          "Bütçe açığı sıfırken",
          "Enflasyon sıfırken",
        ],
        answerIndex: 0,
        explanation:
          "r < g koşulunda paydanın büyümesi payı geçer ve oran birincil denge sabitken bile geriler.",
      },
    ],
  },
  {
    id: "buyume-ve-verimlilik",
    moduleId: "makro",
    order: 6,
    title: "Büyüme, verimlilik ve kurumlar",
    subtitle: "Uzun vadede tek gerçek zenginlik kaynağı.",
    minutes: 8,
    keyTerms: [
      "verimlilik",
      "Solow modeli",
      "beşerî sermaye",
      "içsel büyüme",
      "kurumlar",
    ],
    sections: [
      {
        kind: "text",
        body: "Kısa vadede talep dalgalanmaları belirleyicidir, ama uzun vadede yaşam standardını belirleyen tek şey verimliliktir: bir saatlik emekle üretilen değer. Küçük büyüme farkları uzun vadede devasa farklar yaratır. Yılda %2 büyüyen bir ekonomi 35 yılda ikiye katlanırken, %5 büyüyen 14 yılda katlanır.",
      },
      {
        kind: "formula",
        title: "70 kuralı",
        expression: "İkiye katlanma süresi ≈ 70 / büyüme oranı",
        note: "Bileşik büyümenin pratik kestirimi. Enflasyonun paranın değerini ne kadar sürede yarıya indireceğini hesaplamak için de kullanılır.",
      },
      {
        kind: "text",
        title: "Solow modeli ve yakınsama",
        body: "Robert Solow'un 1956 modeli, sermaye birikiminin azalan getiriye tabi olduğunu gösterir: sadece yatırımla büyüme bir noktada durur. Kalıcı büyüme, modelde dışsal kalan teknolojik ilerlemeden gelir. Model ayrıca fakir ülkelerin, aynı kurum ve teknolojiye erişimleri varsa daha hızlı büyüyerek yakınsayacağını öngörür. Gerçekte yakınsama koşulludur; bu kısmi başarısızlık, kurumların önemine dair literatürü doğurdu.",
      },
      {
        kind: "text",
        title: "İçsel büyüme",
        body: "Paul Romer, teknolojiyi modelin dışına atmayı reddetti. Fikirler rakip olmayan mallardır: aynı formülü sınırsız sayıda kişi aynı anda kullanabilir. Bu, artan getiri ve kalıcı büyüme imkânı yaratır ama fikirlerin üretimi için Ar-Ge teşviki, patent dengesi ve eğitim gerekir. Romer 2018'de Nobel aldı.",
      },
      {
        kind: "list",
        title: "Neden bazı ülkeler zengin?",
        items: [
          "Fiziksel sermaye: makine, altyapı, enerji.",
          "Beşerî sermaye: eğitim, sağlık, beceri.",
          "Teknoloji ve onun yayılması.",
          "Kurumlar: mülkiyet hakları, sözleşmenin uygulanabilirliği, hukuk devleti, rekabet.",
          "Acemoğlu, Johnson ve Robinson'ın 2024 Nobel'ine konu olan çalışmalar, kapsayıcı kurumların uzun vadeli refahın ana belirleyicisi olduğunu savunur.",
        ],
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt:
          "Yılda %7 büyüyen bir ekonomi yaklaşık kaç yılda ikiye katlanır?",
        options: ["5 yıl", "10 yıl", "20 yıl", "35 yıl"],
        answerIndex: 1,
        explanation: "70 kuralına göre 70/7 = 10 yıl.",
      },
      {
        id: "q2",
        prompt:
          "Solow modelinde uzun dönemli kişi başına büyümenin kaynağı nedir?",
        options: [
          "Sermaye birikiminin sürekli artması",
          "Teknolojik ilerleme",
          "Nüfus artışı",
          "Dış ticaret fazlası",
        ],
        answerIndex: 1,
        explanation:
          "Sermayede azalan getiri vardır; kalıcı büyümeyi ancak teknoloji sağlar.",
      },
      {
        id: "q3",
        prompt: "Fikirlerin 'rakip olmayan' mal olması ne anlama gelir?",
        options: [
          "Patentle korunamazlar",
          "Bir kişinin kullanması başkasının kullanmasını engellemez",
          "Ücretsizdirler",
          "Değerleri zamanla azalır",
        ],
        answerIndex: 1,
        explanation:
          "Bu özellik, fikir üretiminin ölçeğe göre artan getiri ve kalıcı büyüme yaratabilmesinin nedenidir.",
      },
    ],
  },
  {
    id: "acik-ekonomi",
    moduleId: "makro",
    order: 7,
    title: "Açık ekonomi: kur, cari denge, krizler",
    subtitle: "Ülkeler birbirine nasıl bağlanır?",
    minutes: 9,
    keyTerms: [
      "döviz kuru",
      "cari denge",
      "sermaye hareketleri",
      "imkânsız üçleme",
      "devalüasyon",
    ],
    sections: [
      {
        kind: "text",
        body: "Ödemeler dengesi, bir ülkenin dünyayla yaptığı tüm işlemleri kaydeder. Cari hesap mal, hizmet, gelir ve transferleri; finans hesabı sermaye giriş çıkışlarını gösterir. Muhasebe gereği ikisi birbirini dengeler: cari açık veren bir ülke, bu açığı borçlanarak ya da varlık satarak, yani net sermaye girişiyle finanse eder.",
      },
      {
        kind: "text",
        title: "Kur rejimleri",
        body: "Serbest dalgalanmada kuru piyasa belirler ve şoklara karşı bir tampon işlevi görür. Sabit kurda merkez bankası bir paritede durmayı taahhüt eder; bu, enflasyona çıpa sağlar ama rezerv ve politika serbestisi gerektirir. Aradaki yönetilen dalgalanma rejimlerinde müdahale seçici yapılır.",
      },
      {
        kind: "list",
        title: "İmkânsız üçleme",
        items: [
          "Sabit döviz kuru",
          "Serbest sermaye hareketleri",
          "Bağımsız para politikası",
          "Bir ülke bu üçünden aynı anda en fazla ikisini seçebilir; üçünü birden hedeflemek er ya da geç krizle sonuçlanır.",
        ],
      },
      {
        kind: "text",
        title: "Kriz anatomisi",
        body: "1997 Asya krizi, 1994 Meksika krizi ve benzerlerinde tekrarlayan bir örüntü vardır: kısa vadeli ve yabancı para cinsinden borçlanma, sabit kur beklentisiyle korunmasız pozisyonlar, ardından ani sermaye çıkışı. Kur çöktüğünde yabancı para borcu olan firmaların bilançosu bozulur; bu 'bilanço etkisi', devalüasyonun ihracatı destekleyen olumlu etkisini bir süre bastırır.",
      },
      {
        kind: "text",
        title: "Cari açık her zaman kötü müdür?",
        body: "Hayır. Yüksek getirili yatırımları finanse etmek için dışarıdan kaynak çekmek makul olabilir; 19. yüzyılda ABD ve Kanada uzun süre cari açık verdi. Belirleyici olan, açığın ne finanse ettiği ve nasıl finanse edildiğidir. Doğrudan yatırımla finanse edilen ve üretken yatırıma giden bir açık, kısa vadeli sıcak parayla finanse edilip tüketime giden bir açıktan çok farklıdır.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt:
          "İmkânsız üçlemeye göre serbest sermaye hareketi ve sabit kuru seçen bir ülke neyden vazgeçer?",
        options: [
          "Dış ticaretten",
          "Bağımsız para politikasından",
          "Maliye politikasından",
          "Rezerv tutmaktan",
        ],
        answerIndex: 1,
        explanation:
          "Kuru sabit tutmak, faizin kur savunmasına tabi olması demektir; iç hedefler için serbestçe faiz belirlenemez.",
      },
      {
        id: "q2",
        prompt: "Yerel paranın değer kaybı ihracatçıyı nasıl etkiler?",
        options: [
          "Ürünleri dış piyasada ucuzlar, rekabet gücü artar",
          "İhracat imkânsız hâle gelir",
          "İthal girdi maliyeti düşer",
          "Hiçbir etkisi olmaz",
        ],
        answerIndex: 0,
        explanation:
          "Değer kaybı ihracatı destekler; ancak ithal girdi bağımlılığı yüksekse maliyet artışı bu kazancı zayıflatır.",
      },
      {
        id: "q3",
        prompt: "Cari açığın riskliliğini asıl belirleyen nedir?",
        options: [
          "Açığın mutlak büyüklüğü",
          "Nasıl finanse edildiği ve neyi finanse ettiği",
          "Ülkenin nüfusu",
          "İhracatın çeşitliliği dışındaki her şey",
        ],
        answerIndex: 1,
        explanation:
          "Kısa vadeli sıcak parayla finanse edilen ve tüketime giden açık kırılgan, doğrudan yatırımla finanse edilip üretken yatırıma giden açık daha sürdürülebilirdir.",
      },
    ],
  },
];
