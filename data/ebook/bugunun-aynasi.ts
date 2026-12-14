// Kaynak: bugunun-aynasi.md (dönüştürüldükten sonra silindi).
// Metin kaynak dosyayla birebir aynıdır; sayfa numaraları "<!-- SAYFA XX -->" işaretlerine karşılık gelir.
import type { BookPage, TableOfContentsEntry } from "./zarafetin-izinde";

export const BOOK_TITLE = "Bugünün Aynası";
export const BOOK_TITLE_NOTE = "(Çağdaş)";
export const BOOK_SUBTITLE = "Çağdaş sanatın sorularına bir yolculuk..";
export const BOOK_BRAND_LINE = "ZESTA ART&DESIGN";
export const BOOK_AUTHOR_LINE = "ZESTA ART&DESIGN";
export const COLOPHON_TITLE = "Bugünün Aynası";
export const COLOPHON_ROWS: [string, string][] = [["YAZAR","Zesta Art&Design"],["YAYIN YILI","2026"],["TÜM HAKLARI SAKLIDIR","© 2026 zesta Art&Design"]];
export const COLOPHON_NOTE = "Bu kitabın tamamı veya bir bölümü, Zesta'nın yazılı izni olmaksızın herhangi bir biçimde yeniden basılamaz.";

export const TABLE_OF_CONTENTS: TableOfContentsEntry[] = [
  { title: "Önsöz", pageNumber: 4 },
  { title: "I — Gündelik Olanın Parıltısı", pageNumber: 5 },
  { title: "II — Azın Gücü", pageNumber: 10 },
  { title: "III — Fikir Sanattır", pageNumber: 15 },
  { title: "IV — Beden Sahne Olduğunda", pageNumber: 20 },
  { title: "V — Toprağın ve Mekânın Sanatı", pageNumber: 25 },
  { title: "VI — Duvarlardaki Sesler", pageNumber: 30 },
  { title: "VII — Ekranın İçinden", pageNumber: 35 },
  { title: "VIII — Küresel Bir Sahne", pageNumber: 40 },
  { title: "IX — Bugünün Aynası", pageNumber: 45 },
  { title: "Son Söz", pageNumber: 50 },
];

