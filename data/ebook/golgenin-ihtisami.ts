// Kaynak: golgenin-ihtisami.md (dönüştürüldükten sonra silindi).
// Metin kaynak dosyayla birebir aynıdır; sayfa numaraları "<!-- SAYFA XX -->" işaretlerine karşılık gelir.
import type { BookPage, TableOfContentsEntry } from "./zarafetin-izinde";

export const BOOK_TITLE = "Gölgenin İhtişamı";
export const BOOK_TITLE_NOTE = "(Barok)";
export const BOOK_SUBTITLE = "Barok sanatın dramına bir yolculuk..";
export const BOOK_BRAND_LINE = "ZESTA ART&DESIGN";
export const BOOK_AUTHOR_LINE = "ZESTA ART&DESIGN";
export const COLOPHON_TITLE = "Gölgenin İhtişamı";
export const COLOPHON_ROWS: [string, string][] = [["YAZAR","Zesta Art&Design"],["YAYIN YILI","2026"],["TÜM HAKLARI SAKLIDIR","© 2026 zesta Art&Design"]];
export const COLOPHON_NOTE = "Bu kitabın tamamı veya bir bölümü, Zesta'nın yazılı izni olmaksızın herhangi bir biçimde yeniden basılamaz.";

export const TABLE_OF_CONTENTS: TableOfContentsEntry[] = [
  { title: "Önsöz", pageNumber: 4 },
  { title: "I — Perdenin Açılışı", pageNumber: 5 },
  { title: "II — Karanlıktaki Işık", pageNumber: 10 },
  { title: "III — Bir Kadının Fırçası", pageNumber: 15 },
  { title: "IV — Mermerin Tiyatrosu", pageNumber: 20 },
  { title: "V — Etin ve Rengin Coşkusu", pageNumber: 25 },
  { title: "VI — Sarayın Aynası", pageNumber: 30 },
  { title: "VII — Gündelik Hayatın Işığı", pageNumber: 35 },
  { title: "VIII — Rembrandt'ın Gölgesi", pageNumber: 40 },
  { title: "IX — Gölgenin İhtişamı", pageNumber: 45 },
  { title: "Son Söz", pageNumber: 50 },
];

