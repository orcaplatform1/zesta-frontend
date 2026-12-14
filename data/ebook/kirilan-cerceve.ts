// Kaynak: kirilan-cerceve.md (dönüştürüldükten sonra silindi).
// Metin kaynak dosyayla birebir aynıdır; sayfa numaraları "<!-- SAYFA XX -->" işaretlerine karşılık gelir.
import type { BookPage, TableOfContentsEntry } from "./zarafetin-izinde";

export const BOOK_TITLE = "Kırılan Çerçeve";
export const BOOK_TITLE_NOTE = "(Modern)";
export const BOOK_SUBTITLE = "Modern sanatın başkaldırısına bir yolculuk..";
export const BOOK_BRAND_LINE = "ZESTA ART&DESIGN";
export const BOOK_AUTHOR_LINE = "ZESTA ART&DESIGN";
export const COLOPHON_TITLE = "Kırılan Çerçeve";
export const COLOPHON_ROWS: [string, string][] = [["YAZAR","Zesta Art&Design"],["YAYIN YILI","2026"],["TÜM HAKLARI SAKLIDIR","© 2026 zesta Art&Design"]];
export const COLOPHON_NOTE = "Bu kitabın tamamı veya bir bölümü, Zesta'nın yazılı izni olmaksızın herhangi bir biçimde yeniden basılamaz.";

export const TABLE_OF_CONTENTS: TableOfContentsEntry[] = [
  { title: "Önsöz", pageNumber: 4 },
  { title: "I — Akademinin Duvarları", pageNumber: 5 },
  { title: "II — Anın İzlenimi", pageNumber: 10 },
  { title: "III — Rengin ve Biçimin Arayışı", pageNumber: 15 },
  { title: "IV — Vahşi Renkler, Sessiz Çığlıklar", pageNumber: 20 },
  { title: "V — Parçalanan Bakış", pageNumber: 25 },
  { title: "VI — Hız, Makine ve Kare", pageNumber: 30 },
  { title: "VII — Anlamın Reddi, Rüyanın Gücü", pageNumber: 35 },
  { title: "VIII — Yeni Bir Dünyanın Biçimi", pageNumber: 40 },
  { title: "IX — Kırılan Çerçeve", pageNumber: 45 },
  { title: "Son Söz", pageNumber: 50 },
];