export const BOOK_PAGES: BookPage[] = [
  {
    id: "cover",
    pageNumber: 0,
    type: "cover",
    image: "/ebook/cover/bugunun-aynasi.png",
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
    content: `Bir çağdaş sanat müzesine giren pek çok kişi, bir noktada aynı soruyu sorar: "Bu sanat mı?"

Duvarda tek renk bir tuval, yerde dizilmiş tuğlalar, bir köşede yanan floresan lambalar, bir ekranda dönüp duran bir video… Bunlar, yüzyıllardır alıştığımız resim ve heykel anlayışından çok uzak görünür.

Oysa bu soru, çağdaş sanatın kendisinin de sorduğu sorudur. Önceki kitabımız "Kırılan Çerçeve"de gördüğümüz gibi, modern sanat yüzyıllık kuralları yıktı. Çağdaş sanat ise bu yıkıntının üzerinde, sınırları olmayan bir alanda yeni sorular sordu.

"Bugünün Aynası" bu soruları dokuz bölümde izliyor. Pop Art'ın parlak dünyasından Minimalizm'in sadeliğine, kavramsal sanatın fikirlerinden performansın bedenine, toprak sanatından sokak sanatına, videodan dijital dünyaya, küresel sanat sahnesinden Türkiye'deki çağdaş sanata uzanıyor.

Çağdaş sanat, kendi zamanının aynasıdır. Ona baktığımızda, tüketim alışkanlıklarımızı, kimliklerimizi, kentlerimizi, ekranlarımızı ve kaygılarımızı görürüz.

Bu kitap, o aynaya birlikte bakma davetidir.`,
  },
  {
    id: "p05",
    pageNumber: 5,
    type: "chapter",
    chapterNumber: 1,
    title: "Gündelik Olanın Parıltısı",
    subtitle: "Pop Art",
  },
  {
    id: "p06",
    pageNumber: 6,
    type: "text",
    title: "Gündelik Olanın Parıltısı",
    content: `İkinci Dünya Savaşı'nın ardından, özellikle Amerika Birleşik Devletleri ve İngiltere'de yeni bir toplum şekillendi. Fabrikalar savaş malzemesi yerine buzdolapları, arabalar ve televizyonlar üretmeye başladı. Reklamlar, dergiler, çizgi romanlar ve sinema, gündelik hayatın her köşesini sardı.

Bu yeni tüketim toplumu, sanatçıların dikkatini çekti. 1950'lerin ortalarında Londra'da bir grup sanatçı, mimar ve eleştirmen, popüler kültürü ciddi bir inceleme konusu olarak ele almaya başladı.

Bu grubun üyelerinden Richard Hamilton, 1956'da Londra'da açılan bir sergi için küçük bir kolaj hazırladı. Dergilerden kesilmiş görüntülerden oluşan bu kolajda, modern bir oturma odasında kaslı bir adam ve bir kadın, etrafta bir televizyon, bir elektrik süpürgesi, bir çizgi roman kapağı ve paketlenmiş yiyecekler yer alır.

Kolajın uzun ve ironik adı, şöyle bir soruydu: "Bugünün evlerini bu kadar farklı, bu kadar çekici kılan nedir?"

Bu küçük kolaj, sonradan "Pop Art" olarak anılacak akımın ilk örneklerinden biri kabul edilir. "Pop", popüler kültürün kısaltmasıdır. Sanat, artık süpermarket raflarından, reklam panolarından ve ekranlardan besleniyordu.`,
  },
  {
    id: "p07",
    pageNumber: 7,
    type: "text",
    content: `Pop Art'ın en tanınmış ismi, Amerikalı sanatçı Andy Warhol'dur. Warhol, sanat kariyerine başlamadan önce New York'ta başarılı bir reklam illüstratörü olarak çalışmıştı.

1962'de Warhol, Los Angeles'taki bir galeride otuz iki küçük tuval sergiledi. Her tuvalde, aynı marka çorba konservesinin farklı bir çeşidi yer alıyordu. Bu tuvaller, market raflarındaki konserveler gibi yan yana dizilmişti.

Pek çok izleyici şaşırdı. Sanat, bu kadar sıradan bir nesneyi neden konu alsın? Ama Warhol için bu, tam da sorunun cevabıydı. Ona göre Amerikan toplumunun gerçek yüzü, herkesin her gün gördüğü bu sıradan nesnelerdeydi.

Warhol, resimlerini kısa süre sonra serigrafi, yani ipek baskı tekniğiyle üretmeye başladı. Bu teknik, aynı görüntüyü defalarca, fabrika ürünleri gibi çoğaltmayı mümkün kılıyordu. Atölyesine de "Fabrika" adını verdi.

Warhol'un Marilyn Monroe portreleri, aynı yüzün farklı renklerle tekrar tekrar basılmasıyla oluşur. Bu tekrar, ünlü bir yüzün nasıl bir tüketim ürününe dönüşebildiğini gösterir.

Warhol'a atfedilen bir söze göre, gelecekte herkes on beş dakikalığına dünya çapında ünlü olacaktır. Bu söz, bugünün sosyal medya dünyasında neredeyse bir kehanet gibi okunur.`,
  },
  {
    id: "p08",
    pageNumber: 8,
    type: "text",
    content: `Pop Art'ın bir başka önemli ismi, Roy Lichtenstein'dır. Lichtenstein, çizgi romanlardan aldığı kareleri dev boyutlarda yeniden resmetti.

Onun tablolarında, gözyaşları içindeki kadınlar, patlayan savaş uçakları ve konuşma balonları görülür. Londra'daki Tate Galerisi'nde bulunan "Whaam!" adlı iki panelli büyük tabloda, bir savaş uçağı bir başka uçağı vurur ve büyük harflerle yazılmış patlama sesi tabloyu kaplar.

Lichtenstein'ın tablolarını yakından incelediğinizde, renk alanlarının küçük, düzenli noktalardan oluştuğunu görürsünüz. Bu noktalar, ucuz çizgi roman baskılarında kullanılan bir baskı tekniğinin taklididir. Lichtenstein, bu noktaları elle, büyük bir özenle resmetmiştir.

Bu durum ilginç bir ironi yaratır. Makineyle üretilmiş ucuz bir görüntü, bir ressamın elinde, bir müzede sergilenen değerli bir sanat eserine dönüşür.

Claes Oldenburg ise gündelik nesneleri dev heykellere dönüştürdü. Kumaştan yapılmış yumuşak hamburgerler, kentlerin meydanlarına yerleştirilen dev mandallar, kaşıklar ve silgiler… Bu heykeller, gündelik hayatın nesnelerini hem eğlenceli hem de tuhaf bir biçimde yeniden görmemizi sağlar.`,
  },
  {
    id: "p09",
    pageNumber: 9,
    type: "text",
    content: `Pop Art, başlangıçta pek çok eleştirmen tarafından yüzeysel ve ticari bulundu. Sanatçıların tüketim kültürünü eleştirip eleştirmediği, yoksa onu kutladığı, uzun süre tartışıldı.

Belki de cevap ikisinin arasındaydı. Pop sanatçılar, tüketim toplumunu ne tamamen reddetti ne de tamamen yüceltti. Onu, olduğu gibi, bütün parlaklığı ve tuhaflığıyla aynaya tuttular.

Pop Art, sanat ile popüler kültür arasındaki duvarı yıktı. Bir çorba konservesi, bir çizgi roman karesi ya da bir film yıldızının fotoğrafı, artık müze duvarlarında yer alabiliyordu.

Bu dönüşüm, Dada'nın ve Duchamp'ın hazır nesnelerinin açtığı yolun bir devamıydı. Ama Pop Art, bu fikri daha renkli, daha erişilebilir ve daha geniş kitlelere ulaşan bir biçimde sundu.

Bugün reklamların, logoların, ünlülerin ve markaların sanatta bu kadar sık kullanılması, büyük ölçüde Pop Art'ın mirasıdır. Aynı şekilde, sanatçıların kendilerini bir marka olarak sunmaları da Warhol'un açtığı yolun bir parçasıdır.

Ancak Pop Art'ın parlak ve kalabalık dünyasına karşı, aynı yıllarda bambaşka bir sessizlik arayan sanatçılar da vardı.`,
  },
  {
    id: "p10",
    pageNumber: 10,
    type: "chapter",
    chapterNumber: 2,
    title: "Azın Gücü",
    subtitle: "Minimalizm",
  },
  {
    id: "p11",
    pageNumber: 11,
    type: "text",
    title: "Azın Gücü",
    content: `1960'larda, özellikle New York'ta, bir grup sanatçı sanatı en temel öğelerine indirgemeye çalıştı. Bu sanatçıların eserlerinde hikâye, duygu, sembol ya da sanatçının kişisel izi yoktu. Yalnızca biçim, malzeme, mekân ve izleyicinin kendisi vardı.

Bu yaklaşıma "Minimalizm" adı verildi.

Minimalist sanatçılar, bir önceki kuşağın Soyut Dışavurumcularına tepki olarak ortaya çıktı. Pollock'un damlatılmış boyaları ya da Rothko'nun derin renk alanları, sanatçının iç dünyasını, duygularını ve bilinçaltını ifade ediyordu. Minimalistler ise bu kişisel anlatımı reddetti.

Ressam Frank Stella, bir röportajda resimleri hakkında şöyle demişti: "Gördüğünüz neyse, o." Bu basit cümle, Minimalizm'in temel tutumunu özetler. Resmin ardında gizli bir anlam aramaya gerek yoktu.

Minimalist eserler, çoğu zaman endüstriyel malzemelerle yapıldı: çelik, alüminyum, pleksiglas, tuğla, floresan lamba. Birçoğu sanatçının kendi eliyle değil, onun verdiği talimatlara göre fabrikalarda üretildi.

Bu, sanatçının elinin değil, fikrinin ve kararlarının önemli olduğunu bir kez daha gösteriyordu.`,
  },
  {
    id: "p12",
    pageNumber: 12,
    type: "text",
    content: `Minimalizm'in en önemli isimlerinden biri, Donald Judd'dır. Judd, kendini bir ressam ya da heykeltıraş olarak tanımlamaktan kaçındı. Eserlerini, ne resim ne heykel olan "özgül nesneler" olarak adlandırdı.

Judd'ın en tanınmış eserleri, duvara belirli aralıklarla dikey olarak yerleştirilmiş, metal ve renkli pleksiglastan yapılmış kutulardır. Bu kutular arasındaki boşluklar, kutuların kendisi kadar önemlidir. İzleyici, bu düzenli tekrarın içinde, mekânı, ışığı ve kendi bedeninin konumunu fark eder.

Dan Flavin ise sanatını tamamen hazır satılan floresan lambalarla yaptı. 1960'ların başında, bir duvara çapraz olarak yerleştirdiği tek bir floresan lamba, onun bu yöndeki ilk eserlerinden biriydi.

Flavin'in eserlerinde, ışık mekânı doldurur, duvarları ve zemini renklendirir. İzleyici bir nesneye değil, bir ışık ortamının içine bakar. Sıradan bir fabrika ürünü, bir odayı neredeyse kutsal bir atmosfere büründürür.

Carl Andre ise tuğla, çelik plaka ve ahşap blokları doğrudan yere, basit geometrik düzenlerde yerleştirdi. Andre'nin eserleri, heykelin kaide üzerinde yükselen bir nesne olması gerektiği fikrine meydan okur. Bazı eserlerinin üzerinde yürünebilir.`,
  },
  {
    id: "p13",
    pageNumber: 13,
    type: "text",
    content: `Carl Andre'nin bir eseri, 1970'lerde İngiltere'de büyük bir tartışmaya yol açtı. Tate Galerisi, Andre'nin yere dikdörtgen bir düzende yerleştirilmiş yüz yirmi tuğladan oluşan eserini satın almıştı.

Eser birkaç yıl sonra kamuoyunun dikkatini çektiğinde, gazeteler müzenin "bir yığın tuğla" için kamu parası harcamasını sert bir dille eleştirdi. Tartışma, çağdaş sanatın kamuoyundaki algısının bir simgesi haline geldi.

Bu tür tartışmalar, Minimalizm'in sorduğu soruyu çok net bir biçimde ortaya koyar: Bir nesneyi sanat eseri yapan şey nedir? Malzemesi mi, emeği mi, yoksa bağlamı ve onu düşünme biçimimiz mi?

Minimalizm'in daha şiirsel bir yüzünü ise Kanada doğumlu Amerikalı ressam Agnes Martin'in eserlerinde görürüz. Martin, büyük kare tuvaller üzerine, elle çizilmiş ince kurşun kalem çizgileri ve çok soluk renk bantlarından oluşan resimler yaptı.

Bu resimler uzaktan neredeyse boş görünür. Yakından bakıldığında ise el çiziminin küçük titreşimleri, sakin ve meditatif bir ritim yaratır. Martin, eserlerinin mutluluk, masumiyet ve güzellik gibi soyut duygular hakkında olduğunu söylerdi.`,
  },
  {
    id: "p14",
    pageNumber: 14,
    type: "text",
    content: `Minimalizm, sanatı izleyicinin bedenine ve mekâna yönlendirdi. Minimalist bir eserin önünde durmak, onun etrafında dolaşmak, uzaklaşıp yaklaşmak, eserin bir parçasıydı.

Bu yaklaşım, sanatı bir nesne olmaktan çıkarıp bir deneyime dönüştürdü. Eser, yalnızca duvarda ya da kaidede duran bir şey değil, izleyici ile mekân arasında gerçekleşen bir karşılaşmaydı.

Minimalizm'in etkisi, sanatın çok ötesine taşındı. Mimarlık, iç mekân tasarımı, moda, ürün tasarımı ve grafik tasarım, minimalizmin sade biçimlerinden, temiz çizgilerinden ve "az, çoktur" anlayışından derinden etkilendi.

Bugün "minimalist" kelimesi, bir yaşam tarzını, bir dekorasyon anlayışını, hatta bir düşünce biçimini anlatmak için bile kullanılır. Gereksiz olanı atmak, öze odaklanmak, boşluğa ve sessizliğe yer açmak…

Ama Minimalizm'in sanat tarihindeki asıl önemi, sanatın ne olduğu sorusunu bir adım daha ileriye taşımasıdır. Eğer bir sanat eseri yalnızca fabrikada üretilmiş bir kutu ya da bir sıra tuğla olabiliyorsa, o zaman sanatın özü nesnede değil, belki de fikirde yatıyordu.

Bir sonraki akım, bu fikri sonuna kadar takip edecekti.`,
  },
  {
    id: "p15",
    pageNumber: 15,
    type: "chapter",
    chapterNumber: 3,
    title: "Fikir Sanattır",
    subtitle: "Kavramsal sanat",
  },
  {
    id: "p16",
    pageNumber: 16,
    type: "text",
    title: "Fikir Sanattır",
    content: `1960'ların ikinci yarısında bazı sanatçılar, sanat eserinin fiziksel bir nesne olmak zorunda olmadığını öne sürdü. Onlara göre sanatın asıl özü, eserin arkasındaki fikirdi. Nesne, bu fikrin yalnızca bir taşıyıcısıydı, hatta bazen hiç gerekmeyebilirdi.

Bu yaklaşıma "Kavramsal Sanat" adı verildi.

Amerikalı sanatçı Sol LeWitt, 1967'de yayımladığı bir yazıda kavramsal sanatı tanımladı. LeWitt'e göre kavramsal sanatta, fikir sanatı üreten bir makineye dönüşür. Bütün kararlar önceden verilir, uygulama ise neredeyse mekanik bir iştir.

LeWitt bu ilkeyi kendi eserlerinde de uyguladı. Duvar resimleri için yalnızca yazılı talimatlar hazırladı. Örneğin, "duvarın her yerine rastgele düz çizgiler çizin" gibi. Bu talimatlar, LeWitt'in kendisi olmadan, başka kişiler tarafından, farklı müzelerde, farklı duvarlarda uygulanabiliyordu.

Böylece aynı eser, her seferinde biraz farklı görünerek, dünyanın pek çok yerinde yeniden ortaya çıkabiliyordu. Eser, duvardaki çizgiler değil, talimatın kendisiydi.

Bu, sanatçının elinin sanattan tamamen çekilmesi anlamına geliyordu.`,
  },
  {
    id: "p17",
    pageNumber: 17,
    type: "text",
    content: `Kavramsal sanatın en çok tartışılan eserlerinden biri, Amerikalı sanatçı Joseph Kosuth'un "Bir ve Üç Sandalye" adlı eseridir. New York'taki Modern Sanat Müzesi'nin koleksiyonunda bir versiyonu bulunur.

Eser, üç parçadan oluşur. Ortada gerçek bir ahşap sandalye durur. Solunda, aynı sandalyenin aynı yerde çekilmiş, gerçek boyutlu bir fotoğrafı asılıdır. Sağında ise sözlükten alınmış "sandalye" kelimesinin tanımı yazılıdır.

Bu üç parçadan hangisi gerçek sandalyedir? Fiziksel nesne mi, onun görüntüsü mü, yoksa onu tanımlayan kelime mi?

Kosuth'un eseri, nesne, imge ve dil arasındaki ilişki üzerine düşündürür. Önceki kitabımızda andığımız Magritte'in "Bu bir pipo değildir" tablosunu hatırlayın. Kosuth, aynı soruyu bir adım daha ileriye taşır.

Kavramsal sanatçılar, çoğu zaman metinler, fotoğraflar, belgeler, haritalar ve listelerle çalıştılar. Bazı eserler yalnızca bir duvara yazılmış birkaç kelimeden oluşuyordu. Bazıları ise bir galeri odasını tamamen boş bırakıyordu.

Bu eserler, izleyiciden bakmaktan çok düşünmesini istiyordu.`,
  },
  {
    id: "p18",
    pageNumber: 18,
    type: "text",
    content: `Kavramsal sanatın gelişiminde önemli bir yeri olan bir başka hareket, "Fluxus"tur. 1960'larda farklı ülkelerden sanatçıların, müzisyenlerin ve şairlerin bir araya gelmesiyle oluşan Fluxus, sanat ile yaşam arasındaki sınırı kaldırmak istiyordu.

Fluxus sanatçıları, kısa, basit ve çoğu zaman esprili eylemler tasarladı. Bu eylemler, çoğu zaman bir kart üzerine yazılmış birkaç kelimelik talimatlardan oluşuyordu. Bir kapıyı açıp kapatmak, bir piyanoya bir çiçek koymak, bir bardak suyu bir başka bardağa dökmek…

Japon sanatçı Yoko Ono, bu dönemin önemli isimlerinden biriydi. 1964'te yayımladığı "Greyfurt" adlı küçük kitap, okura yönelik şiirsel talimatlardan oluşur. Bu talimatların bazıları gerçekleştirilebilir, bazıları ise yalnızca hayal edilebilir. Örneğin okurdan, gökyüzünde bulutların sayısını saymasını ya da bir resmi zihninde boyamasını isteyen talimatlar vardır.

Bu eserlerde sanat, okurun ya da izleyicinin zihninde gerçekleşir. Eser, sanatçı ile izleyici arasında paylaşılan bir fikir, bir oyun, bir deneyimdir.

Kavramsal sanat, sanatın tanımını kökünden genişletti. Artık bir fikir, bir talimat, bir soru, bir eylem de sanat olabilirdi.`,
  },
  {
    id: "p19",
    pageNumber: 19,
    type: "text",
    content: `Kavramsal sanat, çoğu zaman en zor anlaşılan çağdaş sanat türü olarak görülür. Bir sandalye, bir fotoğraf ve bir tanım ya da duvara yazılmış birkaç kelime karşısında izleyici, "Burada ne görmem gerekiyor?" diye sorabilir.

Ama belki de doğru soru "Ne görüyorum?" değil, "Bu bana ne düşündürüyor?" sorusudur.

Kavramsal sanat, sanatın piyasa ve müze sistemine yönelik bir eleştiri olarak da gelişti. Nesne üretmeyen, satılamayan, koleksiyona konamayan eserler, sanatın bir ticari mala dönüşmesine karşı bir duruştu.

Ancak sanat piyasası zamanla bu eserleri de içine aldı. Talimatlar, belgeler, fotoğraflar ve sertifikalar, koleksiyoncular tarafından satın alınmaya başlandı. Böylece fikirlerin kendisi de alınıp satılan bir değere dönüştü.

Kavramsal sanatın bugünkü sanata en büyük mirası, sanatçının rolüne dair değişen anlayıştır. Çağdaş sanatçı artık yalnızca bir usta değil, aynı zamanda bir düşünür, bir araştırmacı, bir soru soran kişidir.

Bugün müzelerde ve bienallerde gördüğümüz eserlerin büyük bölümü, bu kavramsal mirasın izlerini taşır. Bir eserin önünde, onunla birlikte verilen metni okumamız, bu mirasın bir parçasıdır.`,
  },
  {
    id: "p20",
    pageNumber: 20,
    type: "chapter",
    chapterNumber: 4,
    title: "Beden Sahne Olduğunda",
    subtitle: "Performans sanatı",
  },
  {
    id: "p21",
    pageNumber: 21,
    type: "text",
    title: "Beden Sahne Olduğunda",
    content: `Eğer sanat bir nesne olmak zorunda değilse, bir eylem olabilir miydi? Eğer sanatçının fikri eserin özüyse, sanatçının bedeni de bir sanat malzemesi olamaz mıydı?

Bu sorular, 20. yüzyılın ikinci yarısında "Performans Sanatı"nın doğmasına yol açtı.

Performans sanatının kökleri, önceki kitabımızda andığımız Dada'nın Zürih'teki gösterilerine kadar uzanır. Ama 1950'lerin sonundan itibaren performans, ayrı ve güçlü bir sanat biçimi olarak gelişti.

Amerikalı sanatçı Allan Kaprow, 1959'da New York'ta bir galeride, izleyicilerin de katıldığı, önceden planlanmış ama her seferinde farklı sonuçlanan bir dizi eylem düzenledi. Kaprow bu tür olaylara "Happening", yani "Oluş" adını verdi.

Fransız sanatçı Yves Klein ise kendine özgü bir mavi tonu geliştirerek kayıt altına aldırdı. Bu renk, bugün hâlâ "Uluslararası Klein Mavisi" olarak anılır. 1960'ta Klein, bir galeride, müzik eşliğinde, izleyicilerin önünde gerçekleştirdiği bir performansla, mavi boyaya bulanmış modellerin bedenlerini tuvallere bastırarak resimler oluşturdu.

Bu eserlerde, resim yapma eylemi, sonuçtaki resim kadar önemli hale geldi.`,
  },
  {
    id: "p22",
    pageNumber: 22,
    type: "text",
    content: `Alman sanatçı Joseph Beuys, performans sanatının en etkileyici ve en tartışmalı isimlerinden biridir. Beuys, sanatın toplumu dönüştürme gücüne inanıyordu. Ona göre herkes bir sanatçıydı ve toplumun kendisi bir "toplumsal heykel" olarak biçimlendirilebilirdi.

1974'te Beuys, New York'taki bir galeride üç gün boyunca bir çakalla aynı odada kaldı. Elinde bir baston, üzerinde keçeden bir örtü ile hayvanla sessiz bir iletişim kurmaya çalıştı. Bu performans, doğa ile uygarlık, insan ile hayvan arasındaki ilişki üzerine bir düşünce olarak yorumlandı.

Beuys'un bir başka büyük projesi, 1982'de Almanya'nın Kassel kentinde başladı. Beuys, kentte yedi bin meşe ağacı dikilmesini önerdi. Her ağacın yanına bir bazalt taş yerleştirilecekti. Proje, Beuys'un ölümünden sonra tamamlandı.

Bu ağaçlar, bugün hâlâ Kassel'in sokaklarında büyümektedir. Bir sanat eseri, aynı zamanda bir kent ekolojisi projesine dönüşmüştür.

Beuys'un sanatı, sanatçının bir şaman, bir öğretmen ve bir toplumsal aktivist olabileceğini gösterdi. Sanat, galerilerin dışına taşarak hayatın kendisine karışıyordu.`,
  },
  {
    id: "p23",
    pageNumber: 23,
    type: "text",
    content: `1960'larda ve 1970'lerde pek çok kadın sanatçı, performansı, kadın bedeninin sanatta ve toplumda nasıl görüldüğünü sorgulamak için kullandı.

Yoko Ono'nun 1964'te ilk kez gerçekleştirdiği "Kes" adlı performansında, sanatçı bir sahnede diz çökerek oturur. Önüne bir makas bırakılmıştır. İzleyiciler, sırayla sahneye çıkarak sanatçının giysisinden bir parça kesip alırlar.

Sanatçı hareketsiz kalır. Eser, izleyicilerin nasıl davrandığına bağlıdır. Bazıları çekinerek küçük bir parça keser, bazıları daha cesur davranır. Performans, izleyiciyi bir tanık olmaktan çıkarıp bir katılımcıya, hatta bir sorumluya dönüştürür.

Sırp sanatçı Marina Abramović ise performans sanatının en tanınmış isimlerinden biri haline geldi. 2010'da New York'taki Modern Sanat Müzesi'nde gerçekleştirdiği "Sanatçı Burada" adlı performansında, müzenin açık olduğu süre boyunca, toplam yedi yüz saati aşan bir sürede bir sandalyede oturdu.

Karşısındaki boş sandalyeye, sırayla ziyaretçiler oturdu. Sanatçı ve ziyaretçi, hiç konuşmadan, yalnızca birbirlerinin gözlerine baktılar. Binlerce kişi bu deneyimi yaşamak için saatlerce sıra bekledi. Pek çok ziyaretçi, bu sessiz karşılaşma sırasında derin bir duyguyla gözyaşlarına boğuldu.`,
  },
  {
    id: "p24",
    pageNumber: 24,
    type: "text",
    content: `Performans sanatı, doğası gereği geçicidir. Bir performans gerçekleşir ve biter. Geriye yalnızca fotoğraflar, videolar, tanıkların anlatımları ve bazen birkaç nesne kalır.

Bu geçicilik, performans sanatının hem gücü hem de çelişkisidir. Bir yandan, sanatın alınıp satılabilen bir nesneye dönüşmesine direnir. Öbür yandan, onu sonraki kuşaklara aktarmak büyük bir zorluktur.

Bu nedenle müzeler, performansları belgelemek, yeniden canlandırmak ve koleksiyonlarına almak için yeni yöntemler geliştirdi. Bazı performanslar, sanatçının izniyle ve onun talimatlarına göre, başka sanatçılar tarafından yeniden gerçekleştirilir.

Performans sanatı, sanatın canlı bir deneyim olabileceğini gösterdi. Bir performansı izlemek, bir resme bakmaktan çok farklıdır. İzleyici, sanatçıyla aynı zamanı ve mekânı paylaşır. Eser, o anda, o kişilerle birlikte gerçekleşir.

Bugün performans sanatı, dans, tiyatro, müzik ve görsel sanatların birbirine karıştığı geniş bir alan haline gelmiştir. Büyük müzelerin pek çoğunda, performanslar için özel olarak tasarlanmış mekânlar bulunmaktadır.

Beden sahne olduğunda, sanat bir nesne değil, bir karşılaşma olur.`,
  },
  {
    id: "p25",
    pageNumber: 25,
    type: "chapter",
    chapterNumber: 5,
    title: "Toprağın ve Mekânın Sanatı",
    subtitle: "Toprak sanatı ve yerleştirme",
  },
  {
    id: "p26",
    pageNumber: 26,
    type: "text",
    title: "Toprağın ve Mekânın Sanatı",
    content: `1960'ların sonlarında, bazı sanatçılar galerilerin ve müzelerin duvarlarından tamamen çıkmaya karar verdi. Çöllere, göl kıyılarına, dağlara ve açık arazilere giderek, toprağın, taşın, suyun ve ışığın kendisiyle çalıştılar.

Bu yaklaşıma "Toprak Sanatı" ya da "Arazi Sanatı" adı verildi.

Bu akımın en ünlü eseri, Amerikalı sanatçı Robert Smithson'ın 1970'te Utah eyaletindeki Büyük Tuz Gölü'nün kıyısında inşa ettiği "Sarmal Dalgakıran"dır. Smithson, iş makineleri kullanarak, siyah bazalt kayalardan ve topraktan, göle doğru uzanan, yüzlerce metre uzunluğunda dev bir sarmal yol yaptı.

Gölün su seviyesi yıllar içinde değiştikçe, sarmal bazen suyun altında kayboldu, bazen yeniden ortaya çıktı. Üzeri tuz kristalleriyle kaplanarak beyaza büründü. Eser, doğanın döngüleriyle birlikte sürekli değişen, yaşayan bir yapıya dönüştü.

Toprak sanatı eserlerinin çoğu, ulaşılması zor, uzak yerlerdedir. Bu eserleri gören kişilerin büyük bölümü, onları gerçekte değil, fotoğraflar ve filmler aracılığıyla tanır.

Bu durum, sanat eserinin nerede var olduğu sorusunu yeniden gündeme getirir: Arazide mi, yoksa onun belgelerinde ve hafızamızda mı?`,
  },
  {
    id: "p27",
    pageNumber: 27,
    type: "text",
    content: `Bulgaristan doğumlu Christo ve Fas doğumlu Jeanne-Claude, sanatçı çift olarak, dünyanın dört bir yanında devasa geçici projeler gerçekleştirdiler.

Çiftin en ünlü eserlerinden biri, 1995'te Berlin'deki Reichstag binasının tamamen gümüş rengi bir kumaşla paketlenmesiydi. Bu proje, yirmi yılı aşkın bir hazırlık, sayısız izin süreci ve tartışmanın ardından gerçekleşebildi. Paketlenmiş bina yalnızca iki hafta boyunca bu halde kaldı ve milyonlarca ziyaretçi tarafından görüldü.

Christo ve Jeanne-Claude'un projelerinin hepsi geçiciydi ve hepsi sanatçıların kendi kaynaklarıyla finanse ediliyordu. Projeler tamamlandıktan sonra bütün malzemeler kaldırılır, mümkün olduğunca geri dönüştürülürdü.

Çiftin son büyük projesi, Paris'teki Zafer Takı'nın kumaşla paketlenmesiydi. Bu proje, her iki sanatçının da ölümünden sonra, 2021'de, onların planlarına sadık kalınarak gerçekleştirildi.

Bu projeler, sanatın kalıcı bir nesne değil, geçici bir deneyim olabileceğini gösterir. Paketlenmiş bir bina, onu her gün gören insanlara, o binayı ilk kez görüyormuş gibi bakma fırsatı verir. Gizlemek, burada yeniden görmenin bir yoludur.`,
  },
  {
    id: "p28",
    pageNumber: 28,
    type: "text",
    content: `Çağdaş sanatın en yaygın biçimlerinden biri haline gelen "Yerleştirme", bir sanatçının bütün bir mekânı, bir odayı ya da bir salonu, tek bir eser olarak tasarlamasıdır. İzleyici, eserin önünde durmak yerine onun içine girer.

Japon sanatçı Yayoi Kusama, yerleştirme sanatının en tanınmış isimlerinden biridir. Kusama, 1960'larda New York'ta yaşadığı dönemde, aynalarla kaplı odalar yaratmaya başladı. Bu "Sonsuzluk Odaları"nda, küçük ışıklar ya da renkli nesneler, aynalarda sonsuza kadar çoğalır.

İzleyici bu odaya girdiğinde, kendisi de yansımaların içinde çoğalarak sonsuz bir evrenin parçası olur. Kusama'nın eserlerinin vazgeçilmez öğesi olan puantiyeler, onun sanatında sonsuzluğun ve evrenle bütünleşmenin bir simgesidir.

Danimarkalı-İzlandalı sanatçı Olafur Eliasson ise 2003'te Londra'daki Tate Modern'in dev Türbin Salonu'nda "Hava Projesi" adlı yerleştirmeyi gerçekleştirdi. Salonun bir ucunda, yüzlerce lambadan oluşan dev bir yarım daire yer alıyordu. Tavan aynalarla kaplanmıştı ve bu sayede yarım daire, tam bir güneşe dönüşüyordu. Salona hafif bir sis yayılıyordu.

Ziyaretçiler, bu yapay güneşin altında yere uzanarak, tavandaki aynalarda kendilerini ve diğerlerini izlediler. Eser, milyonlarca kişi tarafından ziyaret edildi.`,
  },
  {
    id: "p29",
    pageNumber: 29,
    type: "text",
    content: `Amerikalı heykeltıraş Richard Serra, dev çelik levhalarla çalıştı. Serra'nın eğri ve eğimli çelik duvarları, izleyicinin içinde yürüdüğü, dar ve geniş geçitler, kıvrımlı koridorlar oluşturur.

Bu heykellerin içinde yürürken, izleyici çeliğin ağırlığını, mekânın daralıp genişlemesini ve kendi bedeninin hareketini yoğun bir biçimde hisseder. Heykel, bakılan bir nesne olmaktan çıkıp, deneyimlenen bir mekâna dönüşür.

Serra'nın New York'ta bir kamusal meydana yerleştirdiği bir eseri, bölgede çalışan insanların bir kısmından gelen şikâyetler sonucu yıllar süren bir tartışmanın ardından kaldırıldı. Bu olay, kamusal alandaki sanatın kime ait olduğu ve kimin karar vereceği konusunda önemli bir tartışma başlattı.

Toprak sanatı ve yerleştirme, sanatın mekânla, doğayla ve izleyicinin bedeniyle olan ilişkisini derinden değiştirdi. Sanat artık yalnızca bakılan bir şey değil, içinde dolaşılan, hissedilen ve yaşanan bir şeydi.

Bu eserler, aynı zamanda çevre, doğa ve kentler hakkında da düşünmemizi sağlar. Bugün pek çok çağdaş sanatçı, iklim değişikliği ve çevre sorunlarına dikkat çekmek için doğayla birlikte çalışan eserler üretmektedir.

Mekân, sanatın yeni malzemesi haline gelmişti.`,
  },
  {
    id: "p30",
    pageNumber: 30,
    type: "chapter",
    chapterNumber: 6,
    title: "Duvarlardaki Sesler",
    subtitle: "Sokak sanatı ve kimlik",
  },
  {
    id: "p31",
    pageNumber: 31,
    type: "text",
    title: "Duvarlardaki Sesler",
    content: `1970'lerde New York'ta, metro vagonları ve kent duvarları, genç ve çoğu zaman isimsiz sanatçıların renkli imzaları ve resimleriyle kaplanmaya başladı. Graffiti, kentin ekonomik ve sosyal sorunlar yaşayan semtlerinde, gençlerin kendilerini ifade etme biçimi olarak gelişti.

Başlangıçta yasadışı bir eylem ve vandalizm olarak görülen graffiti, zamanla sanat dünyasının da dikkatini çekti.

Keith Haring, bu dönüşümün öncülerinden biriydi. 1980'lerin başında, New York metrosunda kullanılmayan reklam panolarının siyah kâğıtlarına beyaz tebeşirle hızlı çizimler yapmaya başladı. Haring'in parlayan bebekleri, havlayan köpekleri ve dans eden figürleri, kısa sürede kentin tanıdık imgeleri haline geldi.

Haring, sanatın herkes için olması gerektiğine inanıyordu. Bu nedenle New York'ta, eserlerini ve onlardan üretilen ürünleri uygun fiyatlarla satan bir mağaza açtı. Ayrıca dünyanın pek çok kentinde, toplumsal konulara dikkat çeken büyük duvar resimleri yaptı.

Jean-Michel Basquiat ise sokaktan galeriye geçişin en çarpıcı örneklerinden biridir. Basquiat, gençliğinde bir arkadaşıyla birlikte "SAMO" imzasıyla New York'un duvarlarına şiirsel ve gizemli cümleler yazdı.`,
  },
  {
    id: "p32",
    pageNumber: 32,
    type: "text",
    content: `Basquiat, kısa sürede galerilerin ve koleksiyoncuların ilgisini çekti. Tuvallerinde kelimeler, semboller, anatomik çizimler, taçlar ve maske benzeri yüzler, yoğun ve enerjik bir biçimde bir araya gelir.

Basquiat'ın eserleri, Siyahi kimlik, ırkçılık, tarih, güç ve şöhret gibi konuları sorgular. Siyahi tarihî figürleri, müzisyenleri ve sporcuları, tuvallerinde taçlarla onurlandırdı.

Basquiat, 1988'de yirmi yedi yaşında öldü. Kısa kariyerinde binlerce eser üretti. Bugün eserleri, dünyanın en değerli sanat eserleri arasında yer alır. 2017'de bir eseri, açık artırmada o güne kadar Amerikalı bir sanatçının eserine ödenen en yüksek fiyata satıldı.

İngiliz sokak sanatçısı Banksy ise kimliğini hâlâ gizli tutmaktadır. Banksy'nin şablonla yapılmış, ironik ve çoğu zaman siyasi mesajlar içeren resimleri, dünyanın pek çok kentinin duvarlarında beliriverir.

2018'de Londra'daki bir müzayede evinde, Banksy'nin en tanınmış imgelerinden biri olan "Balonlu Kız" tablosu satılır satılmaz, çerçevesinin içine gizlenmiş bir mekanizma tarafından kısmen şeritler halinde kesildi. Eser, bu yeni haliyle yeniden adlandırıldı ve birkaç yıl sonra çok daha yüksek bir fiyata yeniden satıldı.

Sanat piyasasını eleştiren bir eylem, piyasanın kendisi tarafından kısa sürede yeni bir değere dönüştürülmüştü.`,
  },
  {
    id: "p33",
    pageNumber: 33,
    type: "text",
    content: `1970'lerden itibaren, çağdaş sanatın en önemli tartışmalarından biri, sanat tarihinde kimin sesinin duyulduğu, kimin sesinin ise dışarıda bırakıldığı sorusu oldu.

Önceki kitaplarımızda gördüğümüz gibi, Artemisia Gentileschi ve Hilma af Klint gibi sanatçılar, yüzyıllar boyunca unutulmuş ya da görmezden gelinmişti. Feminist sanatçılar ve sanat tarihçileri, bu durumu sorgulamaya başladı.

Amerikalı sanatçı Judy Chicago'nun "Akşam Yemeği" adlı büyük yerleştirmesi, bu sorgulamanın simgesi haline geldi. Eser, üçgen biçiminde dizilmiş uzun bir masadan oluşur. Masada, tarih boyunca yaşamış otuz dokuz önemli kadın için hazırlanmış, her biri o kadına özel olarak tasarlanmış tabaklar, işlemeli örtüler ve kadehler yer alır. Bugün New York'taki Brooklyn Müzesi'nde kalıcı olarak sergilenmektedir.

1985'te New York'ta kurulan "Gerilla Kızlar" adlı isimsiz sanatçı grubu ise, goril maskeleri takarak, müzelerdeki ve galerilerdeki cinsiyet eşitsizliğine dikkat çeken afişler hazırladı. 1989'da hazırladıkları bir afiş, ünlü bir New York müzesinin modern sanat bölümünde sanatçıların yüzde beşinden azının kadın olduğunu, ama çıplak figürlerin yüzde seksen beşinin kadın olduğunu vurguluyordu.`,
  },
  {
    id: "p34",
    pageNumber: 34,
    type: "text",
    content: `Amerikalı fotoğraf sanatçısı Cindy Sherman ise kimlik ve imge arasındaki ilişkiyi kendi bedeni üzerinden sorguladı.

Sherman'ın 1970'lerin sonunda çektiği "Başlıksız Film Kareleri" dizisi, yetmiş siyah-beyaz fotoğraftan oluşur. Her fotoğrafta Sherman, farklı kıyafetler, peruklar ve makyajla, 1950'ler ve 1960'lar filmlerinden fırlamış gibi görünen farklı kadın karakterlere bürünür.

Bu fotoğraflar, belirli bir filmden alınmış değildir. Ama izleyici, onları gördüğünde sanki tanıdık bir filmin bir sahnesine bakıyormuş gibi hisseder. Sherman, kadınların medyada ve sinemada nasıl tekrar tekrar aynı kalıplar içinde gösterildiğini ortaya koyar.

Bu fotoğraflarda Sherman, aynı anda hem sanatçı, hem model, hem de yönetmendir. Ama fotoğraflar, bir otoportre değildir. Gerçek Cindy Sherman, bu sayısız karakterin ardında kaybolur.

Kimlik, cinsiyet, ırk ve aidiyet üzerine yapılan bu sorgulamalar, bugün çağdaş sanatın en önemli tartışma alanlarından biri olmaya devam ediyor. Dünyanın farklı bölgelerinden, farklı toplulukların sanatçıları, kendi hikâyelerini ve deneyimlerini kendi sesleriyle anlatıyor.

Duvarlardaki sesler, artık müzelerin içinde de duyuluyor.`,
  },
  {
    id: "p35",
    pageNumber: 35,
    type: "chapter",
    chapterNumber: 7,
    title: "Ekranın İçinden",
    subtitle: "Video, dijital sanat ve yeni medya",
  },
  {
    id: "p36",
    pageNumber: 36,
    type: "text",
    title: "Ekranın İçinden",
    content: `1960'larda televizyon, dünyanın pek çok evinde gündelik hayatın merkezine yerleşmişti. Sanatçılar da bu yeni medyumla ilgilenmeye başladı.

Kore doğumlu sanatçı Nam June Paik, "video sanatı"nın öncüsü olarak kabul edilir. Paik, 1960'larda televizyon ekranlarını mıknatıslarla bozarak, görüntüleri bükerek ve çarpıtarak deneyler yaptı. Televizyon, artık yalnızca bir yayın aracı değil, bir sanat malzemesiydi.

1960'ların ortalarında taşınabilir video kameraların ortaya çıkması, sanatçıların kendi görüntülerini kaydetmelerini ve işlemelerini mümkün kıldı. Paik, bu yeni teknolojiyi ilk kullanan sanatçılar arasındaydı.

Paik'in 1974'te yaptığı "TV Buda" adlı eseri, bu dönemin en ünlü video yerleştirmelerinden biridir. Eserde, bir Buda heykeli, karşısındaki bir televizyon ekranına bakar. Ekranda ise, bir kamera aracılığıyla, Buda'nın kendi görüntüsü canlı olarak yansıtılır.

Buda, sonsuz bir tefekkür içinde kendi görüntüsünü izler. Eser, geleneksel düşünce ile modern teknoloji, izleme ile izlenme arasındaki ilişki üzerine bir düşüncedir. Ve belki de ekranlara bakmaktan başımızı kaldıramadığımız bugünü önceden yansıtan bir aynadır.`,
  },
  {
    id: "p37",
    pageNumber: 37,
    type: "text",
    content: `Video sanatı, 1970'lerden itibaren hızla gelişti. Sanatçılar, videoyu performanslarını kaydetmek, kendi kimliklerini sorgulamak, toplumsal sorunları belgelemek ve tamamen yeni görsel deneyimler yaratmak için kullandılar.

Amerikalı sanatçı Bill Viola, video sanatının en tanınmış isimlerinden biri oldu. Viola'nın eserleri, çoğu zaman son derece yavaşlatılmış görüntülerle, doğum, ölüm, su, ateş ve ruhsal dönüşüm gibi evrensel temaları işler.

Viola'nın büyük ekranlarındaki figürler, Rönesans ve Barok resimlerini hatırlatan kompozisyonlar içinde, neredeyse hareketsiz görünecek kadar yavaş hareket eder. İzleyici, bir yüzde beliren duyguyu, saniyeler değil, dakikalar boyunca izler. Bu yavaşlık, hızlı görüntülere alışmış gözlerimize yeni bir dikkat biçimi öğretir.

Video sanatı, çağdaş sanatın vazgeçilmez bir parçası haline geldi. Bugün pek çok müzede, karanlık odalarda, birden fazla ekrana yansıtılan video yerleştirmeleri sergilenmektedir.

İnternetin yaygınlaşmasıyla birlikte, sanatçılar bu yeni dünyanın da içine girdi. 1990'larda bazı sanatçılar, yalnızca internet üzerinde var olan, tarayıcılarda görüntülenen ve kullanıcıların etkileşimine açık eserler üretti. Sanat artık bir ekranın içinde yaşayabiliyordu.`,
  },
  {
    id: "p38",
    pageNumber: 38,
    type: "text",
    content: `21. yüzyılın başlarında dijital teknolojiler, sanatın üretiminden dağıtımına kadar her alanı derinden değiştirdi.

2021'de, dijital sanatçı Beeple olarak bilinen Mike Winkelmann'ın beş bin dijital görüntüden oluşan bir kolajı, ünlü bir müzayede evinde yaklaşık altmış dokuz milyon dolara satıldı. Eser, fiziksel bir nesne değildi. Satılan şey, "NFT" adı verilen, dijital bir esere ait sahiplik kaydıydı.

Bu satış, sanat dünyasında büyük bir tartışma başlattı. Dijital bir dosya, sınırsız şekilde kopyalanabildiği halde, onun "orijinaline" sahip olmak ne anlama gelir? Bu tartışma, önceki bölümlerde gördüğümüz eser, değer ve sahiplik sorularının dijital dünyadaki yeni bir versiyonuydu.

Aynı yıllarda yapay zekâ da sanatın gündemine girdi. 2018'de, bir yapay zekâ algoritması tarafından üretilen ve bir Fransız sanat kolektifi tarafından sunulan bir portre, bir müzayedede satıldı. Bu, yapay zekâyla üretilen bir eserin büyük bir müzayede evinde satışının ilk örneklerinden biri olarak kabul edilir.

Bugün pek çok sanatçı, yapay zekâyı bir araç, bir ortak ya da sorgulanacak bir konu olarak kullanıyor. Bu durum, yaratıcılığın, yazarlığın ve özgünlüğün ne olduğuna dair yeni sorular doğuruyor.`,
  },
  {
    id: "p39",
    pageNumber: 39,
    type: "text",
    content: `Dijital çağ, sanatla ilişkimizi de değiştirdi. Bugün bir sanat eserini ilk kez çoğu zaman bir müzede değil, bir telefon ekranında görüyoruz. Müzelerde ise pek çok ziyaretçi, eserlere bakmaktan çok onların fotoğrafını çekmekle meşgul.

Bazı çağdaş sanatçılar, bu durumu doğrudan eserlerinin konusu yaptı. Sosyal medya, gözetim, veri, algoritmalar ve dijital kimlik, çağdaş sanatın en sık işlenen temaları arasına girdi.

Bazı sanatçılar ise büyük veri kümelerini, sensörlerden gelen bilgileri ve algoritmaları kullanarak, sürekli değişen dev görsel ortamlar yaratıyor. Bu eserlerde, bir kentin hava durumu, bir müzenin arşivi ya da doğadan toplanan veriler, akışkan renk ve biçim dalgalarına dönüşüyor.

Sanal gerçeklik ve artırılmış gerçeklik teknolojileri ise izleyiciyi tamamen yeni dünyaların içine taşıyor. İzleyici, bir gözlük takarak, fiziksel olarak var olmayan bir mekânda dolaşabiliyor.

Bu teknolojiler, sanatın sınırlarını bir kez daha genişletiyor. Ama aynı zamanda eski bir soruyu da yeniden soruyor: Bir eserin karşısında gerçekten durmak, onu yakından görmek, onunla aynı mekânı paylaşmak, hâlâ önemli mi?

Belki de dijital çağda, bir resmin karşısında sessizce durmak, her zamankinden daha değerli hale geldi.`,
  },
  {
    id: "p40",
    pageNumber: 40,
    type: "chapter",
    chapterNumber: 8,
    title: "Küresel Bir Sahne",
    subtitle: "Bienaller, müzeler ve sanat piyasası",
  },
  {
    id: "p41",
    pageNumber: 41,
    type: "text",
    title: "Küresel Bir Sahne",
    content: `Önceki kitabımızda, modern sanatın merkezinin Paris'ten New York'a kaydığını görmüştük. 20. yüzyılın sonlarından itibaren ise sanat dünyasının tek bir merkezi kalmadı. Sanat, küresel bir sahneye dönüştü.

Bu küresel sahnenin en önemli unsurlarından biri, bienallerdir. "Bienal", iki yılda bir düzenlenen büyük uluslararası sergiler için kullanılan bir terimdir.

Bienallerin en eskisi ve en ünlüsü, 1895'ten beri düzenlenen Venedik Bienali'dir. Bienalde pek çok ülke, kendi pavyonlarında, ülkelerini temsil eden sanatçıların eserlerini sergiler. Bu nedenle Venedik Bienali, zaman zaman "sanatın olimpiyatları" olarak anılır.

Almanya'nın Kassel kentinde düzenlenen "documenta" ise, 1955'ten beri genellikle beş yılda bir yapılan ve çağdaş sanatın en etkili sergilerinden biri kabul edilen bir etkinliktir. Önceki bölümlerde andığımız Beuys'un yedi bin meşe ağacı projesi de bu sergi kapsamında başlamıştı.

Bugün dünyanın pek çok kentinde, Sao Paulo'dan Şarika'ya, Gwangju'dan İstanbul'a kadar, önemli bienaller düzenlenmektedir. Bu bienaller, farklı coğrafyalardan sanatçıları bir araya getirerek, sanatın küresel bir diyalog alanı olmasını sağlar.`,
  },
  {
    id: "p42",
    pageNumber: 42,
    type: "text",
    content: `Çağdaş sanatın küresel yükselişinde müzeler de büyük bir rol oynadı. 1990'lardan itibaren dünyanın dört bir yanında, çarpıcı mimarileriyle dikkat çeken yeni çağdaş sanat müzeleri açıldı.

Bu müzelerin en ünlülerinden biri, 1997'de İspanya'nın Bilbao kentinde açılan Guggenheim Müzesi'dir. Mimar Frank Gehry'nin tasarladığı, titanyum plakalarla kaplı, kıvrımlı ve akışkan bina, açıldığı anda kentin simgesi haline geldi.

Müze, o güne kadar sanayi kenti olarak bilinen Bilbao'ya milyonlarca ziyaretçi çekti ve kentin ekonomisini ve imajını dönüştürdü. Bu başarı, sonradan "Bilbao etkisi" olarak anılacaktı. Dünyanın pek çok kenti, benzer bir dönüşümü yaşamak için iddialı müze projelerine girişti.

2000'de Londra'da açılan Tate Modern ise farklı bir yol izledi. Müze, Thames Nehri kıyısında, kullanılmayan dev bir elektrik santralinin dönüştürülmesiyle oluşturuldu. Santralin dev türbin salonu, önceki bölümde andığımız "Hava Projesi" gibi büyük ölçekli yerleştirmeler için eşsiz bir mekâna dönüştü.

Bu müzeler, sanatı yalnızca sergilemekle kalmayıp, kentlerin kültürel ve toplumsal hayatının merkezine yerleştirdi.`,
  },
  {
    id: "p43",
    pageNumber: 43,
    type: "text",
    content: `Çağdaş sanatın küresel yükselişi, sanat piyasasının da büyük bir dönüşüm geçirmesine yol açtı. Büyük müzayede evleri, uluslararası sanat fuarları ve dünyanın farklı kentlerinde şubeleri bulunan galeriler, sanat eserlerinin alım satımını küresel bir sektöre dönüştürdü.

Bazı çağdaş sanatçıların eserleri, olağanüstü fiyatlara satılmaya başladı. Bu durum, sanatın değerinin nasıl belirlendiği sorusunu yeniden gündeme getirdi. Bir eserin değeri, onun sanatsal niteliğinden mi, sanatçının ününden mi, yoksa piyasanın dinamiklerinden mi kaynaklanıyordu?

İngiliz sanatçı Damien Hirst, bu tartışmanın en çok konuşulan isimlerinden biri oldu. Hirst'ün 1991'de yaptığı, formaldehit dolu dev bir cam tankın içinde asılı duran bir köpekbalığından oluşan eseri, ölüm ve yaşam üzerine düşündüren çarpıcı bir imge olarak tanındı. Eserin uzun ve şiirsel adı, yaşayan birinin zihninde ölümün fiziksel olarak düşünülemezliğinden söz eder.

Sanat piyasasının bu kadar büyümesi, bazı sanatçılar ve eleştirmenler tarafından kaygıyla karşılandı. Onlara göre sanat, bir yatırım aracına dönüşme tehlikesiyle karşı karşıyaydı.

Bu tartışma, Pop Art'ın, kavramsal sanatın ve sokak sanatının sorduğu soruları yeniden canlandırdı: Sanat, sistemin içinden onu eleştirebilir mi?`,
  },
  {
    id: "p44",
    pageNumber: 44,
    type: "text",
    content: `Küresel sanat sahnesi, Batı dışındaki pek çok sanatçının uluslararası alanda tanınmasını da sağladı. Uzun süre Avrupa ve Kuzey Amerika merkezli bir bakışla yazılan sanat tarihi, artık çok daha geniş ve çok sesli bir hikâyeye dönüşüyordu.

Ganalı sanatçı El Anatsui, bu çok sesliliğin güçlü örneklerinden biridir. Anatsui, binlerce alüminyum şişe kapağını bakır tellerle birbirine bağlayarak, dev, parıldayan, kumaş gibi dalgalanan duvar heykelleri yaptı.

Bu eserler uzaktan bakıldığında, altın ve renkli iplerle dokunmuş geleneksel Batı Afrika kumaşlarını hatırlatır. Yakından bakıldığında ise, tüketim toplumunun atıklarından oluştuğu anlaşılır. Anatsui'nin eserleri, ticaret, sömürgecilik tarihi, tüketim ve dönüşüm üzerine katmanlı bir düşünce sunar. 2015'te Venedik Bienali, sanatçıyı yaşam boyu başarı ödülü olan Altın Aslan ile onurlandırdı.

Bugün Asya, Afrika, Latin Amerika ve Ortadoğu'dan sanatçılar, kendi tarihlerini, geleneklerini ve deneyimlerini, çağdaş sanatın küresel diliyle buluşturuyor. Bu karşılaşma, hem yerel hikâyelerin dünyaya ulaşmasını, hem de çağdaş sanatın kendi tanımının sürekli genişlemesini sağlıyor.

Bu küresel sahnenin önemli duraklarından biri de İstanbul'dur.`,
  },
  {
    id: "p45",
    pageNumber: 45,
    type: "chapter",
    chapterNumber: 9,
    title: "Bugünün Aynası",
    subtitle: "Türkiye'de çağdaş sanat ve yarının soruları",
  },
  {
    id: "p46",
    pageNumber: 46,
    type: "text",
    title: "Bugünün Aynası",
    content: `Önceki kitabımızda, Türkiye'de modern sanatın Osman Hamdi Bey'den D Grubu'na uzanan gelişimini izlemiştik. 20. yüzyılın son çeyreğinden itibaren, Türkiye'de de çağdaş sanat güçlü bir biçimde kendini göstermeye başladı.

Bu dönüşümün en önemli kilometre taşlarından biri, 1987'de İstanbul Kültür Sanat Vakfı tarafından ilk kez düzenlenen İstanbul Bienali oldu. Bienal, kısa sürede dünyanın önemli uluslararası sergileri arasında yer aldı.

İstanbul Bienali, kentin tarihi mekânlarını da sanatın sahnesine dönüştürdü. Eski bir sarnıç, bir antrepo, bir han ya da bir hamam, çağdaş sanat eserleriyle yeni bir anlam kazandı. Bizans'tan Osmanlı'ya uzanan katmanlı bir tarihin içinde, çağdaş sanat bugünün sorularını soruyordu.

2004'te İstanbul Modern, Türkiye'nin ilk modern ve çağdaş sanat müzesi olarak açıldı. Karaköy'de, Boğaz kıyısındaki bir antrepoda başlayan müze, 2023'te mimar Renzo Piano'nun tasarladığı yeni binasına taşındı.

Bunu, 2010'da kurulan ve 2019'da Dolapdere'deki yeni binasına taşınan Arter ile 2011'de açılan ve sanat, araştırma ve arşivi bir araya getiren SALT gibi kurumlar izledi.`,
  },
  {
    id: "p47",
    pageNumber: 47,
    type: "text",
    content: `Türkiye'den pek çok çağdaş sanatçı, uluslararası alanda önemli bir yer edindi.

Füsun Onur, Türkiye'de kavramsal sanatın öncülerinden biri olarak kabul edilir. Onur, 1960'lardan bu yana, gündelik malzemelerle, müzikal bir ritim ve şiirsel bir sadelikle yerleştirmeler üretti. 2022'de Venedik Bienali'nde Türkiye Pavyonu'nda, tel, boncuk ve küçük nesnelerden oluşan zarif figürlerle bir yerleştirme gerçekleştirdi.

İstanbul doğumlu ve uzun yıllardır Paris'te yaşayan Sarkis, ışık, ses, vitray ve hafıza üzerine kurulu eserleriyle tanınır. 2015'te Venedik Bienali'nde Türkiye'yi temsil etti.

Ayşe Erkmen, çalıştığı mekânın mimarisine, tarihine ve işlevine doğrudan müdahale eden yerleştirmeleriyle uluslararası bir ün kazandı. 2011'de Venedik Bienali'nde Türkiye Pavyonu için yaptığı yerleştirmede, kanal suyunu arıtan bir boru sistemini sergi alanının içinden geçirdi.

Kutluğ Ataman, insanların kendi hikâyelerini anlattığı çok ekranlı video yerleştirmeleriyle tanındı ve İngiltere'nin önemli sanat ödüllerinden Turner Ödülü'ne aday gösterildi.

Refik Anadol ise veri ve yapay zekâ ile çalışan bir medya sanatçısı olarak dünya çapında tanındı. New York'taki Modern Sanat Müzesi'nde, müzenin koleksiyonundan elde edilen verilerle sürekli değişen bir dijital eser sergiledi.`,
  },
  {
    id: "p48",
    pageNumber: 48,
    type: "text",
    content: `Bu kitapta gördüğümüz sanatçıların ve eserlerin ortak bir yanı var: Hepsi, kendi zamanlarının aynası.

Pop Art, tüketim toplumunun parlak yüzünü gösterdi. Minimalizm, gürültünün ortasında sessizliği aradı. Kavramsal sanat, gördüğümüzün ardındaki fikri sorguladı. Performans, bedenin ve anın değerini hatırlattı. Toprak sanatı ve yerleştirme, doğa ve mekânla ilişkimizi yeniden düşündürdü. Sokak sanatı ve kimlik sanatı, duyulmayan sesleri görünür kıldı. Video ve dijital sanat, ekranlarla çevrili hayatımızı yansıttı.

Çağdaş sanat, tek bir üslubu, tek bir akımı ya da tek bir malzemeyi tanımlamaz. Bir resim, bir heykel, bir video, bir performans, bir uygulama, bir bahçe, bir yürüyüş, bir konuşma… Hepsi çağdaş sanat olabilir.

Bu çeşitlilik, çağdaş sanatı zaman zaman kafa karıştırıcı kılar. Ama aynı zamanda onu son derece özgür ve canlı bir alan haline getirir.

Çağdaş sanatın önünde durduğumuzda, "Bu güzel mi?" sorusu çoğu zaman yeterli olmaz. "Bu bana ne düşündürüyor? Bana neyi fark ettiriyor? Neyi sorgulamamı istiyor?" soruları, eserin kapılarını açmanın daha iyi yollarıdır.`,
  },
  {
    id: "p49",
    pageNumber: 49,
    type: "text",
    content: `Yarının sanatı neye benzeyecek? Bu soruya kimse kesin bir cevap veremez.

Belki yapay zekâ, sanatçının en yakın ortağı olacak. Belki sanat, sanal dünyalarda, fiziksel bir karşılığı olmadan yaşayacak. Belki de iklim krizi, sanatçıları doğayla yeni bir ilişki kurmaya, malzemeleri ve üretim biçimlerini yeniden düşünmeye yöneltecek.

Ama bir şey kesin görünüyor: Sanat, insanın dünyayı anlama, ona bir anlam verme ve onu kalıcı kılma isteği var oldukça var olmaya devam edecek.

Bu seri boyunca, mağara duvarındaki bir bizondan bir müze odasındaki yapay güneşe, bir Mısır mezarındaki sonsuzluk arayışından bir ekrandaki veri akışına kadar uzun bir yol yürüdük. Biçimler, malzemeler ve teknikler sürekli değişti. Ama soru hep aynı kaldı: Gördüğümüzü, inandığımızı, korktuğumuzu ve sevdiğimizi nasıl görünür kılarız?

Her çağ, bu soruya kendi cevabını verdi. Bugünün sanatı da bizim çağımızın cevabıdır.

Bir çağdaş sanat eserinin önünde durduğunuzda, aslında bir aynanın önünde duruyorsunuz. Orada gördüğünüz şey, yalnızca sanatçının dünyası değil, bizim dünyamız, bizim sorularımız ve belki de kendinizsiniz.`,
  },
  {
    id: "p50",
    pageNumber: 50,
    type: "text",
    title: "Son Söz",
    content: `"Bugünün Aynası" ile birlikte, sanat tarihine yaptığımız beş kitaplık yolculuğun sonuna geldik.

"Taşın Hafızası"nda, antik dünyanın taşlarına kazınmış ilk soruları dinledik. "Işığın Yeniden Doğuşu"nda, Rönesans ustalarının insanı ve dünyayı yeniden keşfedişine tanık olduk. "Gölgenin İhtişamı"nda, Barok'un ışık ve karanlık arasındaki dramını izledik. "Kırılan Çerçeve"de, modern sanatın yüzyıllık kurallara başkaldırısını gördük. Ve bu kitapta, çağdaş sanatın aynasında kendi zamanımıza baktık.

Bu yolculuk, sanat tarihinin yalnızca küçük bir bölümünü kapsıyor. Dünyanın pek çok bölgesinin, pek çok kültürün ve pek çok sanatçının hikâyesi, bu sayfaların dışında kaldı. Ama umuyoruz ki bu seri, o hikâyeleri keşfetmek için bir başlangıç noktası olur.

Bir sonraki adım sizin. Bir müzenin kapısından girmek, bir bienali gezmek, bir sokak duvarına daha dikkatli bakmak, ya da belki elinize bir fırça, bir kalem, bir kamera almak.

Sanat, ona bakan gözlerle yaşar.

Zesta Art&Design olarak, bu yolculukta bize eşlik ettiğiniz için teşekkür ederiz.`,
  },
];

export const TOTAL_PAGES = BOOK_PAGES.length; // 51
