import type { Lesson } from "@/types/iktisat";

export const mikroLessons: Lesson[] = [
  {
    id: "kitlik-ve-firsat-maliyeti",
    moduleId: "mikro",
    order: 1,
    title: "Kıtlık, tercih ve fırsat maliyeti",
    subtitle:
      "İktisadın tek cümlelik özeti: kaynaklar sınırlı, istekler sınırsız.",
    minutes: 7,
    keyTerms: [
      "kıtlık",
      "fırsat maliyeti",
      "batık maliyet",
      "üretim olanakları eğrisi",
    ],
    sections: [
      {
        kind: "text",
        body: "İktisat, sınırlı kaynakların sınırsız istekler arasında nasıl paylaştırıldığını inceleyen bilimdir. Buradaki kilit sözcük kıtlıktır. Kıtlık, bir şeyin az bulunması değil, herkesin istediği kadarına aynı anda sahip olamamasıdır. Hava bol olduğu için iktisadi bir mal değildir; temiz hava, sınırlı olduğu ölçüde iktisadi bir mal hâline gelir.",
      },
      {
        kind: "text",
        title: "Her tercih bir vazgeçiştir",
        body: "Kıtlık varsa tercih zorunludur, tercih varsa vazgeçiş de zorunludur. Bir seçeneği tercih ettiğinizde vazgeçtiğiniz en iyi alternatifin değerine fırsat maliyeti denir. Fırsat maliyeti cebinizden çıkan parayla sınırlı değildir: dört yıl üniversite okumanın maliyeti sadece harç ve kitap değil, o dört yılda çalışsaydınız kazanacağınız gelirdir de.",
      },
      {
        kind: "example",
        title: "Örnek: bedava öğle yemeği",
        body: "Bir firma çalışanlarına ücretsiz öğle yemeği veriyor. Çalışan için görünen fiyat sıfır. Ama firma bu yemeğin bedelini ödüyor ve büyük ihtimalle bunu ücret paketinin bir parçası olarak hesaplıyor. İktisatçıların 'bedava öğle yemeği diye bir şey yoktur' sözü, fiyatın sıfır olmasının maliyetin sıfır olduğu anlamına gelmediğini anlatır.",
      },
      {
        kind: "text",
        title: "Batık maliyet tuzağı",
        body: "Geri döndürülemeyen harcamalara batık maliyet denir. İktisadi düşünmenin temel kurallarından biri, batık maliyetin gelecekteki kararı etkilememesi gerektiğidir. Sinema biletine para verdiniz diye kötü bir filmi sonuna kadar izlemek, parayı geri getirmez; sadece zamanınızı da kaybettirir. Karar verirken sorulması gereken soru 'ne kadar harcadım' değil, 'şu andan itibaren en iyi seçenek hangisi' olmalıdır.",
      },
      {
        kind: "list",
        title: "Üretim olanakları eğrisi ne anlatır?",
        items: [
          "Eğri üzerindeki her nokta, kaynakların tam kullanıldığı bir üretim bileşimidir.",
          "Eğrinin içi, atıl kapasiteyi ya da işsizliği gösterir.",
          "Eğrinin dışı, bugünkü teknoloji ve kaynaklarla ulaşılamayan bileşimlerdir.",
          "Eğri boyunca hareket etmek, bir maldan vazgeçip diğerini üretmek demektir; eğim fırsat maliyetidir.",
          "Teknoloji gelişir ya da kaynaklar artarsa eğri dışa kayar; büyüme budur.",
        ],
      },
      {
        kind: "quote",
        text: "İktisat, alternatif kullanımları olan kıt araçlarla amaçlar arasındaki ilişki olarak insan davranışını inceleyen bilimdir.",
        source: "Lionel Robbins, 1932",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt:
          "Bir yıl boyunca ücretsiz staj yapmayı seçen bir öğrencinin fırsat maliyeti nedir?",
        options: [
          "Sıfırdır, çünkü stajdan ücret alınmıyor",
          "Aynı sürede çalışarak kazanabileceği en yüksek gelir ve diğer feda edilen imkânlar",
          "Üniversiteye ödediği harç",
          "Staj için yaptığı ulaşım harcaması",
        ],
        answerIndex: 1,
        explanation:
          "Fırsat maliyeti, vazgeçilen en iyi alternatifin değeridir. Ücret alınmaması maliyetin sıfır olduğunu göstermez; feda edilen kazanç ve zaman maliyetin kendisidir.",
      },
      {
        id: "q2",
        prompt: "Batık maliyet karar alırken neden dikkate alınmamalıdır?",
        options: [
          "Muhasebe kayıtlarında görünmediği için",
          "Her zaman küçük bir tutar olduğu için",
          "Ne yaparsanız yapın geri gelmeyeceği için gelecekteki seçenekleri değiştirmez",
          "Vergiden düşülemediği için",
        ],
        answerIndex: 2,
        explanation:
          "Batık maliyet geri döndürülemez. Rasyonel karar, bundan sonraki fayda ve maliyetleri karşılaştırır.",
      },
      {
        id: "q3",
        prompt:
          "Üretim olanakları eğrisinin içinde kalan bir nokta neyi gösterir?",
        options: [
          "Ekonominin kaynaklarını tam kullanmadığını",
          "Ekonominin teknolojik sınırını aştığını",
          "Enflasyonun yükseldiğini",
          "Dış ticaretin açık verdiğini",
        ],
        answerIndex: 0,
        explanation:
          "Eğrinin içi atıl kaynakları, yani işsizlik ya da kullanılmayan kapasiteyi gösterir.",
      },
    ],
  },
  {
    id: "arz-talep-ve-denge",
    moduleId: "mikro",
    order: 2,
    title: "Arz, talep ve piyasa dengesi",
    subtitle: "Fiyatlar nasıl oluşur ve neden değişir?",
    minutes: 9,
    keyTerms: [
      "talep yasası",
      "arz yasası",
      "denge fiyatı",
      "tavan fiyat",
      "taban fiyat",
    ],
    sections: [
      {
        kind: "text",
        body: "Talep yasası, diğer koşullar sabitken bir malın fiyatı arttığında talep edilen miktarın azalacağını söyler. Arz yasası ise fiyat arttığında üreticilerin daha fazla üretmek isteyeceğini belirtir. Bu iki eğilim bir piyasada karşılaştığında, talep edilen miktarla arz edilen miktarı eşitleyen bir fiyat ortaya çıkar. Buna denge fiyatı denir.",
      },
      {
        kind: "list",
        title: "Miktar değişimi ile eğri kayması karışmasın",
        items: [
          "Fiyat değişirse eğri üzerinde hareket edilir: talep edilen miktar değişir.",
          "Fiyat dışı bir etken değişirse eğrinin kendisi kayar: talep değişir.",
          "Talebi kaydıranlar: gelir, zevkler, ikame ve tamamlayıcı mal fiyatları, beklentiler, nüfus.",
          "Arzı kaydıranlar: girdi maliyetleri, teknoloji, vergi ve teşvikler, üretici sayısı, beklentiler.",
        ],
      },
      {
        kind: "example",
        title: "Örnek: kahve ve süt",
        body: "Kahve çekirdeği fiyatı artarsa kahve arzı sola kayar, kahve fiyatı yükselir. Kahve pahalanınca tamamlayıcı mal olan sütün talebi düşer. Buna karşılık çay, kahvenin ikamesi olduğu için çay talebi artar. Tek bir maldaki şok, bağlantılı piyasalarda zincirleme etki yaratır.",
      },
      {
        kind: "text",
        title: "Fiyat kontrolleri",
        body: "Devlet denge fiyatının altında bir tavan fiyat belirlerse, talep edilen miktar arz edilen miktarı aşar ve kıtlık, kuyruk ya da karaborsa ortaya çıkar. Kira kontrolleri bunun klasik örneğidir: kısa vadede kiracıyı korur, uzun vadede yeni konut arzını caydırır. Denge fiyatının üstünde bir taban fiyat belirlenirse, örneğin asgari ücret ya da tarımsal destekleme fiyatı, arz fazlası oluşur. Bu, iktisadın ahlaki bir yargısı değil, mekanik bir sonucudur; politika tercihini yapan toplumdur, ama sonucu görmezden gelmek mümkün değildir.",
      },
      {
        kind: "text",
        title: "Fiyat bir bilgi taşıyıcısıdır",
        body: "Fiyatların en önemli işlevi, kimsenin tek başına sahip olamayacağı dağınık bilgiyi özetlemesidir. Bir malın fiyatı yükseldiğinde tüketici 'daha idareli kullan', üretici 'daha çok üret' sinyali alır. Hayek'in vurguladığı gibi, piyasa bir hesaplama makinesi değil, bir bilgi aktarım sistemidir.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt:
          "Tüketicilerin geliri artınca normal bir malın piyasasında ne olur?",
        options: [
          "Talep eğrisi sağa kayar, denge fiyatı ve miktarı artar",
          "Arz eğrisi sağa kayar, fiyat düşer",
          "Talep eğrisi üzerinde aşağı doğru hareket edilir",
          "Denge değişmez",
        ],
        answerIndex: 0,
        explanation:
          "Gelir fiyat dışı bir etkendir; normal mallarda talebin kendisini artırarak eğriyi sağa kaydırır.",
      },
      {
        id: "q2",
        prompt:
          "Denge fiyatının altında belirlenen bir tavan fiyatın beklenen sonucu nedir?",
        options: [
          "Arz fazlası",
          "Kıtlık ve bekleme kuyrukları",
          "Fiyatların kendiliğinden dengeye dönmesi",
          "Talebin azalması",
        ],
        answerIndex: 1,
        explanation:
          "Düşük tutulan fiyatta talep edilen miktar arz edilenden fazladır; fark kuyruk, karne ya da karaborsa olarak görünür.",
      },
      {
        id: "q3",
        prompt:
          "Aşağıdakilerden hangisi talep eğrisini değil, arz eğrisini kaydırır?",
        options: [
          "Tüketici zevklerinin değişmesi",
          "Nüfusun artması",
          "Üretimde kullanılan enerjinin pahalanması",
          "İkame malın fiyatının düşmesi",
        ],
        answerIndex: 2,
        explanation:
          "Girdi maliyetleri üreticinin kararını etkiler ve arz eğrisini sola kaydırır.",
      },
    ],
  },
  {
    id: "marjinal-dusunme-ve-tesvikler",
    moduleId: "mikro",
    order: 3,
    title: "Marjinal düşünme ve teşvikler",
    subtitle: "İnsanlar toplama değil, bir sonraki birime bakarak karar verir.",
    minutes: 7,
    keyTerms: [
      "marjinal fayda",
      "azalan marjinal fayda",
      "teşvik",
      "istenmeyen sonuçlar yasası",
    ],
    sections: [
      {
        kind: "text",
        body: "İktisadi kararlar 'hep ya da hiç' değil, 'biraz daha mı, biraz az mı' biçimindedir. Bir eylemin ek bir biriminin getirdiği faydaya marjinal fayda, yol açtığı ek maliyete marjinal maliyet denir. Rasyonel karar kuralı basittir: marjinal fayda marjinal maliyeti aştığı sürece devam et, eşitlendiği yerde dur.",
      },
      {
        kind: "formula",
        title: "Optimum kuralı",
        expression: "MF = MM",
        note: "Marjinal fayda marjinal maliyete eşitlendiğinde net fayda en yüksektir. Bu kural üretim, tüketim ve zaman tahsisi için aynı biçimde çalışır.",
      },
      {
        kind: "text",
        title: "Azalan marjinal fayda",
        body: "Aynı maldan tüketilen her ek birimin sağladığı ek fayda genellikle azalır. Birinci bardak su hayat kurtarır, beşinci bardak sıradanlaşır. Bu, suyun elmastan neden ucuz olduğunu açıklar: değer toplam faydadan değil, son birimin faydasından doğar. 1870'lerdeki marjinalist devrim tam olarak bu kavrayışla başladı ve klasik iktisadın çözemediği 'değer paradoksu'nu çözdü.",
      },
      {
        kind: "text",
        title: "Teşvikler önemlidir",
        body: "İnsanlar niyetlere değil teşviklere tepki verir. Bir politika iyi niyetli olabilir ama yarattığı teşvik yapısı sonucu belirler. Hindistan'da kobra sayısını azaltmak için ölü kobra başına ödül verilince insanlar kobra yetiştirmeye başlamış, program iptal edilince yetiştirilen kobralar salıverilmiştir. 'Kobra etkisi' deyimi, teşviklerin hesaba katılmadığı politikaların ters teptiğini anlatmak için kullanılır.",
      },
      {
        kind: "list",
        title: "Teşvik analizinde sorulacak üç soru",
        items: [
          "Bu kural kimin davranışını, hangi yönde değiştirir?",
          "Kural konduktan sonra insanlar nasıl uyum sağlar, hangi yeni kapıyı ararlar?",
          "Kısa vadeli etkisiyle uzun vadeli etkisi farklı mı?",
        ],
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Su elmastan neden daha ucuzdur?",
        options: [
          "Suyun toplam faydası düşüktür",
          "Bol olduğu için son tüketilen birimin marjinal faydası düşüktür",
          "Elmas üretimi daha az maliyetlidir",
          "Su bir iktisadi mal değildir",
        ],
        answerIndex: 1,
        explanation:
          "Fiyatı belirleyen toplam fayda değil, son birimin marjinal faydasıdır. Bu, marjinalist devrimin ana katkısıdır.",
      },
      {
        id: "q2",
        prompt:
          "Marjinal fayda marjinal maliyetten büyükse rasyonel davranış nedir?",
        options: [
          "Faaliyeti durdurmak",
          "Faaliyeti bir birim daha artırmak",
          "Fiyatı düşürmek",
          "Hiçbir şey yapmamak",
        ],
        answerIndex: 1,
        explanation:
          "Ek birim net fayda ürettiği sürece faaliyeti artırmak toplam net faydayı yükseltir.",
      },
      {
        id: "q3",
        prompt: "'Kobra etkisi' hangi durumu anlatır?",
        options: [
          "Enflasyonun beklentileri bozmasını",
          "Bir teşvikin amaçlananın tersi davranışı ödüllendirmesini",
          "Dış ticaret açığının büyümesini",
          "Tekelin fiyat yükseltmesini",
        ],
        answerIndex: 1,
        explanation:
          "İyi niyetli bir ödül sistemi, hesaplanmayan teşvikler yüzünden sorunu büyütebilir.",
      },
    ],
  },
  {
    id: "esneklik",
    moduleId: "mikro",
    order: 4,
    title: "Esneklik: tepkinin ölçüsü",
    subtitle: "Fiyat yüzde 10 artarsa miktar yüzde kaç değişir?",
    minutes: 8,
    keyTerms: [
      "fiyat esnekliği",
      "gelir esnekliği",
      "çapraz esneklik",
      "vergi yükünün dağılımı",
    ],
    sections: [
      {
        kind: "text",
        body: "Talebin yönünü bilmek çoğu zaman yetmez; ne kadar tepki verdiğini de bilmek gerekir. Esneklik, bir değişkendeki yüzde değişimin başka bir değişkende yarattığı yüzde değişimi ölçer. Fiyat esnekliği birden büyükse talep esnektir, birden küçükse esnek değildir.",
      },
      {
        kind: "formula",
        title: "Talebin fiyat esnekliği",
        expression: "Ed = (%ΔMiktar) / (%ΔFiyat)",
        note: "Mutlak değeri 1'den büyükse esnek, 1'den küçükse inelastik, tam 1 ise birim esnektir. Talep yasası nedeniyle işaret genellikle negatiftir.",
      },
      {
        kind: "list",
        title: "Esnekliği belirleyen etkenler",
        items: [
          "İkamesi çok olan malların talebi daha esnektir.",
          "Zorunlu ihtiyaçlar inelastik, lüksler esnektir.",
          "Bütçedeki payı büyük olan mallarda tepki daha güçlüdür.",
          "Zaman uzadıkça esneklik artar; alışkanlıklar ve teknoloji uyum sağlar.",
        ],
      },
      {
        kind: "example",
        title: "Örnek: zam geliri artırır mı?",
        body: "Talep inelastikse fiyat artışı toplam hasılatı yükseltir; sigara ve akaryakıt vergilerinin cazibesi buradan gelir. Talep esnekse aynı zam hasılatı düşürür. Bir restoranın fiyat zammı ile bir elektrik dağıtım şirketinin zammı bu yüzden çok farklı sonuçlar doğurur.",
      },
      {
        kind: "text",
        title: "Vergiyi kim öder?",
        body: "Bir verginin yasal olarak kime yüklendiği ile ekonomik yükün kimde kaldığı farklı şeylerdir. Yük, esnekliği daha düşük olan tarafta kalır. Talep inelastik, arz esnekse verginin büyük kısmını tüketici öder. Bu, 'üreticiden alınan vergi tüketiciyi ilgilendirmez' düşüncesinin neden yanlış olduğunu gösterir.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt:
          "Fiyat %10 arttığında talep edilen miktar %4 azalıyorsa talep nasıldır?",
        options: [
          "Esnektir, hasılat düşer",
          "İnelastiktir, hasılat artar",
          "Birim esnektir, hasılat sabit kalır",
          "Tam esnektir",
        ],
        answerIndex: 1,
        explanation:
          "Esneklik 0,4 olduğu için talep inelastiktir; miktardaki kayıp fiyattaki artışı telafi edemediğinden hasılat yükselir.",
      },
      {
        id: "q2",
        prompt: "Bir malın vergi yükü ağırlıklı olarak kimde kalır?",
        options: [
          "Vergiyi yasal olarak ödeyen tarafta",
          "Her zaman üreticide",
          "Esnekliği daha düşük olan tarafta",
          "Devletin belirlediği tarafta",
        ],
        answerIndex: 2,
        explanation:
          "Tepki veremeyen taraf, yani esnekliği düşük olan taraf yükün büyük kısmını taşır.",
      },
      {
        id: "q3",
        prompt: "Aşağıdakilerden hangisi talebi daha esnek yapar?",
        options: [
          "Malın zorunlu ihtiyaç olması",
          "Yakın ikamelerin bulunması",
          "Bütçedeki payının çok küçük olması",
          "Kısa vadeli bir karar olması",
        ],
        answerIndex: 1,
        explanation:
          "İkame bulunabiliyorsa tüketici fiyat artışına kolayca alternatife geçerek tepki verir.",
      },
    ],
  },
  {
    id: "ticaret-ve-karsilastirmali-ustunluk",
    moduleId: "mikro",
    order: 5,
    title: "Uzmanlaşma ve karşılaştırmalı üstünlük",
    subtitle: "Her işi daha iyi yapan ülke bile ticaretten kazanır.",
    minutes: 8,
    keyTerms: [
      "mutlak üstünlük",
      "karşılaştırmalı üstünlük",
      "uzmanlaşma",
      "korumacılık",
    ],
    sections: [
      {
        kind: "text",
        body: "Adam Smith, ticaretin mutlak üstünlükten doğduğunu söylemişti: herkes en iyi yaptığı işi yapsın, gerisini takas etsin. David Ricardo 1817'de bundan daha güçlü bir şey gösterdi. Bir ülke her malı diğerinden daha ucuza üretse bile, iki ülke de ticaretten kazanabilir. Önemli olan mutlak verimlilik değil, fırsat maliyetidir.",
      },
      {
        kind: "example",
        title: "Ricardo'nun klasik örneği",
        body: "Portekiz hem şarabı hem kumaşı İngiltere'den daha ucuza üretsin. Ama Portekiz'in şarapta üstünlüğü kumaştakinden daha büyükse, Portekiz şaraba, İngiltere kumaşa uzmanlaşıp takas ettiğinde iki ülkenin de eline daha çok mal geçer. Aynı mantık bir avukatın kendi yazışmasını sekreterinden hızlı yazsa bile bu işi devretmesi gerektiğini açıklar.",
      },
      {
        kind: "list",
        title: "Ticaretin kazançları nereden gelir?",
        items: [
          "Uzmanlaşma sayesinde toplam üretim artar.",
          "Ölçek ekonomileri birim maliyeti düşürür.",
          "Tüketici çeşitliliği ve rekabet artar, fiyatlar düşer.",
          "Teknoloji ve bilgi sınırların ötesine yayılır.",
        ],
      },
      {
        kind: "text",
        title: "Peki kaybedenler?",
        body: "Ticaret toplamda kazanç yaratır ama kazanç ve kayıplar eşit dağılmaz. İthalatla rekabet eden sektörlerdeki işçiler somut biçimde kaybederken kazanç milyonlarca tüketiciye ince ince yayılır. Bu asimetri, korumacı politikaların siyaseten neden hep cazip kaldığını açıklar. Modern iktisatta tartışma 'ticaret iyi mi kötü mü' değil, 'kazançlar nasıl paylaşılır ve uyum maliyeti nasıl karşılanır' sorusudur.",
      },
      {
        kind: "quote",
        text: "Bir ailenin reisi, satın almanın üretmekten ucuza geldiği bir şeyi evde üretmeye kalkmaz.",
        source: "Adam Smith, Milletlerin Zenginliği, 1776",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Karşılaştırmalı üstünlük neye dayanır?",
        options: [
          "Mutlak üretim maliyetine",
          "Fırsat maliyetine",
          "Nüfus büyüklüğüne",
          "Döviz kuruna",
        ],
        answerIndex: 1,
        explanation:
          "Ricardo'nun katkısı, uzmanlaşmanın mutlak maliyete değil vazgeçilen üretime, yani fırsat maliyetine göre belirlenmesidir.",
      },
      {
        id: "q2",
        prompt:
          "Bir ülke her iki malda da mutlak üstünlüğe sahipse ticaret yapması gerekir mi?",
        options: [
          "Hayır, kendi üretmesi her zaman daha iyidir",
          "Evet, fırsat maliyeti düşük olduğu malda uzmanlaşarak kazanç sağlar",
          "Sadece gümrük vergisi düşükse",
          "Sadece nüfusu küçükse",
        ],
        answerIndex: 1,
        explanation:
          "Mutlak üstünlük ticareti gereksiz kılmaz; kazanç göreli fırsat maliyeti farklarından doğar.",
      },
      {
        id: "q3",
        prompt: "Korumacılık siyaseten neden çekicidir?",
        options: [
          "Toplam refahı artırdığı için",
          "Kazançları yoğun, kayıpları dağınık olduğu için",
          "Enflasyonu düşürdüğü için",
          "Bütçe fazlası yarattığı için",
        ],
        answerIndex: 1,
        explanation:
          "Korunan sektördeki kazanç birkaç kişide toplanır, maliyeti ise tüm tüketicilere ince ince yayılır; örgütlenme avantajı korunan tarafta olur.",
      },
    ],
  },
  {
    id: "piyasa-yapilari",
    moduleId: "mikro",
    order: 6,
    title: "Piyasa yapıları: rekabetten tekele",
    subtitle: "Firmanın fiyat üzerindeki gücü sonuçları değiştirir.",
    minutes: 8,
    keyTerms: [
      "tam rekabet",
      "tekel",
      "oligopol",
      "monopolcü rekabet",
      "giriş engeli",
    ],
    sections: [
      {
        kind: "list",
        title: "Dört temel yapı",
        items: [
          "Tam rekabet: çok sayıda küçük firma, aynı ürün, serbest giriş. Firma fiyatı veri alır.",
          "Monopolcü rekabet: çok firma ama farklılaşmış ürün. Kafeler, kuaförler, restoranlar.",
          "Oligopol: birkaç büyük firma. Kararlar karşılıklı bağımlıdır; oyun teorisi burada devreye girer.",
          "Tekel: tek satıcı, yüksek giriş engeli. Fiyatı belirleme gücü en yüksektir.",
        ],
      },
      {
        kind: "text",
        title: "Tekel neden refah kaybı yaratır?",
        body: "Tekel, kârını en çoklamak için üretimi rekabetçi düzeyin altında tutup fiyatı yükseltir. Bu fiyatta almaya razı olan ama artık alamayan tüketiciler vardır; onların kaybı kimsenin kazancı değildir. Bu kayba refah kaybı ya da ölü yük kaybı denir. Rekabet otoritelerinin varlık sebebi budur.",
      },
      {
        kind: "text",
        title: "Giriş engelleri",
        body: "Tekel gücü çoğunlukla giriş engellerinden doğar: yüksek sabit maliyetler ve doğal tekel koşulları, patentler, lisanslar, ağ etkileri ve marka. Dijital platformlarda ağ etkisi belirleyicidir; bir platform büyüdükçe kullanıcı için daha değerli hâle gelir ve rakibin girmesi zorlaşır. Bu, klasik tekel araçlarının modern rekabet politikasında neden yetersiz kaldığı tartışmasını doğurmuştur.",
      },
      {
        kind: "example",
        title: "Örnek: mahkûm ikilemi ve oligopol",
        body: "İki firma fiyatı yüksek tutup kâr paylaşabilir. Ama her biri diğerinden gizlice fiyat kırarsa pazar payını büyütür. İkisi de bu mantıkla düşününce fiyatlar düşer ve iş birliği çöker. Kartellerin neden kırılgan olduğunu ve neden yasaklandığını bu yapı açıklar.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Tam rekabetçi bir firma neden fiyat belirleyici değildir?",
        options: [
          "Devlet fiyatı belirlediği için",
          "Ürünü standart ve payı çok küçük olduğu için",
          "Maliyetleri yüksek olduğu için",
          "Talep esnekliği sıfır olduğu için",
        ],
        answerIndex: 1,
        explanation:
          "Sayısız firma aynı ürünü sattığı için tek bir firma fiyatı yükseltirse müşterisini tamamen kaybeder.",
      },
      {
        id: "q2",
        prompt: "Tekelin yarattığı ölü yük kaybı nedir?",
        options: [
          "Tekelin ödediği vergi",
          "Gerçekleşmeyen, karşılıklı kazançlı alışverişlerin kaybı",
          "Tüketicinin ödediği ek fiyatın tamamı",
          "Firmanın sabit maliyeti",
        ],
        answerIndex: 1,
        explanation:
          "Fiyat marjinal maliyetin üstünde tutulduğu için yapılabilecek bazı alışverişler hiç gerçekleşmez; bu kayıp kimseye kazanç olarak geçmez.",
      },
      {
        id: "q3",
        prompt: "Ağ etkisi neden bir giriş engeli sayılır?",
        options: [
          "Devlet lisansı gerektirdiği için",
          "Kullanıcı sayısı arttıkça hizmetin değeri arttığı ve yeni girenin dezavantajlı olduğu için",
          "Üretim maliyetini artırdığı için",
          "Patentle korunduğu için",
        ],
        answerIndex: 1,
        explanation:
          "Kullanıcılar mevcut büyük ağda kalmayı tercih ettiği için yeni girenin aynı değeri sunması çok zordur.",
      },
    ],
  },
  {
    id: "piyasa-basarisizliklari",
    moduleId: "mikro",
    order: 7,
    title: "Piyasa başarısızlıkları",
    subtitle: "Dışsallıklar, kamu malları ve asimetrik bilgi.",
    minutes: 9,
    keyTerms: [
      "dışsallık",
      "kamu malı",
      "bedavacılık",
      "asimetrik bilgi",
      "ters seçim",
      "ahlaki tehlike",
    ],
    sections: [
      {
        kind: "text",
        body: "Piyasalar çoğu durumda kaynakları etkin dağıtır, ama bazı koşullarda bunu yapamaz. Bu koşullara piyasa başarısızlığı denir. Başarısızlığın varlığı devlet müdahalesinin otomatik olarak iyi sonuç vereceği anlamına gelmez; müdahalenin de maliyeti ve başarısızlığı olabilir. Doğru soru, hangi kurumsal düzenlemenin daha az kötü sonuç verdiğidir.",
      },
      {
        kind: "list",
        title: "Dört tipik başarısızlık",
        items: [
          "Dışsallık: bir işlemin tarafı olmayanlara maliyet ya da fayda yansıması. Hava kirliliği negatif, aşı olmak pozitif dışsallıktır.",
          "Kamu malı: tüketiminden kimsenin dışlanamadığı ve bir kişinin tüketiminin diğerininkini azaltmadığı mal. Ulusal savunma, deniz feneri.",
          "Asimetrik bilgi: tarafların biri diğerinden fazlasını bilir.",
          "Piyasa gücü: tekel ve kartel yapıları.",
        ],
      },
      {
        kind: "text",
        title: "Dışsallıkların içselleştirilmesi",
        body: "Negatif dışsallıkta sosyal maliyet özel maliyetten yüksektir; piyasa fazla üretir. Pigou'nun önerisi vergiyle maliyeti üreticiye yüklemektir; karbon vergisi bunun modern hâlidir. Coase ise mülkiyet hakları net tanımlanmış ve pazarlık maliyeti düşükse tarafların anlaşarak etkin sonuca ulaşabileceğini gösterdi. Emisyon ticareti sistemleri bu iki fikrin melezidir.",
      },
      {
        kind: "text",
        title: "Ters seçim ve ahlaki tehlike",
        body: "Akerlof'un 'limon piyasası' makalesi, satıcının aracın kalitesini alıcıdan iyi bildiği bir piyasada iyi araçların piyasadan çekildiğini gösterir: alıcı ortalama kaliteye göre fiyat verir, bu fiyat iyi araç sahibine düşük gelir, geriye kötüler kalır. Buna ters seçim denir. Ahlaki tehlike ise sözleşme sonrasında ortaya çıkar: sigortalanan kişi daha az dikkatli davranabilir. Garanti, sertifika, muafiyet ve itibar mekanizmaları bu sorunları hafifletmek için gelişmiştir.",
      },
      {
        kind: "text",
        title: "Ortak havuz kaynakları",
        body: "Meralar, balıkçılık sahaları ve yeraltı suyu gibi kaynaklarda dışlama zordur ama tüketim rakiptir; herkes kendi çıkarına davranınca kaynak tükenir. Buna müştereklerin trajedisi denir. Elinor Ostrom, saha çalışmalarıyla bu sorunun ne özelleştirme ne de merkezî devlet zorunlu olmadan, yerel toplulukların kendi kurallarıyla çözülebildiğini gösterdi ve 2009'da Nobel aldı.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Negatif dışsallık varken piyasa dengesi neden etkin değildir?",
        options: [
          "Fiyat sosyal maliyeti yansıtmadığı için gereğinden fazla üretilir",
          "Talep her zaman esnek olduğu için",
          "Firmalar zarar ettiği için",
          "Devlet vergi almadığı için",
        ],
        answerIndex: 0,
        explanation:
          "Üreticinin katlanmadığı maliyet fiyata girmez; ucuz görünen malın üretimi toplumsal olarak optimalin üstüne çıkar.",
      },
      {
        id: "q2",
        prompt: "Bir kamu malının iki temel özelliği nedir?",
        options: [
          "Ucuz ve yaygın olması",
          "Devlet tarafından üretilmesi ve vergilendirilmesi",
          "Dışlanamaz ve rakip olmayan tüketim",
          "Talebinin inelastik olması",
        ],
        answerIndex: 2,
        explanation:
          "Kamu malı tanımı üreticisine değil, tüketim özelliklerine dayanır: kimse dışlanamaz ve bir kişinin tüketimi diğerininkini azaltmaz.",
      },
      {
        id: "q3",
        prompt:
          "İkinci el araç piyasasında iyi araçların çekilmesi hangi soruna örnektir?",
        options: [
          "Ahlaki tehlike",
          "Ters seçim",
          "Bedavacılık",
          "Ölçek ekonomisi",
        ],
        answerIndex: 1,
        explanation:
          "Sözleşme öncesi bilgi asimetrisi ortalama fiyat oluşturur ve kaliteli malı piyasadan kovar; Akerlof'un limon piyasası budur.",
      },
    ],
  },
  {
    id: "davranissal-iktisat-temelleri",
    moduleId: "mikro",
    order: 8,
    title: "Rasyonellik ve sınırları",
    subtitle: "Homo economicus'tan gerçek insana.",
    minutes: 7,
    keyTerms: [
      "sınırlı rasyonellik",
      "kayıptan kaçınma",
      "çerçeveleme etkisi",
      "dürtme",
    ],
    sections: [
      {
        kind: "text",
        body: "Standart modelde insan, tutarlı tercihleri olan ve eldeki bilgiyi eksiksiz işleyen bir karar vericidir. Bu varsayım güçlü tahminler üretir ama gerçek davranışın bazı sistematik sapmalarını açıklayamaz. Herbert Simon, insanın sınırlı bilgi ve sınırlı hesaplama gücüyle 'yeterince iyi' seçenekte durduğunu söyleyerek sınırlı rasyonellik kavramını getirdi.",
      },
      {
        kind: "list",
        title: "Tekrarlanan sapmalar",
        items: [
          "Kayıptan kaçınma: aynı büyüklükteki kayıp, kazançtan yaklaşık iki kat fazla acı verir.",
          "Çerçeveleme: '%90 hayatta kalma' ile '%10 ölüm' aynı bilgi olmasına rağmen farklı seçimlere yol açar.",
          "Referans noktası: değeri mutlak düzeyle değil, bir kıyas noktasına göre değerlendiririz.",
          "Bugüne yanlılık: yakın hazzı uzak faydaya tercih ederiz; emeklilik birikimi bu yüzden azdır.",
          "Statüko yanlılığı: varsayılan seçenek olduğu gibi bırakılır.",
        ],
      },
      {
        kind: "example",
        title: "Örnek: otomatik katılım",
        body: "Emeklilik planına katılım varsayılan olarak 'evet' yapıldığında katılım oranları dramatik biçimde yükselir; kimsenin seçim özgürlüğü kısıtlanmaz, sadece varsayılan değişir. Thaler ve Sunstein'ın 'dürtme' dediği bu yaklaşım, davranışsal bulguların kamu politikasına girmesinin en bilinen örneğidir.",
      },
      {
        kind: "text",
        title: "Bu, piyasaların işlemediği anlamına mı gelir?",
        body: "Hayır. Davranışsal iktisat, standart modeli çöpe atmaz; onu daha gerçekçi psikolojik varsayımlarla tamamlar. Rekabet ve tekrar, bazı hataları düzeltir; ama karmaşık, seyrek ve duygusal kararlarda, örneğin kredi, sigorta ve emeklilikte sapmalar kalıcıdır. Kahneman'ın 2002'de, Thaler'ın 2017'de Nobel alması bu programın ana akıma yerleştiğini gösterir.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Kayıptan kaçınma ne anlama gelir?",
        options: [
          "İnsanların riskten tamamen kaçınması",
          "Kayıpların, eşit büyüklükteki kazançlardan daha güçlü hissedilmesi",
          "Kayıpların vergiden düşülmesi",
          "Belirsizlik altında karar verilememesi",
        ],
        answerIndex: 1,
        explanation:
          "Kahneman ve Tversky'nin beklenti teorisinde değer fonksiyonu kayıp bölgesinde daha diktir.",
      },
      {
        id: "q2",
        prompt: "Sınırlı rasyonellik kavramı kime aittir?",
        options: [
          "Herbert Simon",
          "Milton Friedman",
          "Léon Walras",
          "Thomas Malthus",
        ],
        answerIndex: 0,
        explanation:
          "Simon, insanın en iyiyi aramak yerine tatmin edici seçenekte durduğunu savundu ve 1978'de Nobel aldı.",
      },
      {
        id: "q3",
        prompt: "'Dürtme' (nudge) yaklaşımının ayırt edici özelliği nedir?",
        options: [
          "Seçenekleri yasaklaması",
          "Vergi kullanması",
          "Seçim özgürlüğünü koruyarak karar mimarisini değiştirmesi",
          "Fiyat kontrolü uygulaması",
        ],
        answerIndex: 2,
        explanation:
          "Dürtme, hiçbir seçeneği kapatmadan varsayılanları ve sunumu değiştirerek daha iyi kararları kolaylaştırır.",
      },
    ],
  },
];