export const BOOK_PAGES: BookPage[] = [
  {
    id: "cover",
    pageNumber: 0,
    type: "cover",
    image: "/ebook/cover/kirilan-cerceve.png",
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
    content: `Yüzyıllar boyunca bir resim, bir pencere olarak düşünüldü. Çerçevenin içinden bakan izleyici, ötesinde inandırıcı bir dünya görmeyi bekliyordu: bir manzara, bir yüz, bir hikâye.

19. yüzyılın ortalarından itibaren sanatçılar bu pencereyi sorgulamaya başladı. Önce konular değişti, sonra fırça darbeleri, ardından renkler ve biçimler. Sonunda çerçevenin kendisi kırıldı. Resim bir pencere olmaktan çıktı; kendi başına bir nesne, bir fikir, bir deneyim haline geldi.

"Kırılan Çerçeve" bu kırılmayı dokuz bölümde izliyor. Akademinin kurallarına itiraz eden ilk ressamlardan İzlenimcilere, Van Gogh ve Cézanne'dan Matisse ve Picasso'ya, Fütürizm'in hız tutkusundan Malevich'in siyah karesine, Dada'nın meydan okumasından Sürrealizm'in rüyalarına, Bauhaus'tan Türkiye'deki modernleşmeye ve New York'a uzanıyor.

Modern sanat çoğu zaman anlaşılması zor bulunur. Oysa onun sorduğu sorular oldukça basittir: Sanat nedir? Neyi göstermelidir? Kim karar verir?

Önceki kitabımız "Gölgenin İhtişamı"nda Barok'un dramına tanık olmuştuk. Şimdi sanatın kendi kurallarına başkaldırdığı döneme giriyoruz.`,
  },
  {
    id: "p05",
    pageNumber: 5,
    type: "chapter",
    chapterNumber: 1,
    title: "Akademinin Duvarları",
    subtitle: "Kurallar ve ilk itirazlar",
  },
  {
    id: "p06",
    pageNumber: 6,
    type: "text",
    title: "Akademinin Duvarları",
    content: `19. yüzyılda Avrupa'da sanatın kurallarını büyük ölçüde sanat akademileri belirliyordu. Fransa'da bu otoritenin merkezi, Güzel Sanatlar Akademisi ve onun düzenlediği büyük sergi olan "Salon"du.

Salon, bir sanatçının kariyeri için hayati önemdeydi. Eserleri Salon'a kabul edilen ressamlar tanınır, sipariş alır, ödül kazanırdı. Reddedilenler ise çoğu zaman görünmez kalırdı.

Akademinin beğendiği resimlerin belirli özellikleri vardı. Konular çoğunlukla tarih, mitoloji ve dinden alınırdı. Teknik kusursuz olmalı, fırça darbeleri görünmemeli, yüzeyler pürüzsüz ve parlak olmalıydı. Çizim, renkten önce gelirdi.

Bu kurallar, Rönesans'tan beri biriken büyük bir geleneğin ürünüydü. Ama 19. yüzyılın hızla değişen dünyasında, bazı sanatçılar bu kuralların artık yaşadıkları hayatı anlatmaya yetmediğini düşünmeye başladı.

Kentler büyüyordu, fabrikalar yükseliyordu, demiryolları mesafeleri kısaltıyordu. Fotoğraf makinesi icat edilmişti ve gerçeği resimden çok daha hızlı ve kesin bir biçimde kaydedebiliyordu.

Bu yeni dünyada ressamın görevi neydi? Bu soru, modern sanatın başlangıç noktası oldu.`,
  },
  {
    id: "p07",
    pageNumber: 7,
    type: "text",
    content: `Akademinin kurallarına ilk güçlü itirazlardan biri, Fransız ressam Gustave Courbet'den geldi. Courbet, ressamın yalnızca görebildiği ve yaşadığı şeyleri resmetmesi gerektiğine inanıyordu. Ona atfedilen bir söze göre, kendisine bir melek gösterilirse onu da resmedebilirdi.

Courbet'nin "Ornans'ta Bir Cenaze" adlı büyük tablosu, doğduğu küçük kasabada sıradan bir cenaze törenini gösterir. Köylüler, rahipler, yas tutan kadınlar, bir köpek… Hiçbir kahraman, hiçbir ilahi işaret yoktur.

Bu tablonun bu kadar tartışılmasının sebebi, boyutuydu. Böyle dev boyutlar, geleneksel olarak yalnızca büyük tarih ve din sahneleri için kullanılırdı. Courbet, sıradan insanların sıradan bir gününü, tarihin büyük olayları kadar önemli gösteriyordu.

1855'te Paris'te büyük bir dünya sergisi düzenlendi. Courbet'nin bazı eserleri reddedilince, sergi alanının hemen yakınında kendi pavyonunu kurdu ve ona "Gerçekçilik" adını verdi.

Bir sanatçının, kurumların onayını beklemeden, kendi eserlerini kendi sergisinde göstermesi, o dönem için cesur bir adımdı. Bu adım, sonraki kuşaklara yol gösterecekti.`,
  },
  {
    id: "p08",
    pageNumber: 8,
    type: "text",
    content: `1863'te Salon jürisi, sunulan eserlerin büyük bir bölümünü reddetti. Tepkiler o kadar büyüdü ki, İmparator III. Napolyon reddedilen eserlerin ayrı bir sergide gösterilmesine karar verdi. Bu sergi, "Reddedilenler Salonu" olarak tarihe geçti.

Bu sergide en çok tartışılan eser, Édouard Manet'nin "Çimenlerde Kahvaltı" adlı tablosuydu. Bir ormanda, iki giyimli erkek ile çıplak bir kadın piknik yapar. Arka planda bir başka kadın sudadır.

Çıplak kadın figürü, sanatta yeni bir şey değildi. Ama Manet'nin figürü bir tanrıça ya da mitolojik bir peri değil, gerçek bir kadın gibi görünüyordu. Üstelik izleyiciye doğrudan, utanmadan bakıyordu.

Birkaç yıl sonra Salon'da sergilenen "Olympia" ise daha büyük bir skandala yol açtı. Manet, Rönesans'ın ünlü uzanan Venüs geleneğini alıp, Paris'in kendi döneminden bir kadına uyguladı. Olympia, yatağında uzanmış, izleyiciye soğuk ve kendinden emin bir bakışla bakıyordu.

Manet'nin tekniği de eleştirildi. Yumuşak gölgeler yerine sert, düz renk alanları kullanıyordu. Bu resimler, geleneksel derinlik yanılsamasından uzaklaşıyor, resmin düz bir yüzey olduğunu hatırlatıyordu.`,
  },
  {
    id: "p09",
    pageNumber: 9,
    type: "text",
    content: `Manet, bir devrimci olmayı amaçlamıyordu. Aslında hayatı boyunca Salon'da başarılı olmak, resmi takdir kazanmak istedi. Ama eserleri, istemeden de olsa, modern sanatın kapısını araladı.

Manet'nin çevresinde genç ressamlar toplanmaya başladı. Paris'in kafelerinde buluşuyor, sanat üzerine uzun tartışmalar yapıyorlardı. Bu ressamlar, Manet'nin cesaretinden etkilendiler, ama onun da ötesine geçmek istediler.

Bu dönemde iki teknik gelişme de ressamların işini değiştirdi. Birincisi, metal tüplerde satılan hazır boyalardı. Daha önce ressamlar boyalarını atölyede kendileri hazırlamak zorundaydı. Tüp boyalar sayesinde açık havada, doğanın ortasında resim yapmak çok daha kolay hale geldi.

İkincisi, demiryoluydu. Trenler, Parisli ressamları birkaç saat içinde kırlara, deniz kıyısına, nehir kenarlarına taşıyabiliyordu.

Genç ressamlar, atölyenin kapalı ışığından çıkıp, gün ışığının sürekli değişen renklerini yakalamaya çalıştılar. Bu arayış, sanat tarihinin en sevilen akımlarından birini doğuracaktı.`,
  },
  {
    id: "p10",
    pageNumber: 10,
    type: "chapter",
    chapterNumber: 2,
    title: "Anın İzlenimi",
    subtitle: "İzlenimcilik",
  },
  {
    id: "p11",
    pageNumber: 11,
    type: "text",
    title: "Anın İzlenimi",
    content: `1874 baharında, Paris'te bir grup ressam, Salon'un onayını beklemeden kendi sergilerini açtı. Sergi, ünlü fotoğrafçı Nadar'ın eski stüdyosunda düzenlendi. Katılanlar arasında Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, Alfred Sisley ve Berthe Morisot vardı.

Monet'nin bu sergide gösterdiği bir tablonun adı "İzlenim, Gün Doğumu"ydu. Tablo, Le Havre limanında sisli bir sabahı gösteriyordu. Mavi ve gri tonlar arasında, turuncu bir güneş ve suya yansıyan ışığı birkaç hızlı fırça darbesiyle resmedilmişti.

Sergiyi gezen bir eleştirmen, Louis Leroy, bir mizah dergisinde bu ressamlarla alay eden bir yazı yayımladı. Monet'nin tablosunun adından yola çıkarak onlara küçümseyici bir şekilde "İzlenimciler" dedi.

Ressamlar bu adı sahiplendiler. Böylece, alay etmek için kullanılan bir kelime, sanat tarihinin en tanınmış akımlarından birinin adı oldu. Tıpkı "Barok" kelimesinin hikâyesinde olduğu gibi.

İzlenimciler, 1874 ile 1886 arasında sekiz grup sergisi düzenlediler. Bu sergiler, sanatçıların kurumlardan bağımsız olarak örgütlenebileceğini gösterdi.`,
  },
  {
    id: "p12",
    pageNumber: 12,
    type: "text",
    content: `İzlenimcilerin amacı, bir nesnenin ne olduğunu değil, belirli bir anda, belirli bir ışık altında nasıl göründüğünü resmetmekti.

Bunun için açık havada, doğrudan doğanın karşısında çalıştılar. Işık hızla değiştiği için hızlı çalışmak zorundaydılar. Fırça darbeleri kısa, ayrı ve görünür hale geldi. Renkler paletin üzerinde karıştırılmak yerine, çoğu zaman tuval üzerinde yan yana konuluyor, karışım izleyicinin gözünde gerçekleşiyordu.

Gölgeler artık kahverengi ya da siyah değildi. İzlenimciler, gölgelerin de renkli olduğunu, çevrelerindeki ışığı ve renkleri yansıttığını fark ettiler. Karlı bir manzarada gölgeler mavi, mor, hatta pembe olabiliyordu.

Monet bu arayışı hayatı boyunca sürdürdü. Aynı konuyu, günün farklı saatlerinde, farklı mevsimlerde defalarca resmetti. Rouen Katedrali'nin cephesini konu alan dizisinde, aynı taş yapı, sabah sisinde mavi, öğle güneşinde beyaz, akşamüstü turuncu görünür.

Monet'nin asıl konusu katedral değil, ışığın kendisiydi.

Hayatının son yıllarında Giverny'deki bahçesinde, nilüfer havuzunu konu alan dev tablolar yaptı. Bu tablolar bugün Paris'teki Orangerie Müzesi'nde, oval salonlarda izleyiciyi çepeçevre sarar.`,
  },
  {
    id: "p13",
    pageNumber: 13,
    type: "text",
    content: `İzlenimciler tek tip bir grup değildi. Her birinin kendine özgü ilgi alanları vardı.

Renoir, insanları ve şehir hayatının neşesini resmetmeyi severdi. Onun "Moulin de la Galette'de Dans" adlı tablosunda, Paris'in Montmartre semtinde, ağaçların altında dans eden, sohbet eden kalabalık bir grup görülür. Yapraklardan süzülen güneş ışığı, insanların yüzlerinde ve giysilerinde benekler halinde dans eder.

Degas ise kendini bir İzlenimci olarak görmekten pek hoşlanmazdı ve açık havada çalışmayı sevmezdi. Onun ilgisini, kentin iç mekânları, tiyatrolar, kafeler ve özellikle bale okulları çekiyordu. Degas'nın balerinleri sahnede ışıklar altında olduğu kadar, provada, yorgun ve dinlenirken de gösterilir. Kompozisyonları, sanki bir fotoğraf karesi gibi beklenmedik açılardan kesilmiştir.

İzlenimci grubun içinde kadın ressamlar da önemli bir yer tuttu. Berthe Morisot ve Amerikalı Mary Cassatt, kadınların gündelik hayatını, anneleri ve çocukları, ev içlerini büyük bir incelikle resmettiler. O dönemde kadınların kentin pek çok kamusal alanına serbestçe girememesi, onların bakış açısını da şekillendirdi.`,
  },
  {
    id: "p14",
    pageNumber: 14,
    type: "text",
    content: `İzlenimcileri etkileyen beklenmedik kaynaklardan biri, Japon sanatıydı. 19. yüzyılın ortalarında Japonya'nın Batı ile ticarete açılmasının ardından, Japon ahşap baskıları Avrupa'ya ulaşmaya başladı.

Hokusai ve Hiroshige gibi ustaların baskılarında, düz renk alanları, alışılmadık bakış açıları, asimetrik kompozisyonlar ve kenarlardan kesilmiş figürler vardı. Bu baskılar, Avrupalı ressamlara perspektif kurallarının dışında da güçlü bir resim yapılabileceğini gösterdi.

Japon sanatına duyulan bu ilgiye "Japonizm" adı verildi. Degas'nın kesik kompozisyonlarında, Monet'nin Giverny'deki Japon köprüsünde, Van Gogh'un Japon baskılarını kopyaladığı resimlerde bu etki açıkça görülür.

İzlenimciler başlangıçta büyük eleştiriler aldı. Pek çoğu uzun yıllar maddi zorluk çekti. Ama zamanla eserleri koleksiyoncular tarafından aranır hale geldi.

İzlenimcilik, resmin konusunu değiştirmekle kalmadı, ressamın neye baktığını da değiştirdi. Artık önemli olan dünyanın sabit görüntüsü değil, onu algılama deneyimiydi.

Bu deneyimi daha da ileri götürmek isteyen yeni bir kuşak, İzlenimciliğin bıraktığı yerden yola çıkacaktı.`,
  },
  {
    id: "p15",
    pageNumber: 15,
    type: "chapter",
    chapterNumber: 3,
    title: "Rengin ve Biçimin Arayışı",
    subtitle: "Seurat, Cézanne, Gauguin ve Van Gogh",
  },
  {
    id: "p16",
    pageNumber: 16,
    type: "text",
    title: "Rengin ve Biçimin Arayışı",
    content: `1880'lerde bazı ressamlar, İzlenimciliğin anlık ve dağınık görünen dünyasında bir eksiklik hissetmeye başladı. Işığı yakalamak güzeldi, ama resim daha kalıcı, daha sağlam ve daha anlamlı bir şey söyleyemez miydi?

Bu sorunun peşine düşen ressamlara, sonradan topluca "Post-İzlenimciler", yani İzlenimcilik sonrası ressamlar adı verildi. Ama bu isim bir grup ya da ortak bir üslup anlamına gelmez. Her biri kendi yolunda ilerledi.

Bu ressamların ilki, Georges Seurat'dır. Seurat, renk biliminin o dönemdeki bulgularını inceledi ve İzlenimcilerin sezgisel renk kullanımını bilimsel bir sisteme dönüştürmek istedi.

Seurat'nın en ünlü eseri, Chicago Sanat Enstitüsü'nde bulunan "Grande Jatte Adasında Bir Pazar Öğleden Sonrası"dır. Paris yakınlarında bir nehir adasında dinlenen insanları gösteren bu büyük tablo, binlerce küçük renk noktasından oluşur.

Yakından bakıldığında yalnızca noktalar görülür. Uzaklaştıkça noktalar izleyicinin gözünde birleşir ve parlak, titreşen renklere dönüşür. Bu tekniğe "noktacılık" denir.

Seurat'nın figürleri hareketsiz, neredeyse heykel gibidir. Anlık bir izlenim değil, zamanın dışında duran bir düzen yaratır.`,
  },
  {
    id: "p17",
    pageNumber: 17,
    type: "text",
    content: `Paul Cézanne, modern sanatın gelişimi üzerinde belki de en derin etkiyi bırakan ressamlardan biridir. Bir süre İzlenimcilerle birlikte sergi açtı. Ama sonra Paris'ten uzaklaşıp doğduğu Güney Fransa'daki Aix-en-Provence'a çekildi.

Cézanne, doğayı İzlenimciler gibi gözlemlemek istiyordu, ama onların resimlerinde kaybolan sağlamlığı ve yapıyı yeniden kurmak istiyordu.

Bir mektubunda genç bir ressama, doğayı silindir, küre ve koni aracılığıyla ele almasını öğütlemişti. Bu düşünce, sonraki kuşakların ressamları için bir anahtar oldu.

Cézanne, evinin yakınındaki Sainte-Victoire Dağı'nı onlarca kez resmetti. Bu resimlerde dağ, ağaçlar ve evler, küçük renk lekeleri ve düzlemlerle örülmüş bir yapı gibi görünür. Mekân, tek bir bakış noktasından değil, sanki farklı açılardan aynı anda görülüyormuş gibi kurulur.

Cézanne'ın elma ve armutlarla dolu natürmortlarında da masa yüzeyleri eğilir, nesneler farklı açılardan görünür. Bu "hatalar", aslında görmenin karmaşıklığını anlatmanın bir yoludur.

Hem Picasso'ya hem de Matisse'e, Cézanne'ın "hepimizin babası" olduğunu söylediği atfedilir. Kim söylemiş olursa olsun, bu söz Cézanne'ın modern sanattaki yerini iyi özetler.`,
  },
  {
    id: "p18",
    pageNumber: 18,
    type: "text",
    content: `Paul Gauguin, ressam olmadan önce bir borsa simsarı olarak çalışıyordu. Otuzlu yaşlarında işini bırakarak kendini tamamen resme verdi.

Gauguin, modern Avrupa uygarlığından uzaklaşma ve daha "saf" ve "basit" olduğuna inandığı bir hayat arama isteğiyle hareket etti. Önce Fransa'nın Bretanya bölgesinde, ardından 1891'den itibaren Güney Pasifik'teki Tahiti'de ve sonra Markiz Adaları'nda yaşadı.

Gauguin'in resimlerinde renkler, doğada göründükleri gibi değil, ifade etmek istediği duyguya göre seçilir. Kırmızı bir zemin, mor bir ağaç, sarı bir gökyüzü olabilir. Figürler kalın konturlarla çevrilmiş düz renk alanları halinde resmedilir.

Boston Güzel Sanatlar Müzesi'ndeki büyük tablosunun adı, insanlığın en eski sorularını taşır: "Nereden Geliyoruz? Neyiz? Nereye Gidiyoruz?" Tablo, doğumdan ölüme bir insan hayatının evrelerini, bir rüya gibi akan bir kompozisyonda gösterir.

Bugün Gauguin'in eserleri, sanatsal yenilikleriyle birlikte, Avrupalı bir sanatçının başka kültürlere bakışını yansıtan yönleriyle de tartışılmaktadır. Bu tartışma, modern sanat tarihinin daha eleştirel bir gözle yeniden okunmasının bir parçasıdır.`,
  },
  {
    id: "p19",
    pageNumber: 19,
    type: "text",
    content: `Vincent van Gogh, 1853'te Hollanda'da doğdu. Resme oldukça geç, yirmili yaşlarının sonunda başladı. Ama yaklaşık on yıllık kısa sanat hayatında, sayısı sekiz yüzü aşan yağlıboya tablo üretti.

Van Gogh'un hayatı hakkında bildiklerimizin büyük bölümü, kardeşi Theo'ya yazdığı yüzlerce mektuptan gelir. Bu mektuplar, onun sanat üzerine düşüncelerini, renklere olan tutkusunu ve sürekli öğrenme çabasını anlatır.

Van Gogh, Paris'te İzlenimcilerle tanıştıktan sonra paletini aydınlattı. Ardından Güney Fransa'daki Arles'e taşındı. Güneyin parlak güneşi, onun renklerini daha da yoğunlaştırdı. Ünlü "Ayçiçekleri" tabloları bu dönemde yapıldı.

Van Gogh'un fırça darbeleri, kalın, kıvrımlı ve enerjiyle doludur. Gökyüzü dalgalanır, ağaçlar alev gibi yükselir, yıldızlar döner. New York'taki Modern Sanat Müzesi'nde bulunan "Yıldızlı Gece", bu enerjinin en ünlü örneğidir. Bir köyün üzerindeki gece göğü, dev girdaplar ve parlayan yıldızlarla canlanır.

Van Gogh 1890'da, otuz yedi yaşında öldü. Hayatı boyunca çok az eser satabildi. Bugün ise dünyanın en çok sevilen ressamlarından biridir.

Post-İzlenimciler, renk ve biçimin duyguyu ve düşünceyi doğrudan ifade edebileceğini gösterdi. Bu keşif, 20. yüzyılın sanatına kapı açtı.`,
  },
  {
    id: "p20",
    pageNumber: 20,
    type: "chapter",
    chapterNumber: 4,
    title: "Vahşi Renkler, Sessiz Çığlıklar",
    subtitle: "Fovizm ve Dışavurumculuk",
  },
  {
    id: "p21",
    pageNumber: 21,
    type: "text",
    title: "Vahşi Renkler, Sessiz Çığlıklar",
    content: `1905'te Paris'teki Sonbahar Salonu'nda, bir salon diğerlerinden çok farklı görünüyordu. Duvarlarda parlak yeşil yüzler, turuncu gökyüzleri, kırmızı ağaçlar vardı. Renkler, gerçek dünyayı taklit etmeyi tamamen bırakmıştı.

Bu salonun ortasında, Rönesans tarzında yapılmış küçük bir heykel duruyordu. Eleştirmen Louis Vauxcelles, bu manzarayı görünce, heykelin "vahşi hayvanlar arasında" kaldığını yazdı. Fransızcada vahşi hayvanlar anlamına gelen "fauves" kelimesinden yola çıkarak bu ressamlara "Fovistler" adı verildi.

Fovistlerin önderi, Henri Matisse'ti. Matisse'in "Şapkalı Kadın" adlı portresinde, kadının yüzü yeşil, mor ve sarı tonlarla, arka plan ise rastgele görünen renk lekeleriyle resmedilmişti. Bu resim, sergide büyük bir tartışmaya yol açtı.

Fovistler için renk, nesneleri tanımlamak için değil, duyguları ifade etmek için vardı. Van Gogh ve Gauguin'in başlattığı yol, burada en cesur noktasına ulaştı.

Fovizm, bir akım olarak yalnızca birkaç yıl sürdü. Ama renk üzerinde yarattığı özgürlük, modern resmin kalıcı bir parçası oldu.`,
  },
  {
    id: "p22",
    pageNumber: 22,
    type: "text",
    content: `Matisse, uzun hayatı boyunca renk ve biçim arasındaki uyumu araştırmaya devam etti. Onun amacı, izleyiciye huzur ve denge veren bir sanat yaratmaktı. Matisse, sanatın yorgun bir insan için rahat bir koltuk gibi olmasını istediğini söylemişti.

Matisse'in St. Petersburg'daki Hermitage Müzesi'nde bulunan "Dans" adlı büyük tablosunda, kırmızı bedenli beş figür, yeşil bir tepe ve mavi bir gökyüzü önünde el ele tutuşarak çember halinde dans eder. Yalnızca üç renk kullanılmıştır. Ama figürlerin hareketi, resme olağanüstü bir enerji verir.

Matisse, ileri yaşlarında sağlık sorunları nedeniyle resim yapmakta zorlanınca yeni bir teknik geliştirdi. Gouache boyasıyla boyanmış kâğıtları makasla keserek renkli biçimler oluşturdu ve bunları duvarlara yerleştirdi.

Matisse bu tekniği "makasla çizim yapmak" olarak tanımladı. Bu kesik kâğıt çalışmaları, hayatının son döneminin en neşeli ve en özgür eserleri arasındadır.

Matisse'in sanatı, modern sanatın yalnızca bir başkaldırı değil, aynı zamanda bir sevinç ve güzellik arayışı olabileceğini gösterir.`,
  },
  {
    id: "p23",
    pageNumber: 23,
    type: "text",
    content: `Fovistler rengi neşeyle kullanırken, Kuzey Avrupa'daki bazı sanatçılar onu iç dünyanın karanlık duygularını ifade etmek için kullandı.

Norveçli ressam Edvard Munch, bu yolun öncülerindendir. Munch'un en ünlü eseri, birkaç farklı versiyonu bulunan "Çığlık"tır. Kan kırmızısı bir gökyüzünün altında, bir köprü üzerinde, ellerini yüzüne kapatmış bir figür, ağzını açmış haykırır. Arka plandaki manzara, sanki onunla birlikte titrer ve kıvrılır.

Munch, bu tabloyu yaşadığı bir anın ardından yaptığını anlatmıştı. Bir akşam yürürken, doğayı delip geçen sonsuz bir çığlık hissettiğini yazmıştı. "Çığlık", modern insanın kaygısının ve yalnızlığının simgesi haline geldi.

Almanya'da ise 20. yüzyılın başlarında genç sanatçılar gruplar kurdu. 1905'te Dresden'de kurulan "Köprü" grubu, sert renkler, köşeli biçimler ve çarpık figürlerle, büyük kentlerin gerilimli hayatını anlattı.

Bu sanatçılar, Ortaçağ Alman ahşap baskılarından da ilham aldılar. Ahşap baskının sert ve kaba çizgileri, ifade etmek istedikleri duyguların yoğunluğuna uygun düşüyordu.

Bu sanata "Dışavurumculuk", yani Ekspresyonizm adı verildi. Amaç, dış dünyayı değil, sanatçının iç dünyasını göstermekti.`,
  },
  {
    id: "p24",
    pageNumber: 24,
    type: "text",
    content: `1911'de Münih'te "Mavi Süvari" adında yeni bir sanatçı grubu kuruldu. Grubun önde gelen isimleri, Rus ressam Wassily Kandinsky ve Alman ressam Franz Marc'tı.

Mavi Süvari sanatçıları, rengin ve biçimin ruhsal bir anlam taşıdığına inanıyordu. Franz Marc, hayvanları, özellikle atları, saf ve masum varlıklar olarak, mavi, sarı ve kırmızı renklerle resmetti.

Kandinsky ise bu düşünceyi en uç noktasına taşıdı. Müziğe büyük bir tutkuyla bağlı olan Kandinsky, renklerin de tıpkı müzik notaları gibi doğrudan ruha seslenebileceğine inanıyordu. 1911'de yayımlanan "Sanatta Ruhsallık Üzerine" adlı kitabında, bu düşüncelerini anlattı.

Kandinsky, bu yolda ilerlerken, resimlerinden tanınabilir nesneleri yavaş yavaş çıkardı. Sonunda geriye yalnızca renkler, çizgiler ve biçimler kaldı. Uzun süre, Batı sanatında tamamen soyut resim yapan ilk ressam olarak anıldı.

Son yıllarda yapılan araştırmalar, İsveçli ressam Hilma af Klint'in Kandinsky'den birkaç yıl önce soyut resimler yaptığını gösterdi. Ancak af Klint bu eserlerini hayatı boyunca neredeyse hiç sergilemedi.

Hangisi ilk olursa olsun, soyut sanat, resmin artık dış dünyayı göstermek zorunda olmadığını ilan ediyordu.`,
  },
  {
    id: "p25",
    pageNumber: 25,
    type: "chapter",
    chapterNumber: 5,
    title: "Parçalanan Bakış",
    subtitle: "Picasso, Braque ve Kübizm",
  },
  {
    id: "p26",
    pageNumber: 26,
    type: "text",
    title: "Parçalanan Bakış",
    content: `Pablo Picasso, 1881'de İspanya'nın Málaga kentinde doğdu. Babası bir resim öğretmeniydi. Picasso, çocuk yaşta akademik resmin bütün tekniklerini ustalıkla öğrendi.

Yirmili yaşlarının başında Paris'e yerleşti. İlk yıllarında yaptığı resimler, ağırlıklı olarak mavi tonlarla resmedilmiş yoksul ve yalnız insanları gösterir. Bu döneme "Mavi Dönem" denir. Ardından gelen "Pembe Dönem"de ise sirk sanatçıları ve akrobatları daha sıcak tonlarla resmetti.

1907'de Picasso, sanat tarihinin akışını değiştirecek bir tablo yaptı: "Avignonlu Kızlar". Bugün New York'taki Modern Sanat Müzesi'nde bulunan bu büyük tabloda, beş çıplak kadın figürü yer alır.

Ama bu figürler, geleneksel güzellik anlayışıyla hiçbir ilgisi olmayan, köşeli, keskin ve parçalanmış bedenlere sahiptir. Bazı yüzler maskeye benzer. Mekân, derinlik yanılsamasını tamamen reddeder ve kırık cam parçaları gibi düzlemlere ayrılır.

Picasso'nun bu tabloda, Cézanne'ın biçimleri geometrik yapılara indirgeme fikrinden, antik İber heykellerinden ve Paris müzelerinde gördüğü Afrika maskelerinden etkilendiği bilinir.

Tablo, ilk gösterildiğinde Picasso'nun en yakın arkadaşlarını bile şaşırttı.`,
  },
  {
    id: "p27",
    pageNumber: 27,
    type: "text",
    content: `Avignonlu Kızlar'ı gören ressamlardan biri, Georges Braque'tı. Braque, başlangıçta tablodan rahatsız oldu. Ama kısa süre sonra Picasso ile birlikte, sanat tarihinin en yakın sanatsal ortaklıklarından birine başladı.

Braque'ın Güney Fransa'da yaptığı manzaralarda, evler ve ağaçlar basit geometrik biçimlere dönüşmüştü. Bu resimleri gören eleştirmen Louis Vauxcelles, Fovistlere adını veren aynı eleştirmen, onların "küplerden" oluştuğunu söyledi. Böylece "Kübizm" adı doğdu.

Picasso ve Braque, yaklaşık altı yıl boyunca neredeyse her gün birlikte çalıştılar. Bu dönemde yaptıkları resimler o kadar birbirine benzer ki, bazen hangisinin hangisine ait olduğunu ayırt etmek zordur.

Kübizmin ilk evresine "Analitik Kübizm" adı verilir. Bu resimlerde, bir nesne ya da insan parçalara ayrılır ve farklı açılardan görünen bu parçalar aynı yüzey üzerinde bir araya getirilir. Renkler genellikle kahverengi, gri ve bej tonlarıyla sınırlıdır.

Bu yaklaşım, Rönesans'tan beri süren tek bakış noktalı perspektif geleneğini kökünden sarstı. Kübistlere göre gerçeklik, tek bir anda, tek bir yerden görülebilecek bir şey değildi. Bir nesneyi gerçekten tanımak, onun etrafında dolaşmak demekti.`,
  },
  {
    id: "p28",
    pageNumber: 28,
    type: "text",
    content: `1912'de Picasso, resim tarihinde yeni bir adım attı. "Hasır Sandalyeli Natürmort" adlı küçük oval tablosunda, sandalye hasırını resmetmek yerine, üzerine hasır deseni basılmış gerçek bir muşamba parçasını tuvale yapıştırdı. Tablonun çerçevesi olarak da gerçek bir ip kullandı.

Bu, sanat tarihinde kolaj tekniğinin ilk örneklerinden biri olarak kabul edilir. Braque da benzer şekilde, resimlerine duvar kâğıdı parçaları ve gazete kesikleri yapıştırmaya başladı.

Kübizmin bu ikinci evresine "Sentetik Kübizm" denir. Bu dönemde renkler yeniden parladı, biçimler daha sade ve büyük hale geldi. Resim artık bir nesneyi parçalara ayırmakla kalmıyor, farklı malzemeleri bir araya getirerek yeni bir bütün kuruyordu.

Kolaj, sanatçılara, gerçek dünyadan alınan nesneleri ve malzemeleri sanatın içine taşıma fikrini verdi. Bu fikir, 20. yüzyılın sanatında sayısız biçimde yeniden ortaya çıkacaktı.

1914'te Birinci Dünya Savaşı başladığında, Braque cepheye gitti ve iki ressamın ortaklığı sona erdi. Kübizm ise artık Paris'in sınırlarını aşmış, Avrupa'nın dört bir yanındaki sanatçıları etkilemişti.`,
  },
  {
    id: "p29",
    pageNumber: 29,
    type: "text",
    content: `Picasso, uzun hayatı boyunca hiçbir zaman tek bir üslupta kalmadı. Kübizmden sonra, antik heykellerden esinlenen iri ve ağır figürlere, ardından Sürrealizm'e yakın tuhaf ve çarpıcı biçimlere yöneldi. Resmin yanı sıra heykel, seramik, baskı ve sahne tasarımı alanlarında da çalıştı.

Picasso'nun en ünlü eserlerinden biri, 1937'de yaptığı "Guernica"dır. Bu dev tablo, İspanya İç Savaşı sırasında Bask bölgesindeki Guernica kasabasının bombalanmasının ardından yapıldı ve aynı yıl Paris'teki uluslararası sergide İspanya pavyonunda gösterildi.

Guernica, siyah, beyaz ve gri tonlarla resmedilmiştir. Tabloda çığlık atan bir at, ölmüş çocuğunu kucağında tutan bir anne, parçalanmış bir savaşçı, yanan bir bina ve bir boğa yer alır. Kübizmin parçalanmış biçimleri, burada savaşın yarattığı kaos ve acıyı anlatmak için kullanılır.

Guernica, savaşın yıkımına karşı yapılmış en güçlü sanat eserlerinden biri olarak kabul edilir. Bugün Madrid'deki Reina Sofía Müzesi'nde sergilenmektedir.

Picasso 1973'te öldü. Arkasında on binlerce eser ve 20. yüzyıl sanatının neredeyse her akımına dokunmuş bir miras bıraktı.`,
  },
  {
    id: "p30",
    pageNumber: 30,
    type: "chapter",
    chapterNumber: 6,
    title: "Hız, Makine ve Kare",
    subtitle: "Fütürizm, Rus avangardı ve De Stijl",
  },
  {
    id: "p31",
    pageNumber: 31,
    type: "text",
    title: "Hız, Makine ve Kare",
    content: `1909'da, İtalyan şair Filippo Tommaso Marinetti, Paris'te yayımlanan bir gazetede bir manifesto yayımladı. Bu manifesto, yeni bir sanat akımının doğuşunu ilan ediyordu: Fütürizm.

Fütüristler, geçmişe karşı büyük bir öfke duyuyordu. Müzeleri, kütüphaneleri ve akademileri, sanatın ilerlemesini engelleyen mezarlıklar olarak görüyorlardı. Onlar için güzellik, hızda, makinelerde, kentlerin gürültüsünde ve modern dünyanın enerjisindeydi.

Marinetti, manifestosunda hızla giden bir yarış arabasının antik bir Yunan heykelinden daha güzel olduğunu ilan etti. Bu söz, Fütürizm'in ruhunu özetler.

Fütürist ressamlar ve heykeltıraşlar, hareketi ve hızı sanata taşımaya çalıştılar. Kübizmin parçalanmış biçimlerini kullanarak, hareket eden bir figürün birbirini izleyen anlarını aynı yüzeyde gösterdiler.

Umberto Boccioni'nin "Mekânda Sürekliliğin Biricik Biçimleri" adlı bronz heykeli, bu fikrin en ünlü örneğidir. Yürüyen bir insan figürü, sanki rüzgâra ve hıza karşı ilerlerken, bedeninin kıvrımları havada dalgalanan alevler gibi uzanır.

Fütürizm'in teknolojiye ve şiddete olan hayranlığı, bazı üyelerinin sonradan siyasi akımlarla ilişkisi nedeniyle bugün eleştirel bir gözle değerlendirilir.`,
  },
  {
    id: "p32",
    pageNumber: 32,
    type: "text",
    content: `Aynı yıllarda Rusya'da da sanatçılar köklü bir dönüşüm arayışındaydı. Rus sanatçılar, Paris'teki Kübizmi ve İtalya'daki Fütürizm'i yakından izliyor, ama kendi radikal yollarını açıyorlardı.

1915'te St. Petersburg'da düzenlenen bir sergide, ressam Kazimir Malevich, sanat tarihinin en tartışmalı eserlerinden birini sergiledi: "Siyah Kare". Beyaz bir zemin üzerinde, siyah bir kare… Başka hiçbir şey yoktu.

Malevich, bu eseri bir odanın üst köşesine asmıştı. Bu yer, geleneksel Rus evlerinde dini ikonların asıldığı köşeydi. Bu yerleşim, eserin taşıdığı iddianın büyüklüğünü gösteriyordu.

Malevich, bu yeni sanata "Süprematizm" adını verdi. Ona göre sanat, nesneleri temsil etmekten tamamen kurtulmalı, saf duygunun ve saf biçimin dili olmalıydı. Kare, bu yeni sanatın sıfır noktasıydı.

Siyah Kare'nin önünde duran pek çok kişi, "Bunu ben de yapabilirim" diye düşünebilir. Ama bu eserin önemi, yapılış tekniğinde değil, sorduğu soruda yatar: Resim, dünyadaki hiçbir şeyi göstermeden de bir anlam taşıyabilir mi?

Malevich'in cevabı açıktı: Evet.`,
  },
  {
    id: "p33",
    pageNumber: 33,
    type: "text",
    content: `1917 Devrimi'nin ardından, Rusya'daki bazı sanatçılar sanatın yeni bir toplumun inşasına hizmet etmesi gerektiğini savundu. Bu düşünceden "Konstrüktivizm" adı verilen bir akım doğdu.

Konstrüktivistler, sanatı galerilerden çıkarıp günlük hayatın içine taşımak istediler. Mimari, grafik tasarım, afiş, tipografi, tiyatro dekoru, kumaş deseni ve mobilya tasarımı gibi alanlarda çalıştılar.

Vladimir Tatlin, bu akımın en tanınmış isimlerinden biridir. Tatlin'in tasarladığı, sarmal bir çelik yapı içinde dönen camdan odalardan oluşan dev kule, hiçbir zaman inşa edilemedi. Ama yalnızca maketi bile modern mimarinin en etkili hayallerinden biri haline geldi.

Aynı dönemde Hollanda'da ise bambaşka bir sadelik arayışı vardı. 1917'de kurulan "De Stijl", yani "Üslup" adlı grup, sanatın evrensel bir uyumu yansıtması gerektiğini savunuyordu.

Grubun en tanınmış ressamı Piet Mondrian'dır. Mondrian, yıllar içinde resimlerini yavaş yavaş sadeleştirdi. Sonunda yalnızca yatay ve dikey siyah çizgilerle, beyaz zeminle ve kırmızı, mavi, sarı renk alanlarıyla çalışmaya başladı.

Mondrian'ın bu düzenli ve dengeli kompozisyonları, sonraki yüzyılda moda, mimari ve grafik tasarım üzerinde derin bir etki bıraktı.`,
  },
  {
    id: "p34",
    pageNumber: 34,
    type: "text",
    content: `Fütürizm, Süprematizm, Konstrüktivizm ve De Stijl, birbirinden çok farklı akımlardı. Ama hepsinin ortak bir yanı vardı: Geçmişin sanatını yeniden üretmek yerine, tamamen yeni bir dünyanın sanatını yaratmak istiyorlardı.

Bu sanatçılar için resim, bir manzara ya da portre olmaktan çıkmıştı. Resim, bir fikir, bir sistem, bir yaşam biçimi önerisiydi. Sanat, toplumu, kentleri ve nesneleri yeniden şekillendirebilirdi.

Bu dönemde sanatçılar, düşüncelerini açıklamak için sık sık manifestolar yazdılar. Bu metinler, sanatın artık yalnızca görülecek değil, okunacak ve tartışılacak bir şey olduğunu da gösteriyordu.

Ancak bu büyük umutlar, dönemin siyasi çalkantılarıyla da sınandı. Rusya'da 1930'larda devletin desteklediği resmi sanat anlayışı ağırlık kazandı ve deneysel sanat bir kenara itildi. Pek çok avangard sanatçı ya ülkeyi terk etti ya da üretimini değiştirmek zorunda kaldı.

Yine de bu dönemin bıraktığı biçimler ve fikirler kaybolmadı. Geometrik soyutlama, sanatın, mimarinin ve tasarımın dilinin kalıcı bir parçası haline geldi.

Bu arada, Birinci Dünya Savaşı'nın yarattığı yıkım, başka bir grup sanatçıyı bambaşka bir sonuca götürüyordu: Eğer akıl bu felaketi doğurduysa, akla neden güvenmeliydik?`,
  },
  {
    id: "p35",
    pageNumber: 35,
    type: "chapter",
    chapterNumber: 7,
    title: "Anlamın Reddi, Rüyanın Gücü",
    subtitle: "Dada ve Sürrealizm",
  },
  {
    id: "p36",
    pageNumber: 36,
    type: "text",
    title: "Anlamın Reddi, Rüyanın Gücü",
    content: `1916'da, Birinci Dünya Savaşı bütün şiddetiyle sürerken, savaşa katılmayan İsviçre'nin Zürih kentinde, Cabaret Voltaire adında küçük bir sanat mekânı açıldı. Bu mekânda, Avrupa'nın farklı ülkelerinden gelen sanatçılar, şairler ve müzisyenler bir araya geldi.

Burada yapılan gösteriler, alışılmış hiçbir sanat anlayışına benzemiyordu. Anlamsız seslerden oluşan şiirler okunuyor, garip kostümlerle performanslar yapılıyor, rastlantıyla oluşturulan eserler sergileniyordu.

Bu sanatçılar kendilerine "Dada" adını verdiler. Bu kelimenin nasıl seçildiğine dair farklı hikâyeler anlatılır. Ama kelimenin kendisinin anlamsız ve çocuksu bir ses gibi olması, akımın ruhuna çok uygundu.

Dadacılara göre, milyonlarca insanın ölümüne yol açan bir savaşı doğuran uygarlığın mantığı, ahlakı ve sanatı iflas etmişti. Bu nedenle sanatın da bütün kurallarını reddetmek, alay etmek, şok etmek ve sorgulamak gerekiyordu.

Dada, kısa sürede Berlin, Köln, Paris ve New York'a yayıldı. Her kentte farklı biçimler aldı, ama hepsinde ortak bir tutum vardı: Sanatın kendisine meydan okumak.`,
  },
  {
    id: "p37",
    pageNumber: 37,
    type: "text",
    content: `Dada'nın en etkili figürlerinden biri, Fransız sanatçı Marcel Duchamp'tı. Duchamp, sanat eserinin ne olduğu sorusunu en radikal biçimde sordu.

1917'de New York'ta düzenlenen ve jürisiz olduğu ilan edilen bir sergiye, Duchamp, bir tesisat malzemeleri dükkânından aldığı sıradan bir pisuvarı gönderdi. Pisuvarı ters çevirmiş, üzerine "R. Mutt" imzasını ve tarihi yazmış, esere "Çeşme" adını vermişti.

Eser, jürisiz olduğu söylenen sergide bile gösterilmedi. Orijinal pisuvar kayboldu. Bugün müzelerde gördüğümüz versiyonlar, yıllar sonra Duchamp'ın onayıyla yapılan kopyalardır.

Duchamp, bu tür eserlere "hazır nesne" adını verdi. Ona göre bir nesneyi sanat eseri yapan şey, sanatçının elinin becerisi değil, sanatçının o nesneyi seçmesi ve ona yeni bir bakış açısı kazandırmasıydı.

Bu fikir, sanat tarihinin en büyük kırılmalarından biridir. Rönesans'tan beri sanatçının ustalığı, eserin değerinin temel ölçüsüydü. Duchamp ise sanatın merkezine el becerisini değil, fikri yerleştirdi.

"Çeşme", 20. yüzyılın ikinci yarısında ortaya çıkacak pek çok sanat anlayışının habercisi oldu.`,
  },
  {
    id: "p38",
    pageNumber: 38,
    type: "text",
    content: `Dada'nın yıkıcı enerjisinden, 1920'lerde Paris'te yeni bir akım doğdu: Sürrealizm, yani Gerçeküstücülük.

1924'te Fransız şair André Breton, "Sürrealizm Manifestosu"nu yayımladı. Breton, psikanalizin kurucusu Sigmund Freud'un bilinçaltı üzerine düşüncelerinden etkilenmişti. Ona göre insan zihninin en derin gerçeği, akılla denetlenen bilinçte değil, rüyalarda, bilinçaltında ve kendiliğinden ortaya çıkan düşüncelerdeydi.

Sürrealistler, sanatı bu gizli dünyanın kapısını açmak için kullanmak istediler. Kimileri, düşünmeden, kendiliğinden yazı yazma ve çizim yapma yöntemlerini denedi. Kimileri ise rüyaları, son derece gerçekçi bir teknikle, ama mantıksız ve tuhaf sahneler halinde resmetti.

Bu ikinci yolun en ünlü temsilcisi, İspanyol ressam Salvador Dalí'dir. New York'taki Modern Sanat Müzesi'nde bulunan küçük tablosu "Belleğin Azmi"nde, ıssız bir kıyı manzarasında eriyerek ağaç dallarından ve masa kenarlarından sarkan saatler görülür.

Zaman, en kesin ve en katı ölçülerden biri olarak bilinir. Dalí'nin eriyen saatleri, rüyalarda zamanın ne kadar esnek ve belirsiz olabileceğini hatırlatır.`,
  },
  {
    id: "p39",
    pageNumber: 39,
    type: "text",
    content: `Belçikalı ressam René Magritte, Sürrealizm'e daha sakin ama aynı derecede düşündürücü bir ses kattı.

Magritte'in en ünlü eserlerinden biri, "İmgelerin İhaneti" adlı tablosudur. Tabloda, gerçekçi bir biçimde resmedilmiş bir pipo ve altında Fransızca bir yazı yer alır: "Bu bir pipo değildir."

İlk bakışta bu cümle saçma görünür. Ama Magritte haklıdır: Gördüğümüz şey bir pipo değil, bir piponun resmidir. Onu dolduramaz, yakamaz, içemezsiniz. Bu basit tablo, imgelerle gerçeklik arasındaki ilişki üzerine derin bir soru sorar.

Meksikalı ressam Frida Kahlo da sıklıkla Sürrealistlerle birlikte anılır. Breton, onun eserlerini Sürrealist olarak tanımlamıştı. Ama Kahlo, rüyalarını değil, kendi gerçekliğini resmettiğini söylerdi.

Kahlo, gençliğinde geçirdiği ağır bir kazanın ardından hayatı boyunca acı çekti. Eserlerinin büyük bölümü otoportrelerdir. Bu otoportrelerde kendi bedenini, acılarını, kimliğini ve Meksika kültürünü güçlü ve kişisel bir sembol diliyle anlatır.

Sürrealizm, sanatın yalnızca görünen dünyayı değil, zihnin görünmeyen dünyasını da keşfedebileceğini gösterdi.`,
  },
  {
    id: "p40",
    pageNumber: 40,
    type: "chapter",
    chapterNumber: 8,
    title: "Yeni Bir Dünyanın Biçimi",
    subtitle: "Bauhaus, mimari ve heykel",
  },
  {
    id: "p41",
    pageNumber: 41,
    type: "text",
    title: "Yeni Bir Dünyanın Biçimi",
    content: `1919'da Almanya'nın Weimar kentinde, mimar Walter Gropius yeni bir okul kurdu: Bauhaus. Bu okul, kısa ömrüne rağmen 20. yüzyılın en etkili sanat ve tasarım okullarından biri olacaktı.

Bauhaus'un temel fikri, sanat ile zanaat, güzel sanatlar ile uygulamalı sanatlar arasındaki ayrımı ortadan kaldırmaktı. Gropius'a göre bir ressam, bir heykeltıraş, bir mimar ve bir zanaatkâr, aynı yapının farklı parçaları üzerinde birlikte çalışmalıydı.

Öğrenciler, önce renk, biçim ve malzeme üzerine temel bir eğitim alıyor, ardından ahşap, metal, dokuma, seramik, cam ve tipografi gibi atölyelerde uzmanlaşıyorlardı.

Bauhaus'un öğretmenleri arasında, önceki bölümlerde andığımız Kandinsky de vardı. İsviçreli ressam Paul Klee de bu okulda ders verdi. Böylece dönemin en yenilikçi sanatçıları, gelecek kuşakların tasarımcılarını yetiştirdi.

1925'te okul Dessau kentine taşındı. Gropius'un tasarladığı yeni okul binası, büyük cam yüzeyleri, sade beyaz duvarları ve süslemesiz geometrik biçimleriyle, modern mimarinin simgelerinden biri haline geldi.`,
  },
  {
    id: "p42",
    pageNumber: 42,
    type: "text",
    content: `Bauhaus, sanatçının tasarladığı nesnelerin seri olarak üretilip herkesin erişebileceği hale gelmesini istiyordu. Güzel ve kullanışlı nesneler, yalnızca zenginlere değil, herkese ait olmalıydı.

Bauhaus atölyelerinden çıkan tasarımlar, bugün hâlâ evlerde ve ofislerde kullanılır. Marcel Breuer'in bükülmüş çelik borulardan yaptığı koltuk, bisiklet gidonlarından esinlenerek tasarlanmıştı. Lambalar, çaydanlıklar, kumaşlar ve yazı karakterleri, sade, işlevsel ve zamansız bir estetikle yeniden düşünüldü.

Bauhaus'un sonraki yöneticilerinden mimar Ludwig Mies van der Rohe, modern mimarinin en ünlü sözlerinden birine adını verdi: "Az, çoktur." Bu düşünceye göre gereksiz her süs kaldırılmalı, yapının kendisi, malzemesi ve oranları konuşmalıydı.

1933'te Almanya'da Nazi Partisi iktidara geldi. Bauhaus'un açık fikirli, uluslararası ve deneysel anlayışı, yeni rejimin baskısıyla karşılaştı ve okul aynı yıl kapandı.

Ama okulun kapanması, Bauhaus fikirlerinin dünyaya yayılmasına yol açtı. Öğretmenlerinin ve öğrencilerinin pek çoğu Avrupa'dan ayrılarak Amerika Birleşik Devletleri ve başka ülkelere gitti. Bauhaus'un etkisi, bu sayede dünyanın dört bir yanına ulaştı.`,
  },
  {
    id: "p43",
    pageNumber: 43,
    type: "text",
    content: `Modern mimarinin bir başka büyük ismi, İsviçre doğumlu Fransız mimar Le Corbusier'dir. Le Corbusier, evi "içinde yaşanacak bir makine" olarak tanımladı.

Le Corbusier, modern mimarinin ilkelerini beş maddede topladı: Binayı yerden yükselten ince taşıyıcı sütunlar, serbest kat planı, serbest cephe, yatay uzanan pencereler ve çatı bahçesi.

Paris yakınlarındaki Poissy'de inşa ettiği Villa Savoye, bu ilkelerin en saf uygulamalarından biridir. Beyaz, kutu biçimli yapı, ince sütunların üzerinde, çimenlerin üzerinde süzülüyor gibi durur. Uzun yatay pencereler, çevredeki manzarayı bir şerit gibi içeri alır.

Heykelde de benzer bir sadelik arayışı vardı. Romanya doğumlu heykeltıraş Constantin Brâncuşi, biçimleri özlerine indirgemeye çalıştı. Onun "Uzayda Kuş" adlı heykelleri, bir kuşun kanatlarını, gagasını ya da tüylerini göstermez. Yalnızca yükselen, ince, parlak bir form vardır. Bu form, kuşun kendisini değil, uçuşun fikrini anlatır.

1920'lerde Brâncuşi'nin bu heykellerinden biri Amerika'ya gönderildiğinde, gümrük memurları onu bir sanat eseri olarak kabul etmedi ve vergiye tabi bir metal eşya olarak sınıflandırdı. Açılan davanın sonunda mahkeme, eserin bir sanat eseri olduğuna karar verdi.`,
  },
  {
    id: "p44",
    pageNumber: 44,
    type: "text",
    content: `Modern sanat ve mimarinin fikirleri, yalnızca Avrupa ve Amerika'da değil, dünyanın pek çok yerinde yankı buldu. Her ülke, bu fikirleri kendi tarihi, kültürü ve ihtiyaçlarıyla birleştirerek yeniden yorumladı.

Brezilya'da mimar Oscar Niemeyer, Le Corbusier'nin düz ve köşeli modernizmine, kıvrımlı ve akışkan çizgiler kattı. Meksika'da Diego Rivera gibi sanatçılar, modern üslupları ülkelerinin tarihini ve halkını anlatan dev duvar resimlerinde kullandılar.

Japonya'da ise geleneksel mimarinin sadeliği, hafifliği ve doğayla ilişkisi, modern mimarinin ilkeleriyle şaşırtıcı bir uyum içinde buluştu.

Modern hareket, başlangıçta evrensel bir dil olmayı amaçlıyordu. Ama farklı coğrafyalarda, farklı seslerle konuşmaya başladı. Bu çeşitlilik, modern sanatın en zengin yanlarından biri haline geldi.

Türkiye de bu dönüşümün dışında kalmadı. 19. yüzyılın sonlarından itibaren Osmanlı'da başlayan, Cumhuriyet döneminde hız kazanan modernleşme süreci, sanata da yeni bir yön verdi.

Bir sonraki ve son bölümde, Türkiye'de modern sanatın gelişimine ve ardından modern sanatın merkezinin Paris'ten New York'a nasıl kaydığına bakıyoruz.`,
  },
  {
    id: "p45",
    pageNumber: 45,
    type: "chapter",
    chapterNumber: 9,
    title: "Kırılan Çerçeve",
    subtitle: "Türkiye'de modernleşme ve New York'a uzanan yol",
  },
  {
    id: "p46",
    pageNumber: 46,
    type: "text",
    title: "Kırılan Çerçeve",
    content: `Osmanlı İmparatorluğu'nda resim sanatı, uzun yüzyıllar boyunca ağırlıklı olarak minyatür, hat ve süsleme sanatları biçiminde gelişmişti. 19. yüzyılda ise Batı tarzı yağlıboya resim yaygınlaşmaya başladı. İlk kuşak ressamların bir bölümü, askeri okullarda topografya ve teknik resim eğitimi alan subaylardı.

Bu dönüşümün en önemli isimlerinden biri, Osman Hamdi Bey'dir. Önceki kitaplarımızın birinde, Sayda'da İskender Lahdi'ni bulan arkeolog olarak andığımız Osman Hamdi Bey, aynı zamanda bir ressam, bir müzeci ve bir eğitimciydi.

Osman Hamdi Bey, 1882'de bugünkü Mimar Sinan Güzel Sanatlar Üniversitesi'nin temeli olan Sanayi-i Nefise Mektebi'ni kurdu. Bu okul, Türkiye'de sanat eğitiminin en önemli kurumlarından biri oldu.

Osman Hamdi Bey'in en ünlü tablosu, İstanbul'daki Pera Müzesi'nde bulunan "Kaplumbağa Terbiyecisi"dir. Tabloda, uzun bir kaftan giymiş yaşlı bir adam, elinde bir ney ile kaplumbağaları eğitmeye çalışır.

Bu tablo, çoğu zaman sabır, değişim ve geleneğin yavaş dönüşümü üzerine bir alegori olarak yorumlanır.`,
  },
  {
    id: "p47",
    pageNumber: 47,
    type: "text",
    content: `20. yüzyılın başlarında, devlet bursuyla Paris'e eğitim almaya giden bir grup genç ressam, 1914'te Birinci Dünya Savaşı'nın başlamasıyla yurda döndü. Bu ressamlar, sanat tarihine "1914 Kuşağı" olarak geçti.

Çallı İbrahim, Hikmet Onat, Feyhaman Duran, Nazmi Ziya ve Ruhi Arel gibi ressamlardan oluşan bu kuşak, Paris'te İzlenimcilerden etkilenmişti. Açık havada çalışmayı, ışığı ve rengi ön plana çıkaran bir resim anlayışını Türkiye'ye taşıdılar. İstanbul'un manzaraları, Boğaz'ın ışığı ve gündelik hayat sahneleri bu ressamların eserlerinde canlandı.

Cumhuriyet'in ilanından sonra, sanat da yeni ulusun kimlik arayışının bir parçası oldu. 1933'te, Paris'te Kübizm ve yapısalcı yaklaşımlarla tanışmış genç sanatçılar "D Grubu"nu kurdu. Nurullah Berk, Cemal Tollu, Zeki Faik İzer, Elif Naci, Abidin Dino ve heykeltıraş Zühtü Müridoğlu grubun kurucuları arasındaydı.

D Grubu sanatçıları, İzlenimciliğin ötesine geçerek, daha yapısal, geometrik ve modern bir resim dili geliştirmeye çalıştılar. Bu arayışta, geleneksel Türk sanatlarının biçimsel özellikleriyle modern sanatı birleştirme fikri de önemli bir yer tuttu.

Fahrelnissa Zeid gibi sanatçılar ise büyük ölçekli soyut tablolarıyla uluslararası alanda tanındı.`,
  },
  {
    id: "p48",
    pageNumber: 48,
    type: "text",
    content: `1930'larda Avrupa'da yükselen baskıcı rejimler ve ardından gelen İkinci Dünya Savaşı, pek çok sanatçıyı Avrupa'yı terk etmeye zorladı. Bu sanatçıların önemli bir bölümü New York'a yerleşti.

Savaştan sonra, modern sanatın merkezi yavaş yavaş Paris'ten New York'a kaydı. Bu kentte, Avrupa'dan gelen sanatçıların fikirleriyle beslenen yeni bir Amerikan kuşağı yetişti.

Bu kuşağın ortaya koyduğu sanat, "Soyut Dışavurumculuk" olarak adlandırıldı. Bu sanatçılar, Sürrealistlerin bilinçaltına yönelik ilgisini ve Kandinsky'nin soyutlamasını, dev ölçekli ve son derece kişisel tablolarla birleştirdiler.

Jackson Pollock, bu akımın en tanınmış isimlerinden biridir. Pollock, tuvali şövaleye yerleştirmek yerine yere serdi. Etrafında dolaşarak, boyayı fırça yerine çubuklarla ya da doğrudan kutudan damlatarak, sıçratarak ve akıtarak sürdü.

Ortaya çıkan resimler, birbirine dolanan çizgiler, lekeler ve renklerden oluşan yoğun ağlardır. Bu resimlerde bir merkez, bir başlangıç ya da bir son yoktur. Resim, ressamın bedeninin hareketinin bir kaydı haline gelir.

Mark Rothko ise bulanık kenarlı, üst üste yerleştirilmiş büyük renk alanlarıyla, izleyiciyi sessiz ve derin bir tefekküre davet eden tablolar yaptı.`,
  },
  {
    id: "p49",
    pageNumber: 49,
    type: "text",
    content: `Courbet'nin kendi pavyonundan Pollock'un yere serilmiş tuvaline kadar geçen yaklaşık yüz yılda, sanatın neredeyse bütün kuralları sorgulandı.

Konu değişti: Tanrılar ve kahramanlar yerine sıradan insanlar, kentler, makineler, rüyalar ve sonunda hiçbir şey. Teknik değişti: Görünmez fırça darbeleri yerine kalın boya katmanları, renk noktaları, yapıştırılmış kâğıtlar, hazır nesneler, damlatılmış boyalar. Bakış açısı değişti: Tek noktalı perspektif yerine parçalanmış, çoğalmış, tamamen ortadan kalkmış mekânlar.

En önemlisi, sanatın ne olduğu sorusunun kendisi değişti. Bir sanat eserini değerli kılan şey, ustalık mıydı, fikir miydi, duygu muydu, yoksa yalnızca sanatçının bir nesneyi seçmesi mi?

Modern sanat bu sorulara tek bir cevap vermedi. Ama onları sormayı bir daha bırakılamayacak şekilde sanatın merkezine yerleştirdi.

Çerçeve kırıldı. Resim artık bir pencere değil, kendi başına bir dünya, bir eylem, bir soru ve bir deneyimdi.

Bu kırılmanın ardından gelen sanat ise daha da geniş bir alana yayılacaktı: Galerilerin duvarlarının dışına, kentlerin sokaklarına, bedenlerin ve ekranların içine.`,
  },
  {
    id: "p50",
    pageNumber: 50,
    type: "text",
    title: "Son Söz",
    content: `Bu kitapta, akademinin duvarlarından New York'un atölyelerine uzanan bir yolculuk yaptık. Manet'nin cesaretini, Monet'nin ışığını, Van Gogh'un fırça darbelerini, Picasso'nun parçalanmış bakışını, Malevich'in karesini, Duchamp'ın meydan okumasını ve Dalí'nin rüyalarını gördük.

Modern sanat, bir yıkım gibi başladı. Ama aslında bir özgürleşmeydi. Sanatçılar, yüzyıllardır kendilerine dayatılan kurallardan kurtularak, renk, biçim, malzeme ve fikirle sonsuz bir deney alanı açtılar.

Bu deneylerin bazıları başarısız oldu, bazıları unutuldu. Ama hepsi birlikte, bugün baktığımız sanatın zeminini oluşturdu.

Bir sonraki ve serinin son kitabı "Bugünün Aynası", bu zeminin üzerinde yükselen sanatı anlatıyor: Pop Art'tan kavramsal sanata, performanstan dijital dünyaya uzanan, sorularıyla bugünü yansıtan Çağdaş sanatı.

Çerçeve kırıldı. Şimdi sıra, bugünün aynasında kendimize bakmakta.`,
  },
];

export const TOTAL_PAGES = BOOK_PAGES.length; // 51
