// Kaynak: isigin-yeniden-dogusu.md (dönüştürüldükten sonra silindi).
// Metin kaynak dosyayla birebir aynıdır; sayfa numaraları "<!-- SAYFA XX -->" işaretlerine karşılık gelir.
import type { BookPage, TableOfContentsEntry } from "./zarafetin-izinde";

export const BOOK_TITLE = "Işığın Yeniden Doğuşu";
export const BOOK_TITLE_NOTE = "(Rönesans)";
export const BOOK_SUBTITLE = "Rönesans ustalarının dünyasına bir yolculuk..";
export const BOOK_BRAND_LINE = "ZESTA ART&DESIGN";
export const BOOK_AUTHOR_LINE = "ZESTA ART&DESIGN";
export const COLOPHON_TITLE = "Işığın Yeniden Doğuşu";
export const COLOPHON_ROWS: [string, string][] = [["YAZAR","Zesta Art&Design"],["YAYIN YILI","2026"],["TÜM HAKLARI SAKLIDIR","© 2026 zesta Art&Design"]];
export const COLOPHON_NOTE = "Bu kitabın tamamı veya bir bölümü, Zesta'nın yazılı izni olmaksızın herhangi bir biçimde yeniden basılamaz.";

export const TABLE_OF_CONTENTS: TableOfContentsEntry[] = [
  { title: "Önsöz", pageNumber: 4 },
  { title: "I — Karanlıktan Çıkış", pageNumber: 5 },
  { title: "II — Floransa'nın Kubbesi", pageNumber: 10 },
  { title: "III — Taşa Dönen Beden", pageNumber: 15 },
  { title: "IV — Medici'nin Bahçesi", pageNumber: 20 },
  { title: "V — Kuzeyin Işığı", pageNumber: 25 },
  { title: "VI — Evrensel Bir Merak", pageNumber: 30 },
  { title: "VII — Mermerdeki Dev", pageNumber: 35 },
  { title: "VIII — Roma'nın Altın Çağı", pageNumber: 40 },
  { title: "IX — Işığın Mirası", pageNumber: 45 },
  { title: "Son Söz", pageNumber: 50 },
];

