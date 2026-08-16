import type { GlossaryEntry } from "@/types/iktisat";

export const glossary: GlossaryEntry[] = [
  {
    id: "kitlik",
    term: "Kıtlık",
    definition:
      "İnsanların isteklerinin, mevcut kaynaklarla aynı anda karşılanamaması durumu. İktisadın var olma sebebidir.",
    lessonId: "kitlik-ve-firsat-maliyeti",
  },
  {
    id: "firsat-maliyeti",
    term: "Fırsat maliyeti",
    definition:
      "Bir seçim yapıldığında vazgeçilen en iyi alternatifin değeri. Cepten çıkan parayla sınırlı değildir.",
    lessonId: "kitlik-ve-firsat-maliyeti",
  },
  {
    id: "batik-maliyet",
    term: "Batık maliyet",
    definition:
      "Geri döndürülemeyen, ne yapılırsa yapılsın geri gelmeyecek harcama. Gelecekteki kararı etkilememelidir.",
    lessonId: "kitlik-ve-firsat-maliyeti",
  },
  {
    id: "uretim-olanaklari",
    term: "Üretim olanakları eğrisi",
    definition:
      "Kaynaklar tam kullanıldığında üretilebilecek mal bileşimlerini gösteren eğri. Eğimi fırsat maliyetidir.",
    lessonId: "kitlik-ve-firsat-maliyeti",
  },
  {
    id: "talep-yasasi",
    term: "Talep yasası",
    definition:
      "Diğer koşullar sabitken fiyat arttığında talep edilen miktarın azalması eğilimi.",
    lessonId: "arz-talep-ve-denge",
  },
  {
    id: "denge-fiyati",
    term: "Denge fiyatı",
    definition: "Talep edilen miktar ile arz edilen miktarı eşitleyen fiyat.",
    lessonId: "arz-talep-ve-denge",
  },
  {
    id: "tavan-fiyat",
    term: "Tavan fiyat",
    definition:
      "Yasal üst sınır. Denge fiyatının altındaysa kıtlık, kuyruk ve karaborsa yaratır.",
    lessonId: "arz-talep-ve-denge",
  },
  {
    id: "taban-fiyat",
    term: "Taban fiyat",
    definition:
      "Yasal alt sınır. Denge fiyatının üstündeyse arz fazlası oluşturur; asgari ücret ve destekleme alımları örnektir.",
    lessonId: "arz-talep-ve-denge",
  },
  {
    id: "marjinal-fayda",
    term: "Marjinal fayda",
    definition:
      "Bir maldan tüketilen son birimin sağladığı ek fayda. Genellikle tüketim arttıkça azalır.",
    lessonId: "marjinal-dusunme-ve-tesvikler",
  },
  {
    id: "marjinal-maliyet",
    term: "Marjinal maliyet",
    definition:
      "Bir birim daha üretmenin ya da yapmanın yol açtığı ek maliyet.",
    lessonId: "marjinal-dusunme-ve-tesvikler",
  },
  {
    id: "tesvik",
    term: "Teşvik",
    definition:
      "Davranışı yönlendiren ödül ya da ceza yapısı. İyi niyetli politikalar bile ters teşvik yaratabilir.",
    lessonId: "marjinal-dusunme-ve-tesvikler",
  },
  {
    id: "fiyat-esnekligi",
    term: "Fiyat esnekliği",
    definition:
      "Fiyattaki yüzde değişimin miktarda yarattığı yüzde değişim. Mutlak değeri 1'den büyükse talep esnektir.",
    lessonId: "esneklik",
  },
  {
    id: "vergi-yansimasi",
    term: "Vergi yansıması",
    definition:
      "Verginin ekonomik yükünün kimde kaldığı. Yük, esnekliği daha düşük olan tarafa biner.",
    lessonId: "esneklik",
  },
  {
    id: "karsilastirmali-ustunluk",
    term: "Karşılaştırmalı üstünlük",
    definition:
      "Bir malı diğerlerine göre daha düşük fırsat maliyetiyle üretebilme. Ticaretten kazancın kaynağıdır.",
    lessonId: "ticaret-ve-karsilastirmali-ustunluk",
  },
  {
    id: "mutlak-ustunluk",
    term: "Mutlak üstünlük",
    definition:
      "Aynı kaynakla daha fazla üretebilme; ticaret için gerekli koşul değildir.",
    lessonId: "ticaret-ve-karsilastirmali-ustunluk",
  },
  {
    id: "tam-rekabet",
    term: "Tam rekabet",
    definition:
      "Çok sayıda küçük firmanın aynı ürünü sattığı, girişin serbest olduğu ve firmanın fiyatı veri aldığı piyasa.",
    lessonId: "piyasa-yapilari",
  },
  {
    id: "tekel",
    term: "Tekel",
    definition:
      "Tek satıcının bulunduğu, giriş engellerinin yüksek olduğu piyasa. Üretimi kısıp fiyatı yükseltir.",
    lessonId: "piyasa-yapilari",
  },
  {
    id: "olu-yuk-kaybi",
    term: "Ölü yük kaybı",
    definition:
      "Gerçekleşebilecekken gerçekleşmeyen karşılıklı kazançlı alışverişlerin yarattığı refah kaybı.",
    lessonId: "piyasa-yapilari",
  },
  {
    id: "disallik",
    term: "Dışsallık",
    definition:
      "Bir işlemin, tarafı olmayan üçüncü kişilere yansıyan maliyet ya da faydası. Kirlilik negatif, aşı pozitif örnektir.",
    lessonId: "piyasa-basarisizliklari",
  },
  {
    id: "kamu-mali",
    term: "Kamu malı",
    definition:
      "Tüketiminden kimsenin dışlanamadığı ve bir kişinin tüketiminin diğerininkini azaltmadığı mal.",
    lessonId: "piyasa-basarisizliklari",
  },
  {
    id: "bedavacilik",
    term: "Bedavacılık",
    definition:
      "Bedelini ödemeden bir kamu malından yararlanma eğilimi. Gönüllü finansmanı zorlaştırır.",
    lessonId: "piyasa-basarisizliklari",
  },
  {
    id: "ters-secim",
    term: "Ters seçim",
    definition:
      "Sözleşme öncesi bilgi asimetrisi nedeniyle kaliteli tarafın piyasadan çekilmesi. Limon piyasası örneğidir.",
    lessonId: "piyasa-basarisizliklari",
  },
  {
    id: "ahlaki-tehlike",
    term: "Ahlaki tehlike",
    definition:
      "Sözleşme sonrası, riskin başkasına geçmesi nedeniyle davranışın daha az özenli hâle gelmesi.",
    lessonId: "piyasa-basarisizliklari",
  },
  {
    id: "mustereklerin-trajedisi",
    term: "Müştereklerin trajedisi",
    definition:
      "Dışlanamayan ama tüketimi rakip olan ortak kaynakların aşırı kullanımla tükenmesi.",
    lessonId: "piyasa-basarisizliklari",
  },
  {
    id: "sinirli-rasyonellik",
    term: "Sınırlı rasyonellik",
    definition:
      "İnsanın sınırlı bilgi ve hesaplama gücüyle en iyiyi değil, yeterince iyiyi seçmesi. Herbert Simon'ın kavramı.",
    lessonId: "davranissal-iktisat-temelleri",
  },
  {
    id: "kayiptan-kacinma",
    term: "Kayıptan kaçınma",
    definition:
      "Aynı büyüklükteki kaybın, kazançtan yaklaşık iki kat daha güçlü hissedilmesi.",
    lessonId: "davranissal-iktisat-temelleri",
  },
  {
    id: "gsyh",
    term: "GSYH",
    definition:
      "Bir ülkede belirli dönemde üretilen nihai mal ve hizmetlerin piyasa değeri.",
    lessonId: "gsyh-ve-milli-gelir",
  },
  {
    id: "reel-nominal",
    term: "Reel / nominal",
    definition:
      "Nominal büyüklükler cari fiyatlarla, reel büyüklükler fiyat etkisinden arındırılmış olarak ölçülür.",
    lessonId: "gsyh-ve-milli-gelir",
  },
  {
    id: "satin-alma-gucu-paritesi",
    term: "Satın alma gücü paritesi",
    definition:
      "Ülkeler arası fiyat düzeyi farklarını düzelterek gelir karşılaştırması yapmayı sağlayan yöntem.",
    lessonId: "gsyh-ve-milli-gelir",
  },
  {
    id: "enflasyon",
    term: "Enflasyon",
    definition:
      "Genel fiyat düzeyinin sürekli artışı; paranın satın alma gücünün azalması.",
    lessonId: "enflasyon",
  },
  {
    id: "cekirdek-enflasyon",
    term: "Çekirdek enflasyon",
    definition:
      "Gıda ve enerji gibi oynak kalemler dışlanarak hesaplanan, eğilimi gösteren enflasyon ölçüsü.",
    lessonId: "enflasyon",
  },
  {
    id: "deflasyon",
    term: "Deflasyon",
    definition:
      "Genel fiyat düzeyinin sürekli düşmesi. Borç yükünü artırır ve harcamayı erteletir.",
    lessonId: "enflasyon",
  },
  {
    id: "miktar-teorisi",
    term: "Miktar teorisi",
    definition:
      "M×V = P×Y ilişkisi. Hız ve hasıla istikrarlıysa para arzındaki kalıcı artış fiyatlara yansır.",
    lessonId: "enflasyon",
  },
  {
    id: "friksiyonel-issizlik",
    term: "Friksiyonel işsizlik",
    definition: "İş arama ve eşleşme sürecinde geçen geçici işsizlik.",
    lessonId: "issizlik",
  },
  {
    id: "yapisal-issizlik",
    term: "Yapısal işsizlik",
    definition:
      "Becerilerin veya konumun talep edilenle uyuşmamasından doğan, çözümü uzun süren işsizlik.",
    lessonId: "issizlik",
  },
  {
    id: "phillips-egrisi",
    term: "Phillips eğrisi",
    definition:
      "Enflasyon ile işsizlik arasındaki kısa dönemli ters ilişki. Uzun dönemde beklentiler uyum sağlayınca kaybolur.",
    lessonId: "issizlik",
  },
  {
    id: "dogal-issizlik-orani",
    term: "Doğal işsizlik oranı",
    definition:
      "Kurumsal ve yapısal etkenlerin belirlediği, enflasyonu hızlandırmayan işsizlik düzeyi.",
    lessonId: "issizlik",
  },
  {
    id: "politika-faizi",
    term: "Politika faizi",
    definition:
      "Merkez bankasının bankalarla işlemlerinde uyguladığı ve piyasa faizlerine referans olan kısa vadeli faiz.",
    lessonId: "para-ve-merkez-bankasi",
  },
  {
    id: "kaydi-para",
    term: "Kaydi para",
    definition:
      "Bankaların kredi açarak yarattığı mevduat parası. Modern ekonomilerde para arzının büyük kısmıdır.",
    lessonId: "para-ve-merkez-bankasi",
  },
  {
    id: "zaman-tutarsizligi",
    term: "Zaman tutarsızlığı",
    definition:
      "Önceden ilan edilen politikadan sonradan sapmanın cazip hâle gelmesi; kredibiliteyi aşındırır.",
    lessonId: "para-ve-merkez-bankasi",
  },
  {
    id: "carpan",
    term: "Çarpan",
    definition:
      "Otonom harcamadaki bir birimlik artışın milli gelirde yarattığı toplam artış katsayısı.",
    lessonId: "maliye-politikasi",
  },
  {
    id: "otomatik-dengeleyiciler",
    term: "Otomatik dengeleyiciler",
    definition:
      "Karar gerektirmeden devreye giren, çevrimi yumuşatan vergi ve transfer mekanizmaları.",
    lessonId: "maliye-politikasi",
  },
  {
    id: "dislama-etkisi",
    term: "Dışlama etkisi",
    definition:
      "Kamu borçlanmasının faizleri yükselterek özel yatırımı azaltması. Atıl kapasite varken zayıftır.",
    lessonId: "maliye-politikasi",
  },
  {
    id: "verimlilik",
    term: "Verimlilik",
    definition:
      "Birim girdi başına üretilen çıktı. Uzun dönemde yaşam standardının tek belirleyicisidir.",
    lessonId: "buyume-ve-verimlilik",
  },
  {
    id: "yetmis-kurali",
    term: "70 kuralı",
    definition:
      "Bir büyüklüğün ikiye katlanma süresi yaklaşık olarak 70'in büyüme oranına bölünmesiyle bulunur.",
    lessonId: "buyume-ve-verimlilik",
  },
  {
    id: "kurumlar",
    term: "Kurumlar",
    definition:
      "Mülkiyet hakları, sözleşmelerin uygulanabilirliği ve hukuk devleti gibi oyunun kurallarını belirleyen yapılar.",
    lessonId: "buyume-ve-verimlilik",
  },
  {
    id: "cari-denge",
    term: "Cari denge",
    definition:
      "Mal, hizmet, gelir ve transferlerde dışarıyla yapılan işlemlerin net sonucu.",
    lessonId: "acik-ekonomi",
  },
  {
    id: "imkansiz-ucleme",
    term: "İmkânsız üçleme",
    definition:
      "Sabit kur, serbest sermaye hareketi ve bağımsız para politikasından aynı anda en fazla ikisinin seçilebilmesi.",
    lessonId: "acik-ekonomi",
  },
  {
    id: "devaluasyon",
    term: "Devalüasyon",
    definition:
      "Sabit kur rejiminde yerel paranın değerinin resmen düşürülmesi. İhracatı destekler, ithal girdiyi pahalılaştırır.",
    lessonId: "acik-ekonomi",
  },
  {
    id: "gorunmez-el",
    term: "Görünmez el",
    definition:
      "Rekabet koşullarında bireysel çıkar arayışının toplumsal yarar üretebileceği fikri. Smith'te koşullu bir eğilimdir.",
    lessonId: "adam-smith",
  },
  {
    id: "say-yasasi",
    term: "Say Yasası",
    definition:
      "Her arzın kendi talebini yarattığı görüşü. Keynes bunu reddederek talep yetersizliğini gösterdi.",
    lessonId: "keynes-ve-buyuk-buhran",
  },
  {
    id: "likidite-tuzagi",
    term: "Likidite tuzağı",
    definition:
      "Faizlerin taban düzeye indiği ve ek paranın talebi canlandırmadığı durum.",
    lessonId: "keynes-ve-buyuk-buhran",
  },
  {
    id: "tasarruf-paradoksu",
    term: "Tasarruf paradoksu",
    definition:
      "Herkesin aynı anda tasarrufu artırmasının toplam geliri düşürerek tasarrufu da azaltabilmesi.",
    lessonId: "keynes-ve-buyuk-buhran",
  },
  {
    id: "artik-deger",
    term: "Artı değer",
    definition:
      "Marx'ta emek gücünün değeri ile emeğin ürettiği değer arasındaki fark; kârın kaynağı sayılır.",
    lessonId: "marx",
  },
  {
    id: "yaratici-yikim",
    term: "Yaratıcı yıkım",
    definition:
      "Schumpeter'de yeniliğin mevcut yapıları yıkarak yerine yenilerini kurma süreci.",
    lessonId: "avusturya-okulu",
  },
  {
    id: "lucas-elestirisi",
    term: "Lucas eleştirisi",
    definition:
      "Politika değiştiğinde davranışın da değişeceği, dolayısıyla geçmiş verilere dayalı ilişkilerin bozulacağı uyarısı.",
    lessonId: "monetarizm-ve-beklentiler",
  },
  {
    id: "islem-maliyeti",
    term: "İşlem maliyeti",
    definition:
      "Arama, pazarlık, sözleşme ve denetim maliyetleri. Coase'a göre firmaların var olma sebebidir.",
    lessonId: "kurumlar-kalkinma-davranis",
  },
  {
    id: "sistemik-risk",
    term: "Sistemik risk",
    definition:
      "Kurumların tek tek sağlam görünmesine rağmen bağlantılar yoluyla tüm finansal sistemin kırılgan olması.",
    lessonId: "2008-ve-sonrasi",
  },
  {
    id: "ithal-ikamesi",
    term: "İthal ikamesi",
    definition:
      "İç pazara dönük üretimi yüksek korumayla destekleyen sanayileşme stratejisi. Döviz üretmediği için dış şoklara kırılgandır.",
    lessonId: "turkiye-ekonomi-tarihi",
  },
];

export function getGlossaryEntry(id: string): GlossaryEntry | undefined {
  return glossary.find((entry) => entry.id === id);
}