export const BOOK_PAGES: BookPage[] = [
  {
    id: "cover",
    pageNumber: 0,
    type: "cover",
    image: "/ebook/cover/golgenin-ihtisami.png",
  },
  {
    id: "inside-cover",
    pageNumber: 1,
    type: "inside-cover",
    title: BOOK_TITLE,
    subtitle: BOOK_SUBTITLE,
  },
  {
    id: "colophon",
    pageNumber: 2,
    type: "colophon",
    title: BOOK_TITLE,
  },
  {
    id: "toc",
    pageNumber: 3,
    type: "toc",
    title: "İçindekiler",
  },
  {
    id: "p04",
    pageNumber: 4,
    type: "text",
    title: "Önsöz",
    content: `Rönesans sanatçıları dünyayı dengeli, uyumlu ve sakin bir düzen içinde gösterdi. Ardından gelen kuşak ise bu sakinliği bozmaya karar verdi.

17. yüzyılda sanat, izleyiciyi yalnızca düşündürmek değil, sarsmak istedi. Işık karanlığı yardı, mermer kıvrıldı ve uçtu, tavanlar göğe açıldı. Bir tablonun önünde duran kişi, artık sahnenin dışında kalan bir seyirci değil, dramın tam ortasındaki bir tanıktı.

Bu döneme "Barok" adı verilir. "Gölgenin İhtişamı" bu dönemi dokuz bölümde izliyor. Roma'nın kiliselerinden Caravaggio'nun karanlık sahnelerine, Artemisia Gentileschi'nin cesur fırçasından Bernini'nin canlanan mermerine, Rubens'in coşkulu renklerinden Velázquez'in sarayına, Hollanda'nın sessiz odalarından Rembrandt'ın derin gölgelerine, oradan Versay'ın aynalarına uzanıyor.

Barok, çelişkilerin dönemiydi: inanç ve şüphe, ihtişam ve yoksulluk, ışık ve karanlık. Bu çelişkiler, sanatın en güçlü eserlerinden bazılarını doğurdu.

Önceki kitabımız "Işığın Yeniden Doğuşu"nda ışığın nasıl yeniden doğduğunu görmüştük. Şimdi o ışığın gölgeyle karşılaştığı ana bakıyoruz.`,
  },
  {
    id: "p05",
    pageNumber: 5,
    type: "chapter",
    chapterNumber: 1,
    title: "Perdenin Açılışı",
    subtitle: "Yeni bir çağ, yeni bir sanat dili",
  },
  {
    id: "p06",
    pageNumber: 6,
    type: "text",
    title: "Perdenin Açılışı",
    content: `16. yüzyılın başında Avrupa'da Hristiyan dünyası büyük bir bölünme yaşadı. Martin Luther'in başlattığı Reform hareketi, Katolik Kilisesi'nin otoritesini sorguladı. Kuzey Avrupa'nın büyük bölümünde Protestan kiliseler kuruldu.

Katolik Kilisesi bu duruma kendi yenilenme hareketiyle karşılık verdi. Bu harekete "Karşı Reform" adı verilir. 1545 ile 1563 yılları arasında İtalya'nın Trento kentinde toplanan büyük bir konsil, Kilise'nin öğretisini ve kurallarını yeniden düzenledi.

Konsilin kararları sanatı da doğrudan etkiledi. Protestan kiliselerinin bir bölümü dini imgelere karşı mesafeli dururken, Katolik Kilisesi imgelerin inancı güçlendirebileceğini savundu. Ancak bu imgelerin açık, anlaşılır ve inananları duygusal olarak etkileyecek nitelikte olması gerekiyordu.

Sanat, artık yalnızca seçkin bir kesimi değil, herkesi etkilemeliydi. Bir köylü de, bir tüccar da, bir soylu da bir kilisenin kapısından girdiğinde, gördüğü şeyden derin bir biçimde etkilenmeliydi.

Bu talep, yeni bir sanat dilinin doğmasına zemin hazırladı. Bu dil; hareketi, duyguyu, ışığı ve ihtişamı en uç noktalarına taşıyacaktı.`,
  },
  {
    id: "p07",
    pageNumber: 7,
    type: "text",
    content: `"Barok" kelimesinin kökeni kesin olarak bilinmiyor. En yaygın açıklamaya göre kelime, Portekizcede düzensiz biçimli inci anlamına gelen bir sözcükten türemiştir.

İlginç olan, bu kelimenin başlangıçta bir övgü değil, bir eleştiri olarak kullanılmasıdır. 18. yüzyılın sonlarında, sade ve dengeli antik sanatı ideal olarak gören eleştirmenler, bir önceki dönemin sanatını aşırı, karmaşık ve gösterişli buldular. Ona "barok" dediler; yani tuhaf, düzensiz, ölçüsüz.

Ancak zamanla bu kelime olumsuz anlamını yitirdi. Bugün "Barok", kabaca 1600 ile 1750 arasındaki Avrupa sanatını tanımlayan bir dönem adıdır.

Barok sanatın bazı ortak özellikleri vardır. Hareket, durağanlığın yerini alır. Kompozisyonlar düz çizgiler yerine çaprazlar ve eğriler üzerine kurulur. Işık ve gölge arasındaki karşıtlık güçlenir. Resim, heykel ve mimari çoğu zaman bir araya gelerek tek bir büyük gösteri oluşturur.

En önemlisi, Barok sanat izleyiciyi sahneye dahil eder. Figürler çerçeveden taşacakmış gibi görünür, tavanlar göğe açılır, heykeller sanki bizimle aynı mekânda nefes alır.`,
  },
  {
    id: "p08",
    pageNumber: 8,
    type: "text",
    content: `Barok'un doğduğu yer Roma'ydı. Papalar, kenti Katolik dünyasının görkemli başkenti haline getirmek için büyük yapım projelerine giriştiler. Yeni kiliseler, meydanlar, çeşmeler ve saraylar inşa edildi.

Cizvit tarikatının Roma'daki ana kilisesi olan Il Gesù, bu yeni anlayışın erken örneklerinden biridir. Geniş tek bir nefi, büyük kubbesi ve görkemli cephesiyle, kalabalık cemaatleri bir araya getirmek ve vaazları herkesin duyabilmesini sağlamak için tasarlanmıştı. Bu plan, sonraki yüzyıllarda dünyanın pek çok yerinde inşa edilen kiliselere örnek oldu.

Kilisenin tavanı ise daha sonra, 17. yüzyılın ikinci yarısında boyandı. Ressam Giovanni Battista Gaulli'nin yaptığı bu tavan resminde, figürler bulutların arasında göğe yükselir. Bazı figürler ve bulutlar tavanın mimari çerçevesinin dışına taşar. İzleyici, tavanın bir resim mi yoksa gerçekten göğe açılan bir boşluk mu olduğunu bir an ayırt edemez.

Bu yanılsama, Barok sanatın en sevdiği oyunlardan biriydi. Resim, mimari ve heykel birlikte çalışarak sınırları belirsizleştirir, izleyiciyi büyülü bir dünyanın içine çeker.`,
  },
  {
    id: "p09",
    pageNumber: 9,
    type: "text",
    content: `16. yüzyılın sonlarında Roma'da, sanatın yeni yönünü belirleyecek iki farklı yol ortaya çıktı.

Birinci yol, Bologna'dan gelen Carracci ailesiyle temsil edildi. Annibale Carracci ve akrabaları, Rönesans büyük ustalarının, özellikle Raphael ve Michelangelo'nun çizim gücünü, Venedik resminin renkleriyle birleştirmeye çalıştılar. Bologna'da kurdukları akademide, doğadan ve canlı modellerden çizim yapmanın önemini vurguladılar.

Annibale Carracci'nin Roma'daki Farnese Sarayı'nın bir galerisinin tavanına yaptığı resimler, antik tanrıların aşk hikâyelerini anlatır. Bu tavan, resimli çerçeveler, sahte heykeller ve gökyüzü parçalarından oluşan karmaşık bir yanılsama düzeni içinde kurulmuştur. Barok tavan resminin en önemli öncülerinden biri kabul edilir.

İkinci yol ise çok daha radikaldi. Bu yol, idealize edilmiş güzellik yerine gerçeğin kendisini, en çıplak ve en sert haliyle gösterme cesaretinden geçiyordu.

Bu yolu açan ressam, sanat tarihinin en tartışmalı ve en etkili figürlerinden biri olacaktı: Caravaggio.`,
  },
  {
    id: "p10",
    pageNumber: 10,
    type: "chapter",
    chapterNumber: 2,
    title: "Karanlıktaki Işık",
    subtitle: "Caravaggio",
  },
  {
    id: "p11",
    pageNumber: 11,
    type: "text",
    title: "Karanlıktaki Işık",
    content: `Michelangelo Merisi, doğduğu yerin adıyla bilinen Caravaggio, 1571'de Milano'da doğdu. Genç yaşta Roma'ya geldi ve kısa sürede kentin en çok konuşulan ressamlarından biri oldu.

Caravaggio'nun sanatı, iki temel özelliğiyle dönemin bütün kurallarını sarstı. Birincisi gerçekçiliğiydi. Kutsal figürleri, sokaklarda karşılaşılabilecek sıradan insanlar gibi resmetti. Azizlerin ayakları kirli, elleri nasırlı, yüzleri yorgundu. Modellerini çoğu zaman Roma'nın sokaklarından, meyhanelerinden seçtiği anlatılır.

İkincisi, ışığı kullanış biçimiydi. Caravaggio'nun resimlerinde sahne çoğu zaman neredeyse tamamen karanlıktır. Tek bir yönden gelen güçlü bir ışık, figürlerin yüzlerini, ellerini ve bedenlerinin bazı bölümlerini keskin bir biçimde aydınlatır. Geri kalan her şey gölgede kaybolur.

Işık ve gölge arasındaki bu sert karşıtlığa "chiaroscuro", aşırı karanlık ve dramatik kullanımına ise "tenebrizm" adı verilir. Bu teknik, sahneyi bir tiyatro sahnesine dönüştürür. Işık, izleyicinin bakması gereken yeri gösterir.

Caravaggio'nun ışığı, yalnızca görsel bir etki değildi. Çoğu zaman ilahi olanın, karanlık bir dünyaya aniden giren bir lütfun simgesiydi.`,
  },
  {
    id: "p12",
    pageNumber: 12,
    type: "text",
    content: `Caravaggio'nun ününü kesinleştiren eserler, Roma'daki San Luigi dei Francesi Kilisesi'nin Contarelli Şapeli için yaptığı tablolardır. Bu tabloların en ünlüsü "Aziz Matta'nın Çağrılışı"dır.

Sahne, karanlık bir odada geçer. Masa başında oturan bir grup adam, para sayar. Bunlardan biri, vergi toplayıcısı Matta'dır. Sağ taraftan İsa içeri girer ve elini uzatarak Matta'yı işaret eder. İsa'nın el hareketi, Michelangelo'nun Sistina Şapeli'ndeki Âdem'in elini hatırlatır.

İsa'nın arkasından, yukarıdaki görünmeyen bir pencereden giren güçlü bir ışık huzmesi odayı keser. Bu ışık, İsa'nın elinin işaret ettiği yöne, Matta'ya doğru akar. Matta, şaşkınlık içinde kendini gösterir: "Ben mi?"

Bu sahnede kutsal bir an, sıradan bir gündelik ortamın içinde gerçekleşir. Figürler, Caravaggio'nun döneminin kıyafetlerini giyer. Sanki bu olay, izleyicinin yaşadığı dünyada, bir meyhanenin köşesinde yaşanmaktadır.

Bu yakınlık, Karşı Reform'un istediği etkiyi tam olarak yaratıyordu: İnanç, insanların gündelik hayatının bir parçasıydı. Kutsal olan, herkesin kapısını çalabilirdi.`,
  },
  {
    id: "p13",
    pageNumber: 13,
    type: "text",
    content: `Caravaggio'nun gerçekçiliği her zaman takdir görmedi. Bazı eserleri, onları sipariş eden kiliseler tarafından reddedildi.

Bunlardan biri, "Meryem'in Ölümü" adlı büyük tablodur. Caravaggio bu sahnede Meryem'i, şişmiş karnı ve çıplak ayaklarıyla, yatağa uzanmış cansız bir kadın olarak gösterdi. Havariler başlarını eğmiş, sessizce ağlar. Hiçbir melek, hiçbir ilahi işaret yoktur. Yalnızca insani bir yas vardır.

Tablo, sipariş eden kilise tarafından uygunsuz bulunarak kabul edilmedi. Ancak dönemin genç ressamlarından Rubens, bu eserin değerini hemen fark etti. Onun tavsiyesiyle tablo Mantova Dükü tarafından satın alındı. Bugün Paris'teki Louvre Müzesi'ndedir.

Caravaggio'nun hayatı da eserleri kadar çalkantılıydı. Sık sık kavgalara karıştı. 1606'da bir kavgada bir adamın ölümüne neden olduktan sonra Roma'dan kaçmak zorunda kaldı.

Hayatının son yıllarını Napoli, Malta ve Sicilya arasında, sürekli kaçarak geçirdi. Bu yıllarda yaptığı resimler daha da karanlık, daha da yalın bir hal aldı. 1610'da, Roma'ya dönmek için yola çıktığında, otuz sekiz yaşında öldü.`,
  },
  {
    id: "p14",
    pageNumber: 14,
    type: "text",
    content: `Caravaggio kısa bir hayat yaşadı. Ne bir atölye kurdu ne de öğrenci yetiştirdi. Ama etkisi, ölümünden sonra bütün Avrupa'ya yayıldı.

İtalya'da, İspanya'da, Fransa'da ve Hollanda'da pek çok ressam onun ışık kullanımını ve gerçekçiliğini benimsedi. Bu ressamlara "Caravaggistler" adı verilir.

Özellikle Hollanda'nın Utrecht kentinden Roma'ya gelen ressamlar, Caravaggio'nun üslubunu kuzeye taşıdı. Onların aracılığıyla bu etki, sonraki kuşaklarda Rembrandt gibi büyük ustalara kadar ulaştı.

Caravaggio'nun açtığı yol, sanatta idealleştirilmiş güzellik ile çıplak gerçeklik arasındaki tartışmayı da başlattı. Ressam, gördüğünü olduğu gibi mi göstermeliydi, yoksa onu güzelleştirmeli miydi? Bu soru, sonraki yüzyıllar boyunca sanat dünyasını meşgul etti.

Caravaggio'dan sonra resim, bir daha eskisi gibi olmadı. Karanlık artık yalnızca bir boşluk değil, ışığın anlamını ortaya çıkaran güçlü bir unsurdu.

Bir sonraki bölümde, Caravaggio'nun mirasını en güçlü biçimde devralan ressamlardan birine bakıyoruz. Bu ressam, döneminin sanat dünyasında yer edinmeyi başaran ender kadınlardan biriydi.`,
  },
  {
    id: "p15",
    pageNumber: 15,
    type: "chapter",
    chapterNumber: 3,
    title: "Bir Kadının Fırçası",
    subtitle: "Artemisia Gentileschi",
  },
  {
    id: "p16",
    pageNumber: 16,
    type: "text",
    title: "Bir Kadının Fırçası",
    content: `17. yüzyılda bir kadının profesyonel bir ressam olması son derece zordu. Kadınların sanat akademilerine girmesi, çıplak modellerden çizim yapması ve büyük sipariş alması önünde pek çok engel vardı. Ressam olan kadınlar genellikle ressam bir babanın ya da kocanın atölyesinde yetişebiliyordu.

Artemisia Gentileschi, 1593'te Roma'da doğdu. Babası Orazio Gentileschi, Caravaggio'nun üslubundan etkilenen tanınmış bir ressamdı. Artemisia, resim eğitimini babasının atölyesinde aldı ve yeteneğini çok genç yaşta gösterdi.

Artemisia'nın gençliği, sonradan hayatının ve eserlerinin yorumlanmasında önemli bir yer tutacak bir olayla sarsıldı. Babasının birlikte çalıştığı bir ressama karşı açılan dava, Roma'da büyük yankı uyandırdı. Bu dava sırasında Artemisia, ağır sorgulamalara maruz kaldı.

Davanın ardından Artemisia Floransa'ya taşındı. Bu taşınma, onun sanat hayatında yeni bir sayfa açtı. Floransa'da, Medici ailesinin himayesine girdi ve dönemin önemli sanatçıları ve düşünürleriyle tanıştı.

1616'da Floransa'daki çizim sanatları akademisine kabul edildi. Bu akademiye üye olan ilk kadın olarak tarihe geçti.`,
  },
  {
    id: "p17",
    pageNumber: 17,
    type: "text",
    content: `Artemisia'nın en ünlü eseri, "Yudit Holofernes'in Başını Keserken" adlı tablodur. Bu tablonun bir versiyonu bugün Floransa'daki Uffizi Galerisi'nde sergilenmektedir.

Tablo, Eski Ahit'te geçen bir hikâyeyi anlatır. Yahudi bir dul olan Yudit, kentini kuşatan düşman komutanı Holofernes'in çadırına girer ve onu öldürerek halkını kurtarır.

Bu konu, pek çok ressam tarafından resmedilmişti. Caravaggio da aynı sahneyi resmetmişti. Ancak onun Yudit'i, işi yaparken neredeyse tiksintiyle geri çekilen genç bir kızdır.

Artemisia'nın Yudit'i ise farklıdır. Kararlı, güçlü ve kendinden emindir. Hizmetçisiyle birlikte, mücadele eden Holofernes'i yatağa bastırır. Kollarındaki kaslar gerilmiştir. Bu bir tereddüt değil, bir eylem sahnesidir.

Caravaggio'dan öğrendiği keskin ışık ve karanlık zemin, sahnenin dramını güçlendirir. Ama Artemisia bu dili, kendi bakış açısıyla yeniden kurar. Kadın figürleri pasif birer güzellik nesnesi değil, hikâyenin asıl kahramanlarıdır.

Bu tablo, yüzyıllar sonra yeniden keşfedildiğinde, sanat tarihinin en güçlü eserlerinden biri olarak kabul gördü.`,
  },
  {
    id: "p18",
    pageNumber: 18,
    type: "text",
    content: `Artemisia'nın eserlerinde kadın kahramanlar sık sık karşımıza çıkar. Yudit, Kleopatra, Lucretia, Batşeba, Mecdelli Meryem… Bu figürler çoğu zaman cesaret, acı, inanç ya da kararlılık anlarında gösterilir.

Artemisia, kariyeri boyunca Floransa, Roma, Venedik, Napoli ve Londra'da çalıştı. Londra'da, babasının da saray ressamı olarak hizmet verdiği İngiltere Kralı I. Charles'ın sarayında bulundu. Mektuplarından, kendi değerini bilen ve hamileriyle pazarlık yapmaktan çekinmeyen bir sanatçı olduğu anlaşılır.

Bu mektuplardan birinde, bir kadının neler yapabileceğini eserleriyle göstereceğini yazdığı bilinir. Bu ifade, onun sanat dünyasındaki duruşunu özetler gibidir.

Artemisia'nın Londra döneminde yaptığı bir otoportrede, kendini "Resim Sanatının Alegorisi" olarak resmetti. Sanatçı, bir elinde fırça, öbüründe palet, tuvale doğru eğilmiş halde çalışırken görülür. Böylece hem bir kadın hem bir sanatçı olarak, resmin kendisini temsil etme hakkını kendine verdi.

Bu tablo bugün İngiliz Kraliyet Koleksiyonu'ndadır.`,
  },
  {
    id: "p19",
    pageNumber: 19,
    type: "text",
    content: `Artemisia Gentileschi, yaşadığı dönemde tanınan ve saygı gören bir ressamdı. Ancak ölümünden sonra, pek çok kadın sanatçı gibi uzun süre unutuldu. Bazı eserleri, başka ressamlara, hatta babasına atfedildi.

20. yüzyılın ikinci yarısında sanat tarihçileri, sanat tarihinin büyük ölçüde erkek sanatçılar üzerinden yazıldığını sorgulamaya başladı. Bu yeni bakışla birlikte Artemisia yeniden keşfedildi. Eserleri büyük sergilerde gösterildi, hayatı kitaplara ve filmlere konu oldu.

Bugün Artemisia, yalnızca bir kadın ressam olarak değil, Barok döneminin en güçlü ve en özgün ressamlarından biri olarak anılır.

Onun hikâyesi bize sanat tarihinin de bir hafızası olduğunu, ama bu hafızanın her zaman eksiksiz olmadığını hatırlatır. Bazı isimler unutulur, bazı eserler yanlış kişilere atfedilir. Sanat tarihini yeniden okumak, bu boşlukları fark etmekle başlar.

Artemisia'nın fırçası, Barok'un karanlık sahnelerine yeni bir ses kattı: cesur, kararlı ve kendinden emin bir ses.

Bir sonraki bölümde, Barok Roma'nın en büyük heykeltıraşına bakıyoruz. Onun elinde mermer, neredeyse taş olmaktan çıkacaktı.`,
  },
  {
    id: "p20",
    pageNumber: 20,
    type: "chapter",
    chapterNumber: 4,
    title: "Mermerin Tiyatrosu",
    subtitle: "Bernini ve Barok Roma",
  },
  {
    id: "p21",
    pageNumber: 21,
    type: "text",
    title: "Mermerin Tiyatrosu",
    content: `Gian Lorenzo Bernini, 1598'de Napoli'de doğdu. Babası bir heykeltıraştı ve ailesiyle birlikte genç yaşta Roma'ya taşındı. Bernini, çocuk yaşta gösterdiği olağanüstü yetenekle kısa sürede dikkat çekti.

Bernini'nin hayatı, Barok Roma'nın kendisiyle iç içe geçti. Yaklaşık altmış yıl boyunca papalar için çalıştı, kentin meydanlarını, kiliselerini ve çeşmelerini biçimlendirdi. Bugün Roma'yı gezen biri, neredeyse her adımda onun izine rastlar.

Bernini'nin genç yaşta yaptığı heykeller, Roma'daki Borghese Galerisi'nde bir araya getirilmiştir. Bunlardan biri, "Davut" heykelidir.

Donatello'nun Davut'u zaferden sonraki sakin anı, Michelangelo'nun Davut'u savaştan önceki gerilimi gösteriyordu. Bernini'nin Davut'u ise tam eylemin ortasındadır. Bedeni sapanını fırlatmak üzere bükülmüş, dudaklarını sıkıca ısırmış, gözünü hedefe dikmiştir.

Bu heykelin etrafında dolaşan izleyici, Davut'un taşı fırlatacağı yönü hisseder. Golyat heykelde yoktur, ama izleyicinin bulunduğu yerdedir. Böylece izleyici, istemeden sahnenin bir parçası olur.

Bernini'nin sanatı, heykeli bir tiyatro sahnesine dönüştürdü.`,
  },
  {
    id: "p22",
    pageNumber: 22,
    type: "text",
    content: `Bernini'nin genç dönem başyapıtlarından bir diğeri, yine Borghese Galerisi'ndeki "Apollon ve Daphne" heykelidir.

Heykel, Romalı şair Ovidius'un anlattığı bir mitolojik hikâyeye dayanır. Tanrı Apollon, peri Daphne'ye âşık olur ve onu kovalar. Daphne, Apollon'dan kaçmak için babası olan nehir tanrısına yalvarır. Tam Apollon ona ulaştığı anda, Daphne bir defne ağacına dönüşmeye başlar.

Bernini bu dönüşüm anını mermerde yakalar. Daphne'nin parmak uçlarından yapraklar, ayaklarından kökler filizlenir. Bedeninin bir bölümü ağaç kabuğuyla sarılmaya başlamıştır. Apollon'un eli, Daphne'nin artık kabuğa dönüşen beline dokunur.

Bu heykelde mermer, inanılmaz bir incelikle işlenmiştir. Yapraklar o kadar incedir ki, ışık içlerinden geçer. Saçlar rüzgârda savrulur, bedenler havada süzülür gibidir. Ağır ve sert bir taş, hafif, yumuşak ve canlı bir şeye dönüşmüştür.

Bernini, heykeli bir anlatı haline getirir. İzleyici heykelin etrafında dolaştıkça hikâye adım adım açılır. Bir yandan kovalayan tanrıyı, öbür yandan dönüşen periyi görür.`,
  },
  {
    id: "p23",
    pageNumber: 23,
    type: "text",
    content: `Bernini'nin en ünlü eserlerinden biri, Roma'daki Santa Maria della Vittoria Kilisesi'nde bulunan Cornaro Şapeli'dir. Bu şapelin merkezinde "Azize Teresa'nın Vecdi" adlı heykel grubu yer alır.

İspanyol rahibe Avilalı Teresa, yazılarında ilahi bir deneyimini anlatmıştı. Bu deneyimde bir melek, altın bir okla onun kalbini deler ve Teresa, büyük bir acı ve aynı zamanda tarifsiz bir mutlulukla dolar.

Bernini bu anı mermerde canlandırır. Teresa, bir bulutun üzerinde, başı geriye düşmüş, gözleri yarı kapalı, ağzı hafifçe açık halde uzanır. Önünde genç bir melek, elinde okla gülümser. Teresa'nın elbisesinin kıvrımları, içindeki fırtınayı dışarıya taşır.

Heykel grubunun arkasında, yukarıdan gizli bir pencereden süzülen gün ışığı, altın yaldızlı ışınlarla birleşir. Şapelin iki yanında ise sanki tiyatro localarında oturan, bu sahneyi izleyen ve tartışan Cornaro ailesinin üyelerinin heykelleri vardır.

Bernini burada mimariyi, heykeli, resmi ve ışığı birleştirerek tek bir bütün yaratır. Bu, Barok sanatın en büyük hedeflerinden biriydi: Bütün sanatların birlikte çalıştığı bir gösteri.`,
  },
  {
    id: "p24",
    pageNumber: 24,
    type: "text",
    content: `Bernini'nin en büyük projesi, Vatikan'daki Aziz Petrus Bazilikası ve önündeki meydan oldu.

Bazilikanın içinde, Aziz Petrus'un mezarının üzerinde, Bernini'nin tasarladığı dev bronz bir baldaken yükselir. Spiral biçimli dört bronz sütunun taşıdığı bu yapı, bazilikanın uçsuz bucaksız iç mekânının ortasında, izleyicinin gözünü kutsal merkeze yönlendirir.

Bazilikanın önündeki meydan ise Bernini'nin en görkemli tasarımlarından biridir. Meydanı iki yandan saran dev sütunlu galeriler, kilisenin kollarıyla dünyayı kucaklaması fikrini anlatır. Galerilerin üzerinde yüzlerce aziz heykeli dizilidir.

Roma'nın Navona Meydanı'ndaki "Dört Nehir Çeşmesi" de Bernini'nin eseridir. Çeşmenin merkezinde yükselen antik Mısır dikilitaşının altında, dört kıtanın büyük nehirlerini temsil eden dev figürler yer alır.

Bernini'nin döneminde Roma'da bir başka büyük mimar da çalışıyordu: Francesco Borromini. Borromini'nin kıvrımlı duvarları ve karmaşık geometrisiyle San Carlo alle Quattro Fontane Kilisesi, Barok mimarinin en özgün örneklerinden biridir. İki sanatçı arasındaki rekabet, Roma'nın en ünlü sanat hikâyelerinden biri haline geldi.

Bernini 1680'de öldüğünde, Roma'yı adeta kendi sahnesine dönüştürmüştü.`,
  },
  {
    id: "p25",
    pageNumber: 25,
    type: "chapter",
    chapterNumber: 5,
    title: "Etin ve Rengin Coşkusu",
    subtitle: "Rubens ve Flandre",
  },
  {
    id: "p26",
    pageNumber: 26,
    type: "text",
    title: "Etin ve Rengin Coşkusu",
    content: `Barok sanat yalnızca İtalya'da değil, Avrupa'nın pek çok yerinde gelişti. Kuzeyde, bugünkü Belçika'da yer alan Flandre bölgesi, bu dönemde Katolik İspanya'nın yönetimi altındaydı. Bölgenin en önemli kenti Anvers, büyük bir sanat merkeziydi.

Bu kentin en büyük ressamı Peter Paul Rubens'tir. 1577'de doğan Rubens, gençliğinde sekiz yıl kadar İtalya'da yaşadı. Burada antik heykelleri, Michelangelo'nun ve Venedikli ustaların eserlerini, Caravaggio'nun yeni resimlerini yakından inceledi.

Anvers'e döndüğünde, bu bilgileri kendi coşkulu üslubunda birleştirdi. Rubens'in resimleri, hareket, renk ve enerjiyle doludur. Figürler kıvrılır, döner, birbirine dolanır. Kumaşlar dalgalanır, atlar şahlanır, gökyüzü hareketlenir.

Rubens'in figürleri, özellikle kadın bedenleri, dolgun ve canlıdır. Bu bedenlerin pembe ve sıcak tonlarla resmedilmiş tenleri, neredeyse nefes alıyormuş gibi görünür. Rubens'in bu tarzı o kadar karakteristiktir ki, dolgun ve canlı kadın bedenlerini anlatmak için onun adından türetilen bir sıfat bile kullanılır.

Rubens için resim, yaşamın kendisinin bir kutlamasıydı.`,
  },
  {
    id: "p27",
    pageNumber: 27,
    type: "text",
    content: `Rubens'in Anvers'e döndükten sonra yaptığı ilk büyük eserler, kentin katedrali için yaptığı iki büyük sunak resmidir: "Haçın Kaldırılışı" ve "Haçtan İndiriliş".

"Haçın Kaldırılışı" tablosunda, kaslı adamlar İsa'nın çivilendiği ağır haçı kaldırmak için bütün güçleriyle uğraşır. Kompozisyon, güçlü bir çapraz çizgi üzerine kurulmuştur. Haç, sanki tam o anda, izleyicinin gözünün önünde yükselmektedir.

Bu resimde Michelangelo'nun güçlü bedenleri, Caravaggio'nun dramatik ışığı ve Venedik'in zengin renkleri bir araya gelir. Ama ortaya çıkan, tamamen Rubens'e ait bir enerjidir.

"Haçtan İndiriliş" ise daha sakin ve daha hüzünlüdür. İsa'nın solgun bedeni, beyaz bir örtünün üzerinde, yakınlarının kollarına doğru kayar. Bedenin çizdiği uzun çapraz çizgi, sahnenin tüm duygusunu taşır.

Bu iki eser, Rubens'i kısa sürede Kuzey Avrupa'nın en aranan ressamı yaptı. Siparişler o kadar arttı ki, Rubens büyük bir atölye kurdu. Pek çok yardımcısı ve öğrencisi, onun tasarladığı kompozisyonları onunla birlikte resmetti.`,
  },
  {
    id: "p28",
    pageNumber: 28,
    type: "text",
    content: `Rubens yalnızca bir ressam değil, aynı zamanda bir diplomattı. Birkaç dil konuşuyor, Avrupa'nın sarayları arasında gidip geliyordu. İspanya ile İngiltere arasındaki barış görüşmelerinde önemli görevler üstlendi. Her iki ülkenin kralı da onu şövalye unvanıyla onurlandırdı.

Rubens'in en büyük projelerinden biri, Fransa Kraliçesi Marie de' Medici için yaptığı resim dizisidir. Bu dizi, kraliçenin hayatını, mitolojik tanrılar ve alegorik figürlerle süsleyerek yirmi dört büyük tabloda anlatır. Doğumu, eğitimi, evliliği, Fransa'ya gelişi, oğlunun doğumu… Her sahne, bir tanrılar şenliği gibi resmedilmiştir.

Bu tablolar bugün Paris'teki Louvre Müzesi'nde, kendilerine ayrılmış büyük bir salonda sergilenmektedir.

Rubens'in Anvers'teki evi ve atölyesi, bugün bir müze olarak ziyaret edilebilir. Bu ev, onun hem bir sanatçı hem de bir hümanist olarak yaşadığı dünyayı yansıtır. Antik heykellerden oluşan bir koleksiyon, geniş bir kütüphane ve büyük bir atölye, aynı çatı altında bir araya gelmiştir.

Rubens, Barok ressamın yalnızca bir zanaatkâr değil, bir düşünür, bir diplomat ve bir dünya insanı olabileceğini gösterdi.`,
  },
  {
    id: "p29",
    pageNumber: 29,
    type: "text",
    content: `Rubens'in atölyesinde yetişen ressamların en ünlüsü Anthony van Dyck'tir. Van Dyck, genç yaşta Rubens'in en önemli yardımcısı oldu, ardından İtalya'da birkaç yıl geçirdi.

Van Dyck'in asıl ünü, portrelerinden gelir. 1630'ların başında İngiltere'ye gitti ve Kral I. Charles'ın saray ressamı oldu. Kralın ve sarayının portrelerini yaptı.

Van Dyck'in portrelerinde modeller zarif, uzun boylu, ağırbaşlı ve hafif melankolik görünür. Kral I. Charles'ın av sırasında atından inmiş halde gösterildiği ünlü portresi, kralı aynı anda hem rahat hem de kendinden emin bir hükümdar olarak sunar.

Van Dyck'in portre anlayışı, İngiliz portre resminin sonraki yüzyıllardaki gelişimini derinden etkiledi.

Flandre'de Rubens'ten sonra gelen bir başka önemli ressam da Jacob Jordaens'tır. Onun eserleri, köylü şölenleri, kalabalık aile sofraları ve neşeli sahnelerle doludur.

Flaman Barok'u, Rubens'in enerjisi ve Van Dyck'in zarafetiyle, İtalyan Barok'unun kuzeydeki en parlak yankısı oldu. Kuzeyin bu Katolik kesiminin hemen yanında ise bambaşka bir dünya gelişiyordu: Protestan Hollanda.`,
  },
  {
    id: "p30",
    pageNumber: 30,
    type: "chapter",
    chapterNumber: 6,
    title: "Sarayın Aynası",
    subtitle: "Velázquez ve İspanya'nın altın çağı",
  },
  {
    id: "p31",
    pageNumber: 31,
    type: "text",
    title: "Sarayın Aynası",
    content: `17. yüzyılda İspanya, büyük bir imparatorluğun merkeziydi. Ama aynı zamanda ekonomik ve siyasi zorluklarla boğuşan bir ülkeydi. Bu çelişkili dönem, İspanyol sanatının "altın çağı" olarak anılır.

İspanyol Barok resmi, derin bir dindarlıkla şekillendi. Francisco de Zurbarán, beyaz cüppeli keşişleri, sade arka planlar önünde, neredeyse heykel gibi resmetti. Onun natürmortlarında, bir masanın üzerine dizilmiş birkaç kap ya da meyve, sessiz bir dua gibi görünür.

Sevilla'dan Bartolomé Esteban Murillo ise yumuşak, sıcak ve şefkatli bir üslup geliştirdi. Meryem tasvirleri ve sokak çocuklarını gösteren tabloları büyük sevgi gördü.

Ama İspanyol altın çağının en büyük ressamı, Diego Velázquez'tir.

Velázquez, 1599'da Sevilla'da doğdu. Gençliğinde, Caravaggio'nun gerçekçiliğinden etkilenen sade mutfak sahneleri ve gündelik hayat resimleri yaptı. Bu resimlerde, bir yumurta pişiren yaşlı bir kadının ya da su satan bir adamın yüzü, büyük bir ciddiyet ve dikkatle resmedilmiştir.

Yirmili yaşlarının başında Madrid'e gitti ve Kral IV. Felipe'nin saray ressamı oldu. Hayatının geri kalanını bu sarayda geçirecekti.`,
  },
  {
    id: "p32",
    pageNumber: 32,
    type: "text",
    content: `Velázquez, saray ressamı olarak kralın, kraliçenin, prenslerin ve saray mensuplarının portrelerini yaptı. Ama onun portreleri, yalnızca resmi birer temsil değildi.

Velázquez, sarayda yaşayan cüceleri ve soytarıları da resmetti. Bu insanlar, sarayda eğlendirici olarak görülüyordu. Velázquez ise onları, aynı ciddiyet, aynı saygı ve aynı psikolojik derinlikle resmetti. Bu portrelerde, toplumun kenarında kalan insanların onuru ve iç dünyası görünür hale gelir.

Velázquez iki kez İtalya'ya gitti. İkinci yolculuğunda Roma'da, Papa X. Innocentius'un portresini yaptı. Kırmızı bir koltukta oturan papa, kırmızı bir başlık ve pelerin giymiştir. Yüzündeki şüpheci, keskin ve neredeyse tehditkâr bakış, portrenin en etkileyici unsurudur. Papanın bu portreyi görünce "fazla gerçek" dediği anlatılır.

Velázquez'in bir başka ünlü eseri, "Breda'nın Teslimi"dir. Bu tablo, İspanyol ordusunun Hollanda'daki Breda kentini ele geçirmesini anlatır. Ama sahne, bir zafer gösterisi değil, bir saygı anıdır. Galip komutan, yenilen komutanın kentin anahtarını teslim etmesine izin verirken, onun omzuna dostça elini koyar.

Velázquez'in sanatı, gücün değil, insanın resmidir.`,
  },
  {
    id: "p33",
    pageNumber: 33,
    type: "text",
    content: `Velázquez'in en ünlü eseri ve sanat tarihinin en çok tartışılan tablolarından biri, 1656'da yaptığı "Las Meninas", yani "Nedimeler"dir. Bu büyük tablo bugün Madrid'deki Prado Müzesi'ndedir.

Tablonun ortasında, beş yaşındaki küçük prenses Margarita durur. Etrafında nedimeleri, bir cüce, bir çocuk ve bir köpek yer alır. Solda, büyük bir tuvalin önünde Velázquez'in kendisi, elinde fırçasıyla, izleyiciye doğru bakar.

Arka duvarda küçük bir ayna vardır. Bu aynada kral ve kraliçenin yansıması görülür. Yani kral ve kraliçe, tam bizim durduğumuz yerde, sahneyi izleyen kişilerin bulunduğu noktadadır. Belki de Velázquez'in resmettiği tuval, onların portresidir.

Peki biz kimiz? Tabloya bakan izleyici, aynı anda kral ve kraliçenin yerinde durur. Bakılan ile bakan, resim ile gerçeklik, sanatçı ile modeli arasındaki sınırlar belirsizleşir.

Arka plandaki açık kapıda, ışığın içinde duran bir adam, sahneye son bir derinlik katar.

Las Meninas, bir resmin ne olduğu, kimin kime baktığı ve sanatçının bu oyundaki yeri üzerine düşündüren bir bilmecedir.`,
  },
  {
    id: "p34",
    pageNumber: 34,
    type: "text",
    content: `Las Meninas'ta Velázquez'in göğsünde kırmızı bir haç görülür. Bu haç, İspanya'nın en saygın şövalye tarikatlarından birinin işaretidir. Velázquez bu unvanı, ölümünden kısa bir süre önce aldı. Haç, tabloya sonradan eklenmiştir.

Bu ayrıntı, Velázquez için çok önemliydi. O dönemde ressamlık, el işi bir zanaat olarak görülüyor, soylu bir uğraş sayılmıyordu. Velázquez, hayatı boyunca resmin bir zanaat değil, bir sanat, bir düşünce faaliyeti olduğunu kanıtlamaya çalıştı. Las Meninas'ta kendini, kraliyet ailesiyle aynı sahnede göstermesi de bu iddianın bir parçasıydı.

Velázquez'in resim tekniği de döneminin çok ilerisindeydi. Yakından bakıldığında, giysilerdeki parıltılar, saçlardaki ışıklar, yalnızca birkaç serbest fırça darbesinden oluşur. Ama birkaç adım geri çekildiğinde, bu darbeler birden canlı bir gerçekliğe dönüşür.

Bu teknik, yaklaşık iki yüz yıl sonra İzlenimci ressamları derinden etkiledi. Fransız ressam Édouard Manet, Velázquez'i "ressamların ressamı" olarak tanımladı.

20. yüzyılda ise Pablo Picasso, Las Meninas üzerine onlarca farklı yorum resmetti. Velázquez'in sorduğu sorular, yüzyıllar sonra bile sanatçıları düşündürmeye devam ediyordu.`,
  },
  {
    id: "p35",
    pageNumber: 35,
    type: "chapter",
    chapterNumber: 7,
    title: "Gündelik Hayatın Işığı",
    subtitle: "Hollanda'nın altın çağı",
  },
  {
    id: "p36",
    pageNumber: 36,
    type: "text",
    title: "Gündelik Hayatın Işığı",
    content: `17. yüzyılın başlarında, kuzeydeki Hollanda eyaletleri İspanya'ya karşı uzun bir bağımsızlık mücadelesi verdi ve sonunda bağımsız bir cumhuriyet kurdu. Bu yeni ülke, kısa sürede dünyanın en zengin ticaret güçlerinden biri haline geldi.

Hollanda Protestandı ve kiliselerinde dini resimlere pek yer verilmiyordu. Ülkede güçlü bir kraliyet sarayı ya da büyük soylu aileler de yoktu. Peki o zaman sanatçılar kimin için resim yapacaktı?

Cevap, zenginleşen kentli orta sınıftı. Tüccarlar, zanaatkârlar, esnaf ve memurlar evlerini süslemek için resim satın alıyordu. Ressamlar, sipariş beklemek yerine, resimlerini önceden yapıp pazarlarda ve dükkânlarda satıyordu. Sanat, ilk kez bu ölçekte serbest bir piyasaya açılıyordu.

Bu yeni alıcılar, büyük dini ya da mitolojik sahneler yerine, kendi dünyalarını görmek istiyordu: evlerinin içi, kentlerinin sokakları, ülkelerinin manzaraları, masalarındaki yiyecekler, kendi yüzleri.

Böylece Hollanda'da, sonradan ayrı türler olarak gelişecek resim alanları yükseldi: portre, manzara, natürmort ve gündelik hayat sahneleri. Hollanda resminin altın çağı, sıradan hayatın şiirini keşfetti.`,
  },
  {
    id: "p37",
    pageNumber: 37,
    type: "text",
    content: `Hollanda'nın Haarlem kentinde çalışan Frans Hals, portre resmine yeni bir canlılık kattı. Hals'in modelleri, resmi ve ağırbaşlı bir duruşla değil, sanki bir anlık hareketin ortasında yakalanmış gibi görünür. Gülümser, başlarını çevirir, sohbet eder gibidir.

Londra'daki Wallace Koleksiyonu'nda bulunan "Gülen Süvari" portresi, bu canlılığın en ünlü örneklerinden biridir. Hals'in hızlı ve serbest fırça darbeleri, yüzyıllar sonra Velázquez'le birlikte İzlenimcilerin hayranlığını kazanacaktı.

Hollanda ressamlarının çok sevdiği bir başka tür, natürmortlardı. Masaların üzerine dizilmiş meyveler, kadehler, ekmekler, deniz kabukları, çiçekler büyük bir ustalıkla resmedildi.

Bu natürmortların bir bölümü, "vanitas" adı verilen bir türe aittir. Bu Latince kelime, "boşluk" ya da "geçicilik" anlamına gelir. Bu resimlerde kafatasları, sönmüş mumlar, kum saatleri, solan çiçekler ve çürümeye başlayan meyveler yer alır. Hepsi, dünyevi zevklerin ve hayatın geçici olduğunu hatırlatır.

Manzara ressamları da, Jacob van Ruisdael gibi, Hollanda'nın düz ovalarını, geniş gökyüzünü ve değirmenlerini büyük bir şiirsellikle resmettiler. Gökyüzü, bu resimlerde çoğu zaman tablonun büyük bölümünü kaplar.`,
  },
  {
    id: "p38",
    pageNumber: 38,
    type: "text",
    content: `Hollanda'nın altın çağının en gizemli ressamlarından biri, Delft kentinde yaşayan Johannes Vermeer'dir.

Vermeer'in hayatı hakkında çok az şey biliyoruz. Bugün kendisine atfedilen tablo sayısı yalnızca otuz beş civarındadır. Bu tabloların çoğu, küçük boyutlu ve sessiz iç mekân sahneleridir.

Vermeer'in tablolarında genellikle bir ya da iki kişi, bir odanın içinde, sol taraftaki bir pencereden giren yumuşak bir ışıkla aydınlanır. Bir kadın mektup okur, bir başkası terazi tutar, bir diğeri süt döker. Zaman sanki durmuştur.

Amsterdam'daki Rijksmuseum'da bulunan "Sütçü Kız", bu sessizliğin en güzel örneklerinden biridir. Bir hizmetçi kadın, bir kaptan diğerine dikkatle süt döker. Masadaki ekmeklerin üzerinde küçük ışık noktaları parlar. Sıradan bir an, neredeyse kutsal bir sükûnete bürünür.

Lahey'deki Mauritshuis Müzesi'nde bulunan "İnci Küpeli Kız" ise belki de Vermeer'in en ünlü eseridir. Koyu bir arka plan önünde, başını omzunun üzerinden çeviren genç bir kız, izleyiciye bakar. Dudakları hafifçe aralanmıştır. Kulağındaki inci, tek bir ışık noktasıyla parlar.

Bu kızın kim olduğunu bilmiyoruz. Belki de bu bilinmezlik, onu bu kadar unutulmaz kılan şeydir.`,
  },
  {
    id: "p39",
    pageNumber: 39,
    type: "text",
    content: `Vermeer'in resimlerindeki ışık ve perspektif o kadar kusursuzdur ki, bazı araştırmacılar onun "camera obscura" adı verilen optik bir aletten yararlanmış olabileceğini düşünür. Bu alet, karanlık bir kutunun içine küçük bir delikten giren ışıkla, dış dünyanın görüntüsünü bir yüzeye yansıtır. Ancak Vermeer'in bu aleti gerçekten kullanıp kullanmadığı hâlâ tartışmalıdır.

Vermeer, yaşadığı dönemde Delft'te saygı gören bir ressamdı. Ama öldükten sonra uzun süre neredeyse unutuldu. 19. yüzyılın ortalarında bir Fransız eleştirmen onun eserlerini yeniden keşfetti ve Vermeer, sanat tarihinin en sevilen ressamlarından biri haline geldi.

Hollanda'nın gündelik hayat ressamları arasında Jan Steen de özel bir yere sahiptir. Onun resimleri, kalabalık, dağınık ve neşeli evleri gösterir. Çocuklar yaramazlık yapar, yetişkinler eğlenir, kediler masadaki yemeği çalar. Bu sahneler, hem güldürür hem de hafif bir ahlak dersi verir.

Hollanda resmi, sanatın yalnızca tanrıları, kralları ve kahramanları değil, sıradan insanların sıradan anlarını da anlatabileceğini gösterdi. Bu, sanat tarihinde sessiz ama derin bir devrimdi.

Bu dünyanın en büyük ustası ise henüz sahneye çıkmadı: Rembrandt.`,
  },
  {
    id: "p40",
    pageNumber: 40,
    type: "chapter",
    chapterNumber: 8,
    title: "Rembrandt'ın Gölgesi",
    subtitle: "Işık, insan ve iç dünya",
  },
  {
    id: "p41",
    pageNumber: 41,
    type: "text",
    title: "Rembrandt'ın Gölgesi",
    content: `Rembrandt Harmenszoon van Rijn, 1606'da Hollanda'nın Leiden kentinde, bir değirmencinin oğlu olarak doğdu. Genç yaşta resim eğitimi aldı ve yirmili yaşlarının ortasında Amsterdam'a taşındı. Burada kısa sürede kentin en aranan portre ressamlarından biri oldu.

Rembrandt'ın Amsterdam'daki ilk büyük başarısı, 1632'de yaptığı "Dr. Tulp'un Anatomi Dersi" adlı grup portresidir. Bu tablo bugün Lahey'deki Mauritshuis Müzesi'ndedir.

O dönemde Amsterdam'da cerrahlar loncası, halka açık anatomi dersleri düzenliyordu. Rembrandt'ın tablosunda, Dr. Nicolaes Tulp bir kadavranın kolundaki kasları gösterirken, etrafında toplanmış cerrahlar onu dikkatle dinler.

Bu tür grup portreleri, Hollanda'da çok yaygındı. Ama çoğu zaman figürler, bir fotoğraf karesi gibi yan yana dizilirdi. Rembrandt ise bu sahneyi canlı bir an olarak kurdu. Her figür farklı bir dikkat ve merak haliyle gösterilir. Bazıları kadavraya, bazıları doktora, bazıları ise izleyiciye bakar.

Rembrandt, Caravaggio'nun ışık ve gölge anlayışını kendi diline uyarladı. Ama onun karanlığı, Caravaggio'nunkinden daha sıcak, daha yumuşak ve daha derindi.`,
  },
  {
    id: "p42",
    pageNumber: 42,
    type: "text",
    content: `Rembrandt'ın en ünlü eseri, 1642'de tamamladığı ve bugün Amsterdam'daki Rijksmuseum'un en önemli salonunda sergilenen büyük grup portresidir. Bu tablo "Gece Devriyesi" adıyla bilinir.

Tablo aslında bir gece sahnesi değildir. Amsterdam'ın sivil muhafız birliklerinden birinin üyelerini, yüzbaşı Frans Banninck Cocq ve teğmeni önderliğinde, yürüyüşe geçerken gösterir. Zamanla koyulaşan vernik katmanları tabloyu karartınca, bir gece sahnesi olduğu sanıldı ve bu ad ona yapıştı.

Rembrandt, bu grup portresini de alışılmış düzenin dışında kurdu. Figürler hareket halindedir. Biri tüfeğini doldurur, biri bayrağı kaldırır, bir köpek havlar, bir davulcu davul çalar. Kalabalığın ortasında, parlak bir ışıkla aydınlatılmış küçük bir kız çocuğu belirir.

Bu tablo, Rembrandt'ın en büyük ve en iddialı eseridir. Ancak yaygın bir efsanenin aksine, bu eser onun kariyerini bitirmedi. Rembrandt'ın sonraki yıllarda yaşadığı zorlukların sebepleri daha karmaşıktı.

Gece Devriyesi'nin kenarları, 18. yüzyılda yerleştirileceği bir salona sığması için kesildi. Bu yüzden tablo, bugün ilk yapıldığı halinden biraz daha küçüktür.`,
  },
  {
    id: "p43",
    pageNumber: 43,
    type: "text",
    content: `Rembrandt'ın hayatı, büyük başarılarla olduğu kadar büyük kayıplarla da doluydu. Eşi Saskia genç yaşta öldü. Çocuklarının çoğu bebekken hayatını kaybetti. Lüks bir hayat yaşaması, büyük bir sanat koleksiyonu oluşturması ve büyük bir ev satın alması, onu ağır borçlara soktu.

1656'da Rembrandt iflas etti. Evi, koleksiyonu ve eşyalarının çoğu satıldı. Hayatının son yıllarını daha mütevazı bir evde geçirdi.

Ama bu yıllar, Rembrandt'ın sanatının en derin dönemi oldu. Fırça darbeleri giderek serbestleşti, boya kalın katmanlar halinde sürüldü. Renkler altın, kahverengi ve kırmızı tonlarında yoğunlaştı.

Rembrandt'ın bu dönemde yaptığı en etkileyici eserlerden biri, St. Petersburg'daki Hermitage Müzesi'nde bulunan "Müsrif Oğlun Dönüşü"dür. Bu tabloda, mirasını harcayıp perişan halde eve dönen bir oğul, babasının önünde diz çöker. Yaşlı ve yarı kör baba, ellerini şefkatle oğlunun omuzlarına koyar.

Bu sahnede hiçbir abartı, hiçbir gösteriş yoktur. Yalnızca sessiz bir bağışlama ve derin bir sevgi vardır. Rembrandt, Barok'un ihtişamını, insanın iç dünyasının derinliğine dönüştürür.`,
  },
  {
    id: "p44",
    pageNumber: 44,
    type: "text",
    content: `Rembrandt'ın sanatının en dikkat çekici yanlarından biri, kendi yüzünü defalarca resmetmesidir. Hayatı boyunca yaptığı resim, gravür ve çizimlerle birlikte kendini gösteren eserlerinin sayısının seksen civarında olduğu tahmin edilir.

Bu otoportreler, bir sanatçının hayatının bir günlüğü gibidir. Gençlik dönemindeki portrelerinde Rembrandt kendini farklı kostümlerle, farklı ifadelerle dener. Başarılı olduğu yıllarda kendini zengin giysiler içinde, kendinden emin bir duruşla gösterir.

Son yıllarındaki otoportreler ise bambaşkadır. Yaşlanmış, yorulmuş, kırışmış bir yüz, izleyiciye büyük bir dürüstlükle bakar. Rembrandt kendi yaşlılığını, kayıplarını ve yorgunluğunu gizlemez. Ama bu yüzlerde aynı zamanda derin bir sükûnet ve bilgelik vardır.

Rembrandt aynı zamanda büyük bir gravür ustasıydı. Bakır levhalar üzerine yaptığı gravürler, onun eserlerinin Avrupa'nın dört bir yanına yayılmasını sağladı.

Rembrandt 1669'da Amsterdam'da öldü. Arkasında, ışık ve gölgenin yalnızca bir teknik değil, insan ruhunun bir dili olduğunu gösteren eşsiz bir miras bıraktı.`,
  },
  {
    id: "p45",
    pageNumber: 45,
    type: "chapter",
    chapterNumber: 9,
    title: "Gölgenin İhtişamı",
    subtitle: "Versay, Rokoko ve Barok'un mirası",
  },
  {
    id: "p46",
    pageNumber: 46,
    type: "text",
    title: "Gölgenin İhtişamı",
    content: `17. yüzyılın ikinci yarısında Avrupa'nın en güçlü hükümdarı, Fransa Kralı XIV. Louis'ydi. "Güneş Kral" lakabıyla anılan Louis, sanatı mutlak gücünün bir gösterisi olarak kullandı.

Louis, Paris yakınlarındaki Versay'da, babasının küçük av köşkünü dev bir saraya dönüştürdü. Versay Sarayı, mimarlar, ressamlar, heykeltıraşlar ve bahçe tasarımcılarından oluşan büyük bir ekibin ortak eseriydi.

Sarayın en ünlü bölümü, Aynalı Salon'dur. Uzun galerinin bir yanında bahçeye açılan büyük pencereler, öbür yanında bu pencerelerin karşısına yerleştirilmiş yüzlerce aynadan oluşan kemerler vardır. Tavan, ressam Charles Le Brun'ün kralın zaferlerini anlatan resimleriyle süslenmiştir. Gün ışığı aynalarda çoğalır, salonu altın ve ışıkla doldurur.

Sarayın bahçeleri ise André Le Nôtre tarafından tasarlandı. Kilometrelerce uzanan düzenli yollar, geometrik çiçek tarhları, havuzlar, çeşmeler ve heykeller, doğanın bile kralın düzenine boyun eğdiğini anlatır.

Versay, Avrupa'nın dört bir yanındaki saraylar için bir model oldu. Barok'un ihtişamı, burada en yüksek noktasına ulaştı.`,
  },
  {
    id: "p47",
    pageNumber: 47,
    type: "text",
    content: `Fransa'da Barok, İtalya'dakinden daha ölçülü ve daha klasik bir hal aldı. Bu dönemin en önemli Fransız ressamlarından Nicolas Poussin, hayatının büyük bölümünü Roma'da geçirdi.

Poussin'in resimleri, antik dünyanın sakinliğine ve düzenine yönelir. Figürler, bir sahnenin üzerinde dikkatle yerleştirilmiş gibi durur. Renkler berrak, kompozisyon dengelidir. Poussin, resmin duygulardan önce akla hitap etmesi gerektiğine inanıyordu.

Poussin'in "Arkadya'da Ben de Varım" adlı tablosunda, birkaç çoban bir mezar taşının etrafında toplanmış, üzerindeki yazıyı okumaya çalışır. Yazı, ölümün en mutlu topraklarda bile var olduğunu hatırlatır.

18. yüzyılın başlarında, XIV. Louis'nin ölümünün ardından, Fransız sanatında yeni bir hava esmeye başladı. Sarayın ağır ve resmi ihtişamı yerini daha hafif, daha zarif ve daha neşeli bir üsluba bıraktı. Bu üsluba "Rokoko" denir.

Rokoko'nun öncülerinden Antoine Watteau, ağaçların altında müzik yapan, sohbet eden, dans eden zarif çiftleri resmetti. Onun Louvre'daki "Kythira'ya Yolculuk" tablosunda, çiftler aşk adasından ayrılmak üzeredir. Sahne hem neşeli hem de hafifçe hüzünlüdür.`,
  },
  {
    id: "p48",
    pageNumber: 48,
    type: "text",
    content: `Rokoko'nun en sevimli eserlerinden biri, Jean-Honoré Fragonard'ın Londra'daki Wallace Koleksiyonu'nda bulunan "Salıncak" adlı tablosudur. Yemyeşil bir bahçede, pembe elbiseli genç bir kadın salıncakta havaya yükselir. Ayakkabılarından biri havada uçar. Pastel renkler, yumuşak ışık ve neşeli hareket, Rokoko'nun hafif ve oyunbaz ruhunu yansıtır.

İtalya'da ise Venedikli ressam Giovanni Battista Tiepolo, Barok tavan resmi geleneğini en parlak noktasına taşıdı. Almanya'daki Würzburg Sarayı'nın büyük merdiven salonunun tavanına yaptığı dev freskte, dört kıtayı temsil eden figürler, açık mavi bir gökyüzünün altında bir araya gelir.

Barok'un etkisi, Avrupa'nın sınırlarının da ötesine ulaştı. İspanyol ve Portekiz sömürgeleri aracılığıyla Latin Amerika'da, kendine özgü yerel unsurlarla zenginleşen görkemli Barok kiliseler inşa edildi.

Osmanlı İstanbul'unda da 18. yüzyılın ortalarında Avrupa Barok'unun bazı unsurları, Osmanlı mimarisinin geleneğiyle birleşti. 1748'de yapımına başlanıp 1755'te tamamlanan Nuruosmaniye Camii, bu yeni üslubun, yani "Osmanlı Barok'u" olarak anılan anlayışın ilk büyük örneği kabul edilir. Kıvrımlı hatlar, dalgalı korniş ve süslemeler, geleneksel cami planıyla bir araya gelir.

Barok, gerçek anlamda uluslararası bir sanat diliydi.`,
  },
  {
    id: "p49",
    pageNumber: 49,
    type: "text",
    content: `18. yüzyılın ikinci yarısında, Barok ve Rokoko'nun süslü dünyasına karşı güçlü bir tepki doğdu. Önceki kitaplarımızda andığımız Pompeii kazıları ve Winckelmann'ın antik sanat üzerine yazıları, sanatçıları yeniden antik dünyanın sadeliğine ve ciddiyetine yöneltti. Neoklasisizm adı verilen bu yeni akım, Barok'un aşırılığını reddetti.

Ama Barok'un mirası yok olmadı. Dramatik ışık, hareketli kompozisyon, izleyiciyi sahnenin içine çekme isteği, sonraki yüzyılların sanatında defalarca yeniden ortaya çıktı.

Romantik ressamlar, Rubens'in coşkusundan ve Rembrandt'ın derin gölgelerinden ilham aldı. İzlenimciler, Velázquez'in ve Hals'in serbest fırça darbelerinde kendi aradıklarını buldu. Bugün sinemanın ışık kullanımında, tiyatro sahnelerinde, hatta fotoğrafçılıkta bile Caravaggio'nun keskin ışığının izlerine rastlamak mümkündür.

Barok, sanatın yalnızca güzel olmakla kalmayıp etkileyici, sarsıcı ve duygusal olabileceğini gösterdi. İzleyici artık sadece seyreden değil, hisseden, katılan ve sarsılan biriydi.

Gölge, ışığın düşmanı değil, onun en büyük ortağıydı. Barok sanatçılar, karanlığın içindeki ışığı göstererek, ikisinin birlikte ne kadar güçlü olabileceğini kanıtladılar.`,
  },
  {
    id: "p50",
    pageNumber: 50,
    type: "text",
    title: "Son Söz",
    content: `Bu kitapta Roma'nın kiliselerinden Versay'ın aynalarına uzanan bir yolculuk yaptık. Caravaggio'nun karanlığında, Artemisia'nın cesaretinde, Bernini'nin mermerinde, Rubens'in renklerinde, Velázquez'in bilmecesinde, Vermeer'in sessizliğinde ve Rembrandt'ın gölgesinde, Barok'un pek çok yüzüyle karşılaştık.

Barok, bir gösteri ve ihtişam çağıydı. Ama aynı zamanda insanın iç dünyasının, acılarının, inancının ve kırılganlığının derinlemesine araştırıldığı bir dönemdi.

Barok'tan sonra sanat, Neoklasisizm'in sadeliğine, Romantizm'in tutkusuna ve Gerçekçilik'in yalın bakışına doğru ilerledi. 19. yüzyılın sonlarına gelindiğinde ise sanatçılar, yüzyıllardır süren kuralların, akademilerin ve geleneklerin kendilerini sınırladığını hissetmeye başladı.

Bir sonraki kitabımız "Kırılan Çerçeve", bu sınırların nasıl yıkıldığını anlatıyor: Sanatın bütün kuralları sorguladığı, alışılmış biçimlerin parçalandığı Modern sanatın başkaldırısını.

Gölgenin ihtişamı sona erdi. Şimdi sıra, çerçevenin kırılmasında.`,
  },
];

export const TOTAL_PAGES = BOOK_PAGES.length; // 51