export const BOOK_PAGES: BookPage[] = [
  {
    id: "cover",
    pageNumber: 0,
    type: "cover",
    image: "/ebook/cover/isigin-yeniden-dogusu.png",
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
    content: `Bazı dönemler, insanlığın kendine yeniden bakmaya karar verdiği anlar gibidir. Rönesans böyle bir andı.

"Rönesans" kelimesi "yeniden doğuş" anlamına gelir. Neyin yeniden doğduğu sorusunun tek bir cevabı yok. Antik dünyanın unutulmuş bilgisi, insanın kendi aklına ve yeteneğine duyduğu güven, doğaya ve bedene duyulan merak… Hepsi aynı yüzyıllarda, aynı şehirlerde, çoğu zaman aynı atölyelerde yeniden canlandı.

"Işığın Yeniden Doğuşu" bu canlanmayı dokuz bölümde izliyor. Giotto'nun duvarlarından Brunelleschi'nin kubbesine, Donatello'nun bronzlarından Botticelli'nin tanrıçalarına, Flaman ustalarının ışıltılı yağlıboyalarından Leonardo, Michelangelo ve Raphael'in büyük eserlerine, oradan Venedik'in renklerine uzanıyor.

Bu ustaların her biri, bir öncekinin açtığı kapıdan geçti ve bir sonrakine yeni bir kapı açtı. Rönesans'ı anlamak, bu kapıların nasıl açıldığını görmekle başlar.

Önceki kitabımız "Taşın Hafızası"nda antik dünyanın izlerini sürmüştük. Şimdi o izlerin, yüzyıllar sonra yeni bir nesil tarafından nasıl yeniden okunduğuna bakıyoruz.`,
  },
  {
    id: "p05",
    pageNumber: 5,
    type: "chapter",
    chapterNumber: 1,
    title: "Karanlıktan Çıkış",
    subtitle: "Giotto ve Rönesans'ın habercileri",
  },
  {
    id: "p06",
    pageNumber: 6,
    type: "text",
    title: "Karanlıktan Çıkış",
    content: `Orta Çağ İtalya'sında kilise duvarlarını ve sunakları süsleyen resimlerin büyük bölümü, Bizans geleneğinin izlerini taşıyordu. Altın zeminler üzerinde duran azizler ve Meryem figürleri, ağırbaşlı, düz ve dünyevi olanın ötesinde görünüyordu. Bu resimler, izleyiciye bir hikâye anlatmaktan çok, kutsal olanın varlığını hatırlatıyordu.

13. yüzyılın sonlarında Floransalı ressam Cimabue, bu geleneğin içinde kalarak figürlerine biraz daha hacim ve duygu katmaya başladı. Ama asıl dönüşüm, onun öğrencisi olduğu anlatılan Giotto di Bondone ile geldi.

Giotto'nun figürleri ayakları yere basan, ağırlığı olan insanlardır. Elbiselerinin altında bir beden hissedilir. Yüzlerinde keder, şaşkınlık, sevgi ve öfke okunur. Altın zemin yerini mavi bir gökyüzüne, kayalık bir manzaraya, sade bir mimariye bırakır.

Şair Dante, "İlahi Komedya"da Giotto'nun ününün Cimabue'nünkünü gölgede bıraktığını yazmıştı. Bu, bir ressamın adının döneminin en büyük edebi eserinde anılması demekti. Ressam artık yalnızca bir zanaatkâr değil, adı bilinen ve konuşulan bir kişiydi.

Giotto ile birlikte resim, kutsal bir simge olmaktan çıkıp insanın yaşadığı bir dünyanın penceresi olmaya başladı.`,
  },
  {
    id: "p07",
    pageNumber: 7,
    type: "text",
    content: `Giotto'nun en etkileyici eserleri, 14. yüzyılın başlarında Padova'daki Scrovegni Şapeli'nin duvarlarına yaptığı fresklerdir. Şapelin içine giren kişi, tavandan zemine kadar, Meryem'in ve İsa'nın hayatını anlatan sahnelerle çevrilir. Tavan, yıldızlarla bezeli derin bir lacivert gökyüzüdür.

Bu sahnelerin en ünlülerinden biri, İsa'nın ölümünün ardından yakınlarının yasını anlatan "Ağıt" sahnesidir. Figürler cesedin etrafında toplanmıştır. Bazıları eğilmiş, bazıları kollarını açmış, gökyüzünde melekler acı içinde kıvranır.

Giotto bu sahnede izleyicinin dikkatini yönlendirmek için akıllıca bir yol kullanır. Kayalık bir yamaç, eğik bir çizgi halinde aşağı iner ve gözümüzü doğrudan Meryem ile İsa'nın yüzlerine götürür. Önde, sırtı bize dönük oturan figürler ise sahneye bizi dahil eder. Biz de onlarla birlikte, o yasın içindeyiz.

Freskler, yaş sıva üzerine hızla çalışmayı gerektiren bir teknikti. Ressam her gün yalnızca kuruyacak kadar sıva hazırlar, o bölümü bitirmek zorundaydı. Bu zorluk, Giotto'nun ustalığını daha da etkileyici kılar.

Scrovegni Şapeli, Rönesans'ın başlangıcından yaklaşık bir asır önce yapılmıştı. Ama o yeni dönemin bütün sorularını şimdiden soruyordu.`,
  },
  {
    id: "p08",
    pageNumber: 8,
    type: "text",
    content: `Giotto'nun açtığı yol hemen bir dönüşüme yol açmadı. 14. yüzyıl, Avrupa için ağır bir yüzyıl oldu. 1340'ların sonunda başlayan ve "Kara Ölüm" olarak anılan veba salgını, kıtanın nüfusunun büyük bir bölümünün ölümüne yol açtı. Floransa ve Siena gibi kentler de bu felaketten ağır biçimde etkilendi.

Siena'da ise farklı bir resim geleneği gelişiyordu. Duccio ve onun ardından gelen Simone Martini gibi ressamlar, zarif çizgiler, parlak renkler ve altın süslemelerle dolu, şiirsel bir üslup geliştirdi. Ambrogio Lorenzetti'nin Siena Belediye Sarayı'ndaki "İyi ve Kötü Yönetimin Etkileri" freskleri ise kentin ve kırsalın gündelik hayatını ayrıntılı bir panoramada gösterdi.

Aynı yüzyılda şair Petrarca, antik Roma yazarlarının eserlerini tutkuyla arayıp toplamaya başladı. Petrarca, kendisinden önceki yüzyılları bir karanlık dönem olarak gördü ve antik dünyanın ışığına dönülmesi gerektiğini savundu.

Bu düşünce, sonradan "hümanizm" olarak adlandırılacak bir hareketin tohumlarını attı. Hümanistler, Latince ve Yunanca metinleri inceleyerek insanın aklını, erdemini ve yaratıcılığını yücelttiler.

Sanatın yeniden doğuşu, bu düşünce iklimi içinde gerçekleşecekti.`,
  },
  {
    id: "p09",
    pageNumber: 9,
    type: "text",
    content: `Rönesans'ı başlatan tek bir olay, tek bir tarih yoktur. Ama sanat tarihçileri genellikle 15. yüzyılın başındaki Floransa'yı bu dönüşümün merkezi olarak görür.

Floransa, bu dönemde zengin ve kendinden emin bir kentti. Yün ve kumaş ticareti, bankacılık ve uluslararası ilişkiler kente büyük bir servet getiriyordu. Bu servetin bir bölümü kiliselere, kamu yapılarına ve sanat eserlerine harcanıyordu.

Kentin loncaları, yani meslek birlikleri, sanatçılara önemli siparişler veriyordu. Bu siparişler çoğu zaman yarışmalarla dağıtılıyordu. Sanatçılar birbirleriyle yarışıyor, birbirlerinden öğreniyor ve sürekli yeni çözümler arıyordu.

Bu rekabet ortamında genç bir kuşak yetişti. Bir mimar, bir heykeltıraş ve bir ressam, sanatın kurallarını yeniden yazacaktı: Brunelleschi, Donatello ve Masaccio.

Giotto'nun bir asır önce başlattığı arayış, şimdi bir sistem haline gelecekti. Sanatçılar yalnızca dünyayı daha gerçekçi göstermekle kalmayacak, bunun kurallarını da keşfedecekti.

Bir sonraki bölümde bu keşfin en görkemli sembolüne, Floransa'nın siluetine hâlâ hâkim olan büyük kubbeye bakıyoruz.`,
  },
  {
    id: "p10",
    pageNumber: 10,
    type: "chapter",
    chapterNumber: 2,
    title: "Floransa'nın Kubbesi",
    subtitle: "Brunelleschi, perspektif ve yeni bir şehir",
  },
  {
    id: "p11",
    pageNumber: 11,
    type: "text",
    title: "Floransa'nın Kubbesi",
    content: `1401 yılında Floransa'da bir yarışma düzenlendi. Kentin vaftizhanesi için yeni bronz kapılar yapılacaktı. Yarışmacılardan, İbrahim'in oğlu İshak'ı kurban etmek üzere olduğu sahneyi bir bronz kabartma olarak hazırlamaları istendi.

Yarışmaya katılanlar arasında iki genç vardı: Lorenzo Ghiberti ve Filippo Brunelleschi. Jüri sonunda Ghiberti'yi seçti. Her iki sanatçının yarışma kabartmaları bugün Floransa'daki Bargello Müzesi'nde yan yana görülebilir.

Ghiberti, bu kapıları tamamlamak için yirmi yılı aşkın bir süre çalıştı. Ardından vaftizhanenin bir başka kapısı için yeni bir sipariş aldı. Bu ikinci kapılar, perspektifle derinleştirilmiş, altın kaplı on büyük panodan oluşuyordu. Anlatılana göre Michelangelo, bu kapıların cennetin kapısı olmaya layık olduğunu söylemişti. O günden beri "Cennet Kapıları" olarak anılırlar.

Yarışmayı kaybeden Brunelleschi ise farklı bir yola girdi. Arkadaşı Donatello ile birlikte Roma'ya gittiği, antik yapıları ölçüp inceleyerek uzun süre orada kaldığı anlatılır.

Bu kayıp, belki de Rönesans'ın en büyük mimari başarısının başlangıcıydı.`,
  },
  {
    id: "p12",
    pageNumber: 12,
    type: "text",
    content: `Floransa Katedrali, yani Santa Maria del Fiore, 13. yüzyılın sonunda inşa edilmeye başlanmıştı. Ancak yapının merkezinde dev bir boşluk vardı. Planlanan kubbe o kadar genişti ki, kimse onu nasıl inşa edeceğini bilmiyordu.

Dönemin geleneksel yöntemi, kubbeyi yapım sırasında taşıyacak dev ahşap iskeleler kurmaktı. Ama bu genişlikte bir açıklık için gereken ahşap miktarı neredeyse imkânsızdı.

Brunelleschi'nin çözümü cesurdu. Kubbe, iç içe geçmiş iki kabuktan oluşacaktı. Tuğlalar, birbirine kilitlenen balıksırtı bir düzende yerleştirilecek, böylece yapı inşa edilirken kendi kendini taşıyabilecekti. Brunelleschi, ağır malzemeleri yukarı kaldırmak için yeni makineler de tasarladı.

Kubbenin inşası 1420'de başladı ve yaklaşık on altı yıl sürdü. Ortaya çıkan yapı, Floransa'nın simgesi haline geldi. Bugün bile kentin her köşesinden görünen bu kırmızı kubbe, insan aklının ve cesaretinin bir anıtı gibi yükselir.

Brunelleschi'nin başarısı yalnızca teknik değildi. O, bir mimarın sadece bir usta değil, bir mühendis, bir mucit ve bir düşünür olabileceğini gösterdi.`,
  },
  {
    id: "p13",
    pageNumber: 13,
    type: "text",
    content: `Brunelleschi'ye atfedilen bir başka buluş, resim sanatını kökünden değiştirdi: doğrusal perspektif.

Anlatılana göre Brunelleschi, 15. yüzyılın başlarında Floransa vaftizhanesinin bir resmini yaptı. Resmin ortasında küçük bir delik açtı. İzleyici, resmin arkasından bu delikten bakıyor, önüne tuttuğu bir aynada resmin yansımasını görüyordu. Ayna indirildiğinde gerçek vaftizhane, kaldırıldığında resim görülüyordu. İkisi neredeyse birebir örtüşüyordu.

Bu deneyin ardındaki fikir basitti ama devrimciydi. Birbirine paralel çizgiler, uzaklaştıkça tek bir noktada, "kaçış noktası"nda birleşiyormuş gibi görünür. Bu kural uygulandığında, iki boyutlu bir yüzey üzerinde inandırıcı bir derinlik yaratılabilir.

Birkaç yıl sonra mimar ve düşünür Leon Battista Alberti, resim üzerine yazdığı kitapta bu yöntemi sistemli bir biçimde açıkladı. Alberti'ye göre bir resim, izleyicinin içinden baktığı açık bir pencere gibiydi.

Perspektif, sanatçılara dünyayı matematiksel bir düzen içinde kurma imkânı verdi. Resim artık hem bir sanat hem de bir bilimdi.`,
  },
  {
    id: "p14",
    pageNumber: 14,
    type: "text",
    content: `Perspektifin gücünü ilk kez çarpıcı bir biçimde gösteren ressam, genç Masaccio oldu.

Floransa'daki Santa Maria Novella Kilisesi'nde bulunan "Kutsal Üçleme" freski, izleyicide sanki duvarda bir şapel açılmış gibi bir yanılsama yaratır. Antik Roma mimarisinden esinlenen bir tonoz, derinliğe doğru uzanır. Çarmıhtaki İsa, onun arkasında Tanrı, iki yanında Meryem ve Yahya, en önde ise resmi sipariş eden karı koca diz çökmüştür.

Masaccio'nun Brancacci Şapeli'ndeki freskleri de aynı güçle etkiler. "Cennetten Kovulma" sahnesinde Âdem ellerini yüzüne kapatmış, Havva başını geriye atmış, acıyla haykırır. Bu figürlerde Giotto'nun başlattığı insani duygu, yeni bir yoğunluğa ulaşır. Işık, tek bir kaynaktan gelir ve bedenlere gerçek bir hacim verir.

Masaccio yalnızca yirmi yedi yaşında, hayatının baharında öldü. Ama kısa hayatında yaptığı eserler, sonraki kuşakların ressamları için bir okul oldu. Michelangelo da dahil pek çok genç sanatçı, Brancacci Şapeli'ne gelip bu freskleri kopyalayarak çalıştı.

Brunelleschi mimariyi, Masaccio resmi yeniden kurdu. Heykelde ise bir başka büyük usta aynı dönüşümü gerçekleştiriyordu.`,
  },
  {
    id: "p15",
    pageNumber: 15,
    type: "chapter",
    chapterNumber: 3,
    title: "Taşa Dönen Beden",
    subtitle: "Donatello ve heykelin yeniden doğuşu",
  },
  {
    id: "p16",
    pageNumber: 16,
    type: "text",
    title: "Taşa Dönen Beden",
    content: `Donatello, Brunelleschi'nin yakın arkadaşı ve Rönesans heykelinin en büyük öncüsüydü. Uzun hayatı boyunca mermer, bronz, ahşap ve pişmiş toprakla çalıştı ve neredeyse her malzemede yeni bir şey denedi.

Floransa'daki Orsanmichele Kilisesi'nin dış duvarlarında, kentin loncalarının koruyucu azizlerinin heykelleri için nişler vardı. Donatello'nun bu nişler için yaptığı heykellerden biri, Aziz Markos'tur.

Bu heykelde, antik Yunan heykelinden tanıdığımız bir duruş yeniden karşımıza çıkar. Azizin ağırlığı tek bir bacağına verilmiştir, diğer dizi hafifçe bükülmüştür. Elbisesinin kıvrımları, bu duruşu takip ederek bedenin hareketini ortaya koyar. Antik dünyanın "kontrapposto" denen bu duruşu, yaklaşık bin yıl sonra yeniden hayat bulmuştu.

Donatello'nun bir başka niş heykeli olan Aziz Yorgi ise genç, kararlı ve tetikte bir savaşçı olarak gösterilir. Heykelin kaidesindeki küçük kabartmada, ejderhayla savaşan aziz, perspektifle derinleştirilmiş bir manzaranın içinde yer alır. Donatello, Brunelleschi'nin perspektif fikrini çok erken bir tarihte heykele uyarlamıştı.

Heykel, yeniden canlı bir bedene dönüşüyordu.`,
  },
  {
    id: "p17",
    pageNumber: 17,
    type: "text",
    content: `Donatello'nun en ünlü ve belki de en cesur eseri, bronz Davut heykelidir. Genç çoban Davut, dev Golyat'ı yendikten sonra ayakta durur. Bir ayağı devin kesik başının üzerindedir. Başında çiçeklerle süslü bir şapka, elinde bir kılıç vardır.

Bu heykelin en dikkat çekici özelliği, Davut'un çıplak olmasıdır. Donatello'nun Davut'u, antik çağdan bu yana yapılmış ilk serbest duran, yani bir duvara ya da nişe bağlı olmayan, çıplak bronz heykel olarak kabul edilir.

Heykelin kesin tarihi ve kimin için yapıldığı hâlâ tartışılır. Ancak bir dönem Medici ailesinin sarayının avlusunda durduğu bilinir.

Davut'un bedeni, Klasik Yunan heykellerinin atletik idealinden farklıdır. İnce, genç, neredeyse kırılgandır. Bu figür, kaba kuvveti değil, zekâyı ve inancı temsil eder. Floransa için Davut, güçlü düşmanlarına karşı ayakta duran küçük ama cesur kentin bir simgesiydi.

Bu simge, yaklaşık altmış yıl sonra bir başka büyük heykeltıraşın elinde çok farklı bir biçimde yeniden ortaya çıkacaktı.`,
  },
  {
    id: "p18",
    pageNumber: 18,
    type: "text",
    content: `Donatello'nun Padova'da yaptığı atlı heykel, antik geleneği yeniden canlandıran bir başka cesur adımdı. Bu heykel, "Gattamelata" lakabıyla bilinen paralı asker komutanı Erasmo da Narni'yi gösterir.

Antik Roma'dan kalma atlı heykellerin en ünlüsü, önceki kitabımızda andığımız Marcus Aurelius heykeliydi. Donatello'nun Gattamelata'sı, Rönesans'ta yapılan ilk büyük bronz atlı heykeller arasındadır. Komutan, sakin ve kendinden emin bir ifadeyle atının üzerinde oturur. Bir imparator değil, ama bir imparator kadar onurlu bir figürdür.

Donatello'nun yaşlılık döneminde yaptığı eserler ise bambaşka bir dünyaya aittir. Ahşaptan oyduğu "Mecdelli Meryem" heykeli, yıllarını çölde tövbe ederek geçirmiş, zayıflamış, saçları bedenini örten yaşlı bir kadını gösterir. Bu heykelde güzellik değil, acı ve içtenlik vardır.

Bu eser, Rönesans'ın yalnızca ideal güzelliği değil, insanın en kırılgan halini de gösterebildiğini kanıtlar.

Donatello, kendinden sonra gelen bütün heykeltıraşların ustası oldu. Michelangelo, onun eserlerini dikkatle inceleyerek yetişen sanatçıların başında geliyordu.`,
  },
  {
    id: "p19",
    pageNumber: 19,
    type: "text",
    content: `15. yüzyılın ortalarına gelindiğinde, Floransa'da yeni bir sanat dili oturmuştu. Perspektif, anatomi, antik biçimlere duyulan ilgi ve insani duygu, bu dilin temel unsurlarıydı.

Bu yeni dil, kentin pek çok atölyesinde gelişmeye devam etti. Ressam Fra Angelico, San Marco Manastırı'nın rahip hücrelerine sade ve huzur dolu freskler yaptı. Paolo Uccello, perspektife olan tutkusunu savaş sahnelerinde, yere düşmüş mızraklar ve atların düzenli dizilişiyle gösterdi.

Floransa dışında da yeni bir anlayış yayılıyordu. Piero della Francesca, matematik ve geometri bilgisini resimlerine yansıttı. Onun eserlerinde figürler, sakin, ağırbaşlı ve neredeyse geometrik bir düzen içinde yer alır. Işık, bu sahneleri berrak ve sessiz bir atmosferle doldurur.

Andrea Mantegna ise Mantova'da, perspektifi şaşırtıcı yanılsamalar yaratmak için kullandı. Mantova Dük Sarayı'ndaki bir odanın tavanına, gökyüzüne açılan yuvarlak bir pencere resmetti. Pencerenin kenarından aşağıya bakan insanlar ve melekler, izleyiciyi şaşırtır.

Sanatçılar artık yalnızca dünyayı göstermiyor, onunla oynuyor, izleyicinin gözünü kandırıyorlardı.`,
  },
  {
    id: "p20",
    pageNumber: 20,
    type: "chapter",
    chapterNumber: 4,
    title: "Medici'nin Bahçesi",
    subtitle: "Botticelli ve hümanist düşünce",
  },
  {
    id: "p21",
    pageNumber: 21,
    type: "text",
    title: "Medici'nin Bahçesi",
    content: `Floransa'daki Rönesans'ı anlatırken bir aileyi anmadan geçmek mümkün değildir: Medici ailesi.

Medici'ler, bankacılıkla zenginleşmiş bir aileydi. 15. yüzyılda Cosimo de' Medici, resmi bir unvan taşımasa da kentin en güçlü adamı haline geldi. Cosimo, kiliselere, manastırlara ve kütüphanelere büyük bağışlar yaptı. Mimarları, heykeltıraşları ve ressamları himaye etti.

Cosimo'nun torunu Lorenzo de' Medici, "Muhteşem Lorenzo" lakabıyla anılır. Lorenzo, bir şair, bir diplomat ve büyük bir sanat hamisiydi. Onun döneminde Floransa, Avrupa'nın en parlak kültür merkezlerinden biri oldu.

Medici çevresinde toplanan düşünürler, antik Yunan filozofu Platon'un eserlerini incelediler. Marsilio Ficino, Platon'un eserlerini Latinceye çevirdi. Bu düşünürlere göre dünyadaki güzellik, ilahi olanın bir yansımasıydı. Güzel bir bedeni, güzel bir manzarayı seyretmek, ruhu yüceltebilirdi.

Bu düşünce, sanatçılara antik tanrılar ve mitolojik konular üzerine çalışma özgürlüğü verdi. Hristiyan inancıyla antik mitoloji, aynı sanat eserinde buluşabiliyordu.`,
  },
  {
    id: "p22",
    pageNumber: 22,
    type: "text",
    content: `Medici çevresinin en çok tanınan ressamı Sandro Botticelli'dir. Botticelli'nin eserleri, Floransa Rönesans'ının en zarif ve en şiirsel yüzünü temsil eder.

Bugün Floransa'daki Uffizi Galerisi'nde sergilenen "Venüs'ün Doğuşu", belki de Rönesans'ın en çok tanınan resimlerinden biridir. Aşk ve güzellik tanrıçası Venüs, denizden doğmuş, büyük bir deniz kabuğunun üzerinde kıyıya doğru süzülür. Solda rüzgâr tanrıları ona doğru üfler, sağda bir figür onu bir pelerinle karşılamaya hazırlanır.

Bu resimde Venüs'ün bedeni, gerçek bir anatomiye tam olarak uymaz. Boynu uzun, omuzları eğimlidir, duruşu dengesiz görünür. Ama bu "hatalar", Botticelli'nin bilinçli seçimleridir. O, gerçek bir kadını değil, ideal bir güzelliğin şiirsel bir imgesini resmetmek istiyordu.

Antik dünyadan çıplak bir tanrıçanın büyük ölçekli bir tabloda bu kadar merkezi bir yer alması, döneminde oldukça cesur bir adımdı. Botticelli, antik mitolojiyi Rönesans'ın görsel diline taşıyan ressamların başında geliyordu.`,
  },
  {
    id: "p23",
    pageNumber: 23,
    type: "text",
    content: `Botticelli'nin bir başka ünlü eseri, aynı galeride sergilenen "Primavera", yani "Bahar" tablosudur.

Resim, çiçeklerle dolu bir portakal bahçesinde geçer. Ortada Venüs durur, üzerinde gözleri bağlı küçük Aşk tanrısı ok atmaya hazırlanır. Solda üç zarif kadın, Üç Güzeller, el ele dans eder. Sağda rüzgâr tanrısı bir periyi yakalar ve peri, çiçeklerle süslü bir elbiseyle Bahar tanrıçasına dönüşür.

Bu tablonun tam olarak ne anlattığı, yüzyıllardır tartışılır. Kimileri onu bir düğün hediyesi olarak yorumlar, kimileri Platoncu aşk felsefesinin bir alegorisi olarak okur. Kesin olan şey, resmin bir bilmece gibi okunmak üzere tasarlandığıdır.

Primavera'da yüzlerce farklı bitki türü özenle resmedilmiştir. Bu çiçeklerin çoğu, Floransa çevresinde baharda açan bitkilerdir. Botticelli, şiirsel bir hayal dünyasını gerçek doğanın ayrıntılarıyla birleştirir.

Bu eserler, Rönesans'ın yalnızca bilimsel bir gerçekçilik arayışı olmadığını, aynı zamanda bir şiir, bir felsefe ve bir hayal gücü dönemi olduğunu gösterir.`,
  },
  {
    id: "p24",
    pageNumber: 24,
    type: "text",
    content: `Medici Floransası'nın parlak dönemi uzun sürmedi. 1492'de Muhteşem Lorenzo öldü. Kısa bir süre sonra Medici ailesi kentten sürüldü.

Bu dönemde Floransa'da Dominiken rahip Girolamo Savonarola'nın etkisi büyüdü. Savonarola, kentin zenginliğini, lüksünü ve dünyevi zevklerini sert bir dille eleştirdi. Vaazlarında Floransalıları tövbeye çağırdı.

1497'de kentin meydanında "kibir şenlik ateşi" olarak anılan büyük bir ateş yakıldı. Aynalar, süs eşyaları, kitaplar, müzik aletleri ve bazı sanat eserleri bu ateşe atıldı. Bir yıl sonra ise Savonarola'nın kendisi aynı meydanda idam edildi.

Botticelli'nin de bu dönemde Savonarola'nın etkisinde kaldığı yaygın olarak anlatılır. Son dönem eserleri, eski şiirsel neşesinden uzak, daha karanlık ve daha dindar bir havaya bürünür.

Floransa'nın bu çalkantılı yılları, Rönesans'ın tek bir düz çizgide ilerlemediğini hatırlatır. Sanat, her zaman içinde doğduğu toplumun inançlarından, korkularından ve çatışmalarından etkilenir.

Ama Floransa'nın açtığı kapı artık kapanamazdı. Yeni dönemin büyük ustaları, bu kentte yetişmişti ve İtalya'nın dört bir yanına dağılmaya hazırdı.`,
  },
  {
    id: "p25",
    pageNumber: 25,
    type: "chapter",
    chapterNumber: 5,
    title: "Kuzeyin Işığı",
    subtitle: "Flaman ustaları ve yağlıboyanın büyüsü",
  },
  {
    id: "p26",
    pageNumber: 26,
    type: "text",
    title: "Kuzeyin Işığı",
    content: `Rönesans çoğu zaman yalnızca bir İtalyan hikâyesi gibi anlatılır. Oysa aynı yüzyılda, Avrupa'nın kuzeyinde, bugünkü Belçika ve Hollanda topraklarında başka bir sanat devrimi yaşanıyordu.

Flandre bölgesinin Brugge ve Gent gibi kentleri, ticaret sayesinde zenginleşmişti. Bu kentlerin tüccarları, din adamları ve soyluları, sanatçılara önemli siparişler veriyordu.

Flaman ressamlarının en büyük katkısı, yağlıboya tekniğini olağanüstü bir ustalık düzeyine taşımalarıydı. Yağlıboya bu dönemde icat edilmemişti, ama Flaman ustaları onu daha önce görülmemiş bir incelikle kullanmayı öğrendi.

Yağlıboya, yavaş kurur. Bu sayede ressam renkleri birbirine karıştırabilir, ince ve saydam katmanlar halinde üst üste sürebilirdi. Bu katmanlardan geçen ışık, resme parlak, derin ve neredeyse mücevher gibi bir parıltı verirdi.

Flaman ressamları bu teknikle en küçük ayrıntıyı bile gösterebiliyordu: bir kumaşın dokusu, bir metal kabın parıltısı, bir pencereden süzülen ışık, bir yüzün en ince kırışığı. Kuzeyin ışığı, Güney'in perspektifinden farklı bir yoldan dünyayı yeniden keşfediyordu.`,
  },
  {
    id: "p27",
    pageNumber: 27,
    type: "text",
    content: `Flaman resminin en büyük ustası Jan van Eyck'tir. Van Eyck'in en önemli eserlerinden biri, Gent'teki Aziz Bavo Katedrali'nde bulunan büyük sunaktır. "Gent Sunağı" olarak bilinen bu eser, 1432'de tamamlandı. Sunağa yazılan bir yazıta göre ağabeyi Hubert van Eyck'in başladığı bu eseri Jan bitirdi.

Açılır kapanır panellerden oluşan bu dev sunağın merkezinde, bir çayırın ortasında bir sunak üzerinde duran kutsal kuzu yer alır. Dört bir yandan azizler, şehitler, din adamları ve hacılar kuzuya doğru yürür. Çayırdaki çiçekler, uzaktaki kentin kuleleri, figürlerin elbiselerindeki mücevherler, hepsi şaşırtıcı bir ayrıntıyla resmedilmiştir.

Van Eyck'in bir başka ünlü eseri, Londra'daki Ulusal Galeri'de bulunan "Arnolfini Portresi"dir. Bir oda içinde el ele tutuşmuş bir çift görülür. Arka duvarda asılı küçük, dışbükey bir ayna, odanın tamamını ve kapıda duran iki kişiyi yansıtır.

Aynanın üzerinde Latince bir yazı vardır: "Jan van Eyck buradaydı, 1434." Ressam, kendi varlığını hem bir imza hem de bir tanıklık olarak resmin içine yerleştirmiştir.`,
  },
  {
    id: "p28",
    pageNumber: 28,
    type: "text",
    content: `Jan van Eyck'ten sonra gelen Flaman ressamları, bu geleneği farklı yönlere taşıdı.

Rogier van der Weyden, duygunun ressamıydı. Onun "Haçtan İndiriliş" adlı büyük sunak resmi, Madrid'deki Prado Müzesi'ndedir. İsa'nın cansız bedeni haçtan indirilirken, Meryem bayılarak yere yığılır. Meryem'in bedeninin çizdiği eğri, İsa'nın bedeninin eğrisini tekrar eder. Yüzlerdeki gözyaşları, neredeyse dokunulabilecek kadar gerçektir.

Bir sonraki kuşakta Hieronymus Bosch, bambaşka bir dünya yarattı. Prado Müzesi'ndeki "Dünyevi Zevkler Bahçesi" adlı üç panelli eseri, sanat tarihinin en gizemli tablolarından biridir.

Sol panelde cennet bahçesi, ortada çıplak insanların, dev meyvelerin ve garip yaratıkların dolaştığı tuhaf bir dünya, sağda ise karanlık ve korkunç bir cehennem görülür. Bosch'un hayal gücü, yüzyıllar sonra bile izleyicileri şaşırtmaya ve yorumcuları uğraştırmaya devam eder.

Flaman sanatı, İtalyan sanatından farklı olarak antik dünyaya daha az ilgi duyar. Onun odak noktası, dünyanın kendisinin ayrıntılı, sabırlı ve neredeyse bilimsel bir gözlemidir.`,
  },
  {
    id: "p29",
    pageNumber: 29,
    type: "text",
    content: `15. yüzyılın ortalarında Avrupa'da bir başka büyük yenilik yaşandı: Matbaa. Gutenberg'in hareketli harflerle baskı yöntemi, kitapların ve imgelerin hızla çoğaltılmasını mümkün kıldı. Ahşap ve metal üzerine yapılan oymalarla basılan gravürler, sanat eserlerinin ilk kez binlerce kişiye ulaşmasını sağladı.

Bu yeni imkânı en iyi kullanan sanatçı, Alman ressam ve gravürcü Albrecht Dürer'dir. Dürer, gençliğinde İtalya'ya gitti ve orada perspektif, oran ve antik sanat üzerine yapılan çalışmaları yakından inceledi. Kuzeyin ayrıntı ustalığını, Güney'in teorik bilgisiyle birleştirdi.

Dürer'in 1500 yılında yaptığı kendi portresi, kendini önden, simetrik bir duruşla, neredeyse kutsal bir figür gibi gösterir. Bu portre, sanatçının kendi değerine olan güveninin güçlü bir ifadesidir.

Dürer'in "Melankoli I" adlı bakır gravürü ise sanat tarihinin en çok yorumlanan eserlerinden biridir. Kanatlı bir figür, etrafı ölçü aletleri, geometrik cisimler ve sayılarla çevrili halde, düşünceli ve hareketsiz oturur. Yaratıcı dehanın ağırlığını anlatan bir imge olarak okunur.

Kuzey ve Güney, farklı yollardan aynı keşfe ulaşıyordu: Dünyayı ve insanı yeni bir dikkatle görmek.`,
  },
  {
    id: "p30",
    pageNumber: 30,
    type: "chapter",
    chapterNumber: 6,
    title: "Evrensel Bir Merak",
    subtitle: "Leonardo da Vinci",
  },
  {
    id: "p31",
    pageNumber: 31,
    type: "text",
    title: "Evrensel Bir Merak",
    content: `1452 yılında, Floransa yakınlarındaki Vinci kasabasında bir çocuk doğdu. Leonardo adını alan bu çocuk, sonradan Rönesans'ın "evrensel insan" idealinin en büyük örneği olarak anılacaktı.

Leonardo, gençliğinde Floransa'da, heykeltıraş ve ressam Andrea del Verrocchio'nun atölyesine girdi. Rönesans'ta sanatçılar genellikle bu şekilde, bir ustanın yanında çırak olarak yetişirdi. Boya hazırlamayı, fırça temizlemeyi, kopyalar yapmayı öğrenir, zamanla ustalarının eserlerinde bazı bölümleri kendileri yaparlardı.

Verrocchio'nun "İsa'nın Vaftizi" adlı tablosunda, sol alttaki meleklerden birinin genç Leonardo tarafından resmedildiği anlatılır. Vasari'ye göre bu melek o kadar güzeldi ki, Verrocchio bir daha resim yapmamaya karar verdi. Bu hikâyenin ne kadarının gerçek olduğunu bilmiyoruz. Ama Leonardo'nun yeteneğinin çok erken fark edildiği açıktır.

Leonardo yalnızca bir ressam değildi. Anatomiden mühendisliğe, bitkilerden suyun hareketine, uçan makinelerden kent planlamasına kadar sayısız konuyla ilgilendi. Binlerce sayfalık defterlerine gözlemlerini, çizimlerini ve fikirlerini aynalı, yani tersten okunan bir yazıyla kaydetti.

Ona göre resim yapmak, dünyayı anlamanın bir yoluydu.`,
  },
  {
    id: "p32",
    pageNumber: 32,
    type: "text",
    content: `Leonardo, otuz yaşlarında Floransa'dan ayrılıp Milano'ya gitti ve uzun yıllar Milano Dükü Ludovico Sforza'nın hizmetinde çalıştı.

Bu dönemde yaptığı en ünlü eser, Milano'daki Santa Maria delle Grazie Manastırı'nın yemekhanesinin duvarına yaptığı "Son Akşam Yemeği"dir. İsa, havarileriyle birlikte uzun bir masanın ortasında oturur. Az önce, aralarından birinin kendisine ihanet edeceğini söylemiştir.

Leonardo, bu sözlerin yarattığı şoku resmeder. Havariler üçerli gruplar halinde birbirine döner, şaşırır, itiraz eder, soru sorar. Her birinin el hareketi ve yüz ifadesi farklı bir duyguyu anlatır. Ortadaki İsa ise sakin ve yalnızdır. Perspektif çizgileri, odanın tamamını onun başına doğru yönlendirir.

Ne yazık ki Leonardo, bu eserde geleneksel fresk tekniği yerine kendi denediği bir yöntemi kullandı. Bu yöntem duvara iyi tutunmadı ve resim, daha Leonardo'nun yaşadığı dönemde bozulmaya başladı. Yüzyıllar boyunca yapılan pek çok onarım ve 20. yüzyılın sonlarında tamamlanan uzun bir restorasyon, bu eşsiz eseri korumaya çalıştı.

Son Akşam Yemeği, kırılganlığına rağmen, insan duygularının resimde gösterilmesinin en büyük örneklerinden biri olarak kalır.`,
  },
  {
    id: "p33",
    pageNumber: 33,
    type: "text",
    content: `Leonardo'nun en ünlü eseri, şüphesiz "Mona Lisa"dır. Paris'teki Louvre Müzesi'nde sergilenen bu küçük portre, dünyanın en çok ziyaret edilen ve en çok tanınan resmi olabilir.

Portrenin, Floransalı bir tüccarın eşi Lisa Gherardini'yi gösterdiği genel olarak kabul edilir. Leonardo bu resme 16. yüzyılın başında başladı, ama onu yıllarca yanında taşıdı ve üzerinde çalışmaya devam etti.

Mona Lisa'yı bu kadar etkileyici kılan şeylerden biri, Leonardo'nun "sfumato" adı verilen tekniğidir. Bu İtalyanca kelime, "duman gibi" anlamına gelir. Leonardo, keskin çizgiler kullanmak yerine, ışıktan gölgeye geçişleri neredeyse fark edilmeyecek kadar yumuşak yapar. Özellikle ağzın ve gözlerin kenarları bu belirsizlik içinde kalır. Bu yüzden Mona Lisa'nın gülümsemesi, bakış açısına ve izleyicinin ruh haline göre değişiyormuş gibi görünür.

Arka plandaki manzara da gizemlidir. Kıvrılan yollar, köprüler ve sisli dağlar, gerçek bir yerden çok bir hayal dünyasını andırır.

Mona Lisa'nın ünü, 1911'de Louvre'dan çalınmasıyla daha da arttı. Resim iki yıl sonra İtalya'da bulunup müzeye geri döndü. O günden beri bir resimden çok, bir efsanedir.`,
  },
  {
    id: "p34",
    pageNumber: 34,
    type: "text",
    content: `Leonardo'nun hayatı boyunca tamamladığı resimlerin sayısı oldukça azdır. Pek çok projesini yarıda bıraktı, birçok fikri yalnızca defterlerinde kaldı. Bu, onun dağınıklığından çok, mükemmeliyetçiliğinden ve sınırsız merakından kaynaklanıyordu.

Defterlerinde insan bedeninin iç yapısını gösteren çizimler, kalbin ve damarların işleyişi, bir cenin, kasların ve kemiklerin düzeni yer alır. Leonardo bu çizimleri yapabilmek için insan kadavralarını incelediğini yazmıştır. Bu çalışmalar, döneminin tıp bilgisinin pek çok açıdan ötesindeydi.

Aynı defterlerde uçan makineler, köprüler, su kanalları, savaş araçları ve kuşların uçuşu üzerine gözlemler de bulunur. Bu fikirlerin çoğu, onun yaşadığı dönemde hiçbir zaman hayata geçmedi.

Leonardo, hayatının son yıllarını Fransa Kralı I. François'nın davetiyle Fransa'da, Amboise yakınlarında geçirdi ve 1519'da orada öldü. Mona Lisa da onunla birlikte Fransa'ya gitmişti. Bugün Louvre'da olmasının sebebi budur.

Leonardo, sanatın ve bilimin birbirinden ayrı dünyalar olmadığını gösterdi. Ona göre görmek, anlamaktı. Anlamak da sevmek.`,
  },
  {
    id: "p35",
    pageNumber: 35,
    type: "chapter",
    chapterNumber: 7,
    title: "Mermerdeki Dev",
    subtitle: "Michelangelo",
  },
  {
    id: "p36",
    pageNumber: 36,
    type: "text",
    title: "Mermerdeki Dev",
    content: `Michelangelo Buonarroti, 1475'te doğdu ve yaklaşık doksan yıl yaşadı. Bu uzun hayat boyunca heykeltıraş, ressam, mimar ve şair olarak çalıştı. Ama kendini her şeyden önce bir heykeltıraş olarak gördü.

Michelangelo genç yaşta Muhteşem Lorenzo'nun himayesine girdi ve bir süre Medici sarayında yaşadı. Burada antik heykelleri inceleme, dönemin önde gelen düşünürlerini dinleme fırsatı buldu.

Michelangelo için heykel, taşa bir şey eklemek değil, taştan fazlalığı çıkarmaktı. Ona atfedilen düşünceye göre figür zaten mermerin içinde saklıdır; heykeltıraşın işi onu özgür bırakmaktır.

Michelangelo'nun ilk büyük başyapıtı, Roma'daki Aziz Petrus Bazilikası'nda bulunan "Pietà"dır. Meryem, ölen oğlu İsa'nın bedenini kucağında tutar. Meryem'in yüzü genç, sakin ve sessiz bir acıyla doludur. İsa'nın bedeni, şaşırtıcı bir hafiflik ve zarafetle Meryem'in dizlerine uzanır.

Michelangelo bu eseri yirmili yaşlarının başında tamamladı. Pietà, onun imzasını taşıyan tek eser olarak bilinir. Adı, Meryem'in göğsünden geçen kuşağın üzerine kazınmıştır.`,
  },
  {
    id: "p37",
    pageNumber: 37,
    type: "text",
    content: `1501'de Floransa'ya dönen Michelangelo, kentin katedral yönetiminden önemli bir sipariş aldı. Yıllar önce başka bir heykeltıraşın üzerinde çalışmaya başlayıp yarım bıraktığı dev bir mermer blok vardı. Michelangelo bu bloktan bir Davut heykeli yapacaktı.

Michelangelo'nun Davut'u, Donatello'nun ince, genç ve zafer kazanmış Davut'undan çok farklıdır. Beş metreyi aşan bu dev figür, savaştan önceki anı gösterir. Davut, sapanını omzuna atmış, kaşlarını çatmış, düşmanına bakar. Bedeni gergin, dikkatli ve hazırdır.

Heykel 1504'te tamamlandığında, ilk planlandığı gibi katedralin yüksek bir noktasına değil, Floransa'nın yönetim merkezi olan sarayın önüne yerleştirildi. Davut, güçlü düşmanlara karşı özgürlüğünü savunan Floransa Cumhuriyeti'nin bir simgesi oldu.

19. yüzyılın sonunda heykel, korunması için Floransa'daki Accademia Galerisi'ne taşındı. Sarayın önündeki yerinde bugün bir kopyası durur.

Davut, Rönesans'ın insan bedenine duyduğu hayranlığın ve insanın kendi gücüne duyduğu güvenin en güçlü ifadesidir.`,
  },
  {
    id: "p38",
    pageNumber: 38,
    type: "text",
    content: `1508'de Papa II. Julius, Michelangelo'yu Roma'ya çağırdı ve Vatikan'daki Sistina Şapeli'nin tavanını resmetmesini istedi. Michelangelo kendini bir ressam olarak görmediği için bu işi istemeyerek kabul etti.

Sonraki dört yıl boyunca, yüksek bir iskelenin üzerinde, başı yukarı kalkık halde çalıştı. 1512'de tamamlanan tavan, beş yüz metrekareyi aşan bir alanı kaplar ve yüzlerce figür içerir.

Tavanın merkezinde, dünyanın yaratılışından Nuh'un hikâyesine kadar Tekvin kitabından sahneler yer alır. Bunların en ünlüsü "Âdem'in Yaratılışı"dır. Tanrı, meleklerle çevrili halde göklerden uzanır. Yerde uzanan Âdem, ona doğru gevşek bir elini kaldırır. İki parmak arasında küçük bir boşluk kalır. Bu boşluk, belki de sanat tarihinin en ünlü boşluğudur.

Tavanın kenarlarında ise peygamberler ve kâhin kadınlar, dev boyutlarda, düşünceli ve güçlü figürler olarak oturur. Michelangelo'nun heykeltıraş gözü, bu figürlere taş kadar sağlam bir hacim verir.

Sistina Şapeli tavanı, bir insanın tek başına yaratabileceğinin sınırlarını zorlayan bir eserdir.`,
  },
  {
    id: "p39",
    pageNumber: 39,
    type: "text",
    content: `Yaklaşık yirmi beş yıl sonra Michelangelo, Sistina Şapeli'ne geri döndü. Bu kez sunağın arkasındaki duvara "Son Yargı" sahnesini resmetti.

1541'de tamamlanan bu eser, tavanın umut dolu havasından çok farklıdır. Ortada, güçlü ve kararlı bir İsa, kolunu kaldırarak insanlığın yargısını verir. Bir yanda kurtulanlar göğe yükselir, öbür yanda mahkûm edilenler aşağıya sürüklenir. Yüzlerce çıplak beden, bir girdap gibi dönen kompozisyonun içinde yer alır.

Bu dönemde Roma ve Avrupa büyük çalkantılardan geçiyordu. 1527'de Roma, imparatorluk ordusu tarafından yağmalanmıştı. Kilise, Reform hareketinin yarattığı bölünmeyle karşı karşıyaydı. Son Yargı'nın karanlık ve dramatik havası, bu zamanın kaygılarını yansıtır.

Michelangelo hayatının son yıllarında giderek daha çok mimarlığa yöneldi. Roma'daki Aziz Petrus Bazilikası'nın baş mimarı oldu ve bugün kentin silüetine hâkim olan büyük kubbeyi tasarladı. Kubbe, onun ölümünden sonra tamamlandı.

Michelangelo 1564'te Roma'da öldü. Arkasında, insan bedeninin gücünü, acısını ve yüceliğini taşa ve boyaya işleyen eşsiz bir miras bıraktı.`,
  },
  {
    id: "p40",
    pageNumber: 40,
    type: "chapter",
    chapterNumber: 8,
    title: "Roma'nın Altın Çağı",
    subtitle: "Raphael ve Yüksek Rönesans",
  },
  {
    id: "p41",
    pageNumber: 41,
    type: "text",
    title: "Roma'nın Altın Çağı",
    content: `16. yüzyılın başlarında Rönesans'ın merkezi Floransa'dan Roma'ya kaydı. Bu dönüşümün ardında, sanatın gücünü iyi bilen bir papa vardı: II. Julius.

Julius, Roma'yı antik görkemine yeniden kavuşturmak istiyordu. Bunun için dönemin en büyük sanatçılarını kente çağırdı. Michelangelo Sistina Şapeli'nin tavanını resmederken, aynı yıllarda genç bir ressam Vatikan sarayının odalarını süslüyordu: Raphael.

Aynı dönemde mimar Donato Bramante, Aziz Petrus Bazilikası'nı yeniden inşa etmek için büyük bir plan hazırladı. Eski bazilika yıkılacak, yerine Hristiyan dünyasının en büyük kilisesi yapılacaktı. Yeni bazilikanın temel taşı 1506'da atıldı. Yapının tamamlanması ise bir yüzyıldan fazla sürecek ve birçok mimarın elinden geçecekti.

Yine 1506'da, önceki kitabımızda andığımız Laokoon heykel grubu Roma'da bulundu. Antik dünyanın bu başyapıtı, Roma'daki sanatçıları derinden etkiledi.

Roma, bu yıllarda antik geçmişle Rönesans'ın en parlak yeteneklerinin buluştuğu bir sahneye dönüştü. Sanat tarihçileri bu kısa ama yoğun döneme "Yüksek Rönesans" adını verir.`,
  },
  {
    id: "p42",
    pageNumber: 42,
    type: "text",
    content: `Raphael, 1483'te Urbino'da doğdu. Babası da bir ressamdı. Genç yaşta ressam Perugino'nun yanında çalıştı, ardından Floransa'ya giderek Leonardo ve Michelangelo'nun eserlerini inceledi.

Raphael'in en büyük yeteneği, öğrendiği her şeyi kendi zarif üslubunda birleştirebilmesiydi. Leonardo'nun yumuşak ışığını, Michelangelo'nun güçlü bedenlerini, Perugino'nun berrak düzenini aldı ve bunları uyumlu, dengeli ve sakin bir bütün haline getirdi.

Raphael'in Floransa döneminde yaptığı Meryem ve çocuk İsa tabloları, onun en sevilen eserleri arasındadır. Bu tablolarda Meryem, genç, şefkatli ve huzurlu bir anne olarak görünür. Çocuklar doğal ve canlı hareketlerle gösterilir. Figürler çoğu zaman bir üçgen içine yerleştirilir ve bu düzen resme sağlam bir denge kazandırır.

Raphael bu eserlerde kutsal konuları insanlara yakın, sıcak ve dokunulabilir bir hale getirdi. Onun Meryemleri, yüzyıllar boyunca ressamlar için bir model oldu.

1508 dolaylarında Raphael, Papa II. Julius'un davetiyle Roma'ya gitti. Burada hayatının en büyük eserlerini yapacaktı.`,
  },
  {
    id: "p43",
    pageNumber: 43,
    type: "text",
    content: `Raphael'e Vatikan sarayında papanın kullandığı bir dizi odanın duvarlarını resmetme görevi verildi. Bu odalardan birinde, Raphael'in en ünlü freski yer alır: "Atina Okulu."

Bu fresk, antik dünyanın büyük filozoflarını ve bilginlerini, görkemli bir kemerli yapının altında bir araya getirir. Ortada iki figür yan yana yürür: Platon ve Aristoteles. Platon parmağıyla göğü işaret eder, Aristoteles avucunu yere doğru tutar. Bu iki hareket, iki filozofun düşünce dünyalarını özetler: biri ideaların dünyasına, öbürü gözlemlenebilir dünyaya yönelir.

Çevrelerinde matematikçiler, astronomlar ve düşünürler, kendi çalışmalarına dalmış halde yer alır. Raphael, bu figürlerin bazılarına kendi döneminin sanatçılarının yüzlerini verdiği düşünülür. Platon'un Leonardo'yu, önde merdivende düşünceli bir şekilde oturan figürün ise Michelangelo'yu andırdığı sıklıkla belirtilir. Sağ kenarda, izleyiciye doğru bakan genç bir yüz ise Raphael'in kendisi olarak kabul edilir.

Atina Okulu, Rönesans'ın kendisini nasıl gördüğünün bir manifestosu gibidir. Antik dünyanın bilgeliği ile yeni dönemin sanatçıları, aynı mekânda, eşit bir onurla yan yana durur.`,
  },
  {
    id: "p44",
    pageNumber: 44,
    type: "text",
    content: `Raphael, Roma'da kısa sürede büyük bir ün kazandı. Kalabalık bir atölye yönetiyor, aynı anda pek çok projeyi yürütüyordu. Freskler, portreler, sunak resimleri ve halı desenleri tasarladı. Papa X. Leo döneminde Aziz Petrus Bazilikası'nın baş mimarı oldu ve Roma'nın antik kalıntılarının korunmasıyla da ilgilendi.

Raphael'in portreleri de son derece etkileyicidir. Yazar Baldassare Castiglione'nin portresi, sade renkleri, yumuşak ışığı ve modelinin sakin, düşünceli bakışıyla, bir dostun yüzünü gösterir gibidir.

Raphael 1520'de, henüz otuz yedi yaşındayken Roma'da öldü. Ölümü büyük bir yas yarattı. Antik Roma'nın en görkemli yapılarından biri olan Pantheon'a gömüldü. Bu, onun dönemindeki saygınlığının açık bir göstergesiydi.

Raphael'in ölümüyle Yüksek Rönesans'ın en parlak yılları da sona ermeye başladı. Leonardo bir yıl önce ölmüştü. Michelangelo ise yaşamaya devam ediyordu, ama Roma'nın havası değişiyordu.

Yüksek Rönesans, sadece birkaç on yıl sürdü. Ama bu kısa sürede yapılan eserler, sonraki yüzyıllar boyunca Avrupa sanatının ölçüsü olarak kabul edildi.`,
  },
  {
    id: "p45",
    pageNumber: 45,
    type: "chapter",
    chapterNumber: 9,
    title: "Işığın Mirası",
    subtitle: "Venedik'in renkleri ve Rönesans'ın sonu",
  },
  {
    id: "p46",
    pageNumber: 46,
    type: "text",
    title: "Işığın Mirası",
    content: `Floransa ve Roma çizgiyi, oranı ve formu öne çıkarırken, Venedik farklı bir şeyle öne çıktı: renk ve ışık.

Deniz üzerinde kurulmuş, kanallarla örülü bu ticaret kenti, Doğu ile Batı arasında bir köprüydü. Bizans'tan, Osmanlı'dan ve Akdeniz'in dört bir yanından gelen mallar, kumaşlar ve fikirler bu limanda buluşuyordu. Kentin sürekli değişen, suya yansıyan ışığı da ressamlarını derinden etkiledi.

Venedik resminin büyük ustalarından Giovanni Bellini, yağlıboyanın sunduğu imkânları ustalıkla kullandı. Onun eserlerinde figürler, altın sarısı bir ışıkla aydınlatılmış manzaraların içinde huzurla yer alır.

Bellini'nin öğrencisi olduğu düşünülen Giorgione ise çok kısa bir hayat yaşadı. Ama "Fırtına" adlı gizemli tablosu, manzaranın kendisini resmin asıl konusu haline getiren ilk eserlerden biri olarak kabul edilir. Bir yanda çocuğunu emziren bir kadın, öbür yanda ayakta duran bir genç, arka planda şimşeğin aydınlattığı bulutlu bir gökyüzü… Resmin ne anlattığı hâlâ bilinmiyor.

Venedikli ressamlar, renklerin kendisinin de bir duygu, bir atmosfer yaratabileceğini gösterdi.`,
  },
  {
    id: "p47",
    pageNumber: 47,
    type: "text",
    content: `Venedik resminin en büyük ustası Tiziano Vecellio, yani Titian'dır. Titian uzun bir hayat yaşadı ve yaklaşık altmış yıl boyunca resim yaptı.

Venedik'teki Frari Kilisesi'nin büyük sunağı için yaptığı "Meryem'in Göğe Yükselişi", bu ustalığın erken bir örneğidir. Altta havariler, şaşkınlık içinde kollarını yukarı kaldırır. Ortada kırmızı elbiseli Meryem, bulutların ve meleklerin arasında göğe yükselir. En üstte Tanrı onu karşılar. Kırmızı renk, izleyicinin gözünü aşağıdan yukarıya doğru taşır.

Titian, Avrupa'nın en güçlü hükümdarları için de çalıştı. İmparator V. Karl ve oğlu II. Felipe onun en önemli hamileri arasındaydı. Portreleri, modellerinin yalnızca görünüşünü değil, karakterini ve gücünü de yansıtıyordu.

Titian'ın ileri yaşlarında yaptığı resimler giderek daha serbest bir hal aldı. Fırça darbeleri belirginleşti, biçimler renk ve ışığın içinde eridi. Bazı resimlerinde boyayı parmaklarıyla sürdüğü anlatılır.

Bu geç dönem eserleri, yüzyıllar sonraki ressamların özgür fırça kullanımını adeta önceden haber veriyordu.`,
  },
  {
    id: "p48",
    pageNumber: 48,
    type: "text",
    content: `Rönesans'ın sonlarına doğru sanatçılar arasında önemli bir tartışma yaşandı: Resimde asıl önemli olan çizim miydi, yoksa renk mi?

Floransalılar için çizim, yani "disegno", resmin temeliydi. Çizim, sanatçının zihnindeki fikri ve biçimi gösterirdi. Venedikliler için ise renk, yani "colore", resme hayat veren asıl unsurdu.

Ressam ve yazar Giorgio Vasari, 1550'de yayımladığı ve Rönesans sanatçılarının hayatlarını anlatan kitabında bu tartışmaya da değindi. Vasari'nin anlattığına göre Michelangelo, Titian'ın renklerini çok beğenmiş, ama Venediklilerin çizime yeterince önem vermemesine üzülmüştü.

Vasari'nin kitabı, sanat tarihi yazımının ilk büyük örneklerinden biri olarak kabul edilir. Vasari, sanatın antik çağdan sonra gerilediğini ve Giotto ile başlayıp Michelangelo ile zirveye ulaşan bir "yeniden doğuş" yaşadığını anlattı. Bugün kullandığımız "Rönesans" kavramının kökleri de bu anlatıya dayanır.

Aynı dönemde Venedik yakınlarında mimar Andrea Palladio, antik Roma tapınaklarından esinlenen villalar tasarladı. Palladio'nun yapıları ve mimarlık üzerine yazdığı kitap, yüzyıllar boyunca Avrupa ve Amerika'da sayısız yapıya ilham verdi.`,
  },
  {
    id: "p49",
    pageNumber: 49,
    type: "text",
    content: `16. yüzyılın ortalarına gelindiğinde, Rönesans'ın dengeli ve uyumlu dünyası yerini daha huzursuz bir sanat anlayışına bırakmaya başladı.

Bazı sanatçılar, Yüksek Rönesans'ın ustalarının ulaştığı mükemmelliği aşmanın tek yolunun onu bilinçli olarak bozmak olduğunu düşündü. Figürler uzadı, bedenler alışılmadık biçimlerde kıvrıldı, renkler beklenmedik tonlar aldı, mekânlar belirsizleşti. Bu üsluba sonradan "Maniyerizm" adı verildi. Parmigianino'nun "Uzun Boyunlu Meryem" tablosu bu üslubun en bilinen örneklerinden biridir.

Rönesans, belirli bir tarihte bitmedi. O, yavaş yavaş yeni bir döneme, daha dramatik, daha duygusal ve daha görkemli bir sanat anlayışına dönüştü.

Rönesans'ın bıraktığı miras ise hâlâ çevremizdedir. Perspektifle kurulan resim, insan bedenine duyulan hayranlık, sanatçının bir düşünür ve yaratıcı olarak görülmesi, sanatın ve bilimin bir arada var olabileceği fikri… Bunların hepsi, o birkaç yüzyılın, o birkaç kentin ve o birkaç olağanüstü insanın eseridir.

Işık, bir kez yeniden doğduktan sonra bir daha sönmedi. Yalnızca yeni gölgelerle buluşmayı bekliyordu.`,
  },
  {
    id: "p50",
    pageNumber: 50,
    type: "text",
    title: "Son Söz",
    content: `Bu kitapta Giotto'nun duvarlarından Titian'ın renklerine uzanan bir yolculuk yaptık. Bir kubbenin nasıl yükseldiğine, bir resmin nasıl derinlik kazandığına, bir taşın nasıl bir bedene dönüştüğüne tanık olduk.

Rönesans ustaları, antik dünyanın unutulmuş bilgisini yeniden keşfetti. Ama onu yalnızca kopyalamadı. Ona kendi meraklarını, inançlarını ve cesaretlerini kattı. Böylece geçmişin ışığı, yeni bir dünyanın ışığına dönüştü.

Her büyük dönem, bir sonrakinin tohumlarını içinde taşır. Rönesans'ın dengesi ve uyumu da yerini zamanla daha dramatik, daha coşkulu ve daha karanlık bir sanata bırakacaktı.

Bir sonraki kitabımız "Gölgenin İhtişamı", tam da bu yeni dünyayı anlatıyor: Işığın ve gölgenin keskin bir mücadeleye girdiği, sanatın izleyicinin duygularını sarsmayı amaçladığı Barok dönemi.

Işık yeniden doğdu. Şimdi sıra, gölgenin ihtişamında.`,
  },
];

export const TOTAL_PAGES = BOOK_PAGES.length; // 51
