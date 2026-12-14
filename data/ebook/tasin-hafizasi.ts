// Kaynak: public/ebook/tasin-hafizasi.md (dönüştürüldükten sonra silindi).
// Metin kaynak dosyayla birebir aynıdır; sayfa numaraları "<!-- SAYFA XX -->" işaretlerine karşılık gelir.
import type { BookPage, TableOfContentsEntry } from "./zarafetin-izinde";

export const BOOK_TITLE = "Taşın Hafızası";
export const BOOK_TITLE_NOTE = "(Antik Çağ)";
export const BOOK_SUBTITLE = "Sanatta Antik Dünyanın İzleri ve Etkileri";
export const BOOK_BRAND_LINE = "ZESTA ART&DESIGN";
export const BOOK_AUTHOR_LINE = "ZESTA ART&DESIGN";
export const COLOPHON_TITLE = "Taşın Hafızası";
export const COLOPHON_ROWS: [string, string][] = [["YAZAR","Zesta Art&Design"],["YAYIN YILI","2026"],["TÜM HAKLARI SAKLIDIR","© 2026 zesta Art&Design"]];
export const COLOPHON_NOTE = "Bu kitabın tamamı veya bir bölümü, Zesta'nın yazılı izni olmaksızın herhangi bir biçimde yeniden basılamaz.";

export const TABLE_OF_CONTENTS: TableOfContentsEntry[] = [
  { title: "Önsöz", pageNumber: 4 },
  { title: "I — Mağaranın Duvarında", pageNumber: 5 },
  { title: "II — Kilin ve Yazının Ülkesi", pageNumber: 10 },
  { title: "III — Sonsuzluğun Ölçüsü", pageNumber: 15 },
  { title: "IV — Ege'nin Renkleri", pageNumber: 20 },
  { title: "V — İnsanın Ölçüsü", pageNumber: 25 },
  { title: "VI — Mermerin Çığlığı", pageNumber: 30 },
  { title: "VII — Anadolu'nun Taşları", pageNumber: 35 },
  { title: "VIII — İmparatorluğun Yüzü", pageNumber: 40 },
  { title: "IX — Taşın Hafızası", pageNumber: 45 },
  { title: "Son Söz", pageNumber: 50 },
];

export const BOOK_PAGES: BookPage[] = [
  {
    id: "cover",
    pageNumber: 0,
    type: "cover",
    image: "/ebook/cover/tasin-hafizasi.png",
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
    content: `Bir müzede, camın ardında duran eski bir heykelin önünde durduğunuzda garip bir şey olur. Aradaki binlerce yıl bir anlığına incelir. Taşı yontan elin sabrını, o yüzü ilk kez gören gözlerin şaşkınlığını neredeyse hissedersiniz.

"Taşın Hafızası" bu duygunun peşinden gidiyor. Antik dünyanın sanatı bize yalnızca güzel nesneler bırakmadı; bir inancın, bir iktidarın, bir korkunun ve bir umudun izlerini de bıraktı. Taş, kil, bronz ve boya, yazının henüz olmadığı ya da yetmediği yerde konuştu.

Bu kitap dokuz bölümde o konuşmayı izliyor. Mağara duvarlarındaki ilk imgelerden Mezopotamya'nın kil tabletlerine, Mısır'ın sonsuzluk arayışından Ege'nin renklerine, Yunan'ın insan bedenine duyduğu hayranlıktan Helenistik dünyanın dramına, Anadolu'nun katman katman mirasından Roma'nın imparatorluk yüzüne uzanıyor. Son bölümde ise bu mirasın bugüne nasıl ulaştığına bakıyoruz.

Amacımız tarih ezberletmek değil. Bir eserin önünde durduğunuzda neye bakacağınızı, neyi soracağınızı biraz daha iyi bilmeniz.

Çünkü taş unutmaz. Yeter ki ona bakmayı öğrenelim.`,
  },
  {
    id: "p05",
    pageNumber: 5,
    type: "chapter",
    chapterNumber: 1,
    title: "Mağaranın Duvarında",
    subtitle: "İlk imgeler ve taşa kazınan ilk sorular",
  },
  {
    id: "p06",
    pageNumber: 6,
    type: "text",
    title: "Mağaranın Duvarında",
    content: `Sanatın hikâyesi bir müzede değil, karanlık bir mağarada başlar. Titreyen bir meşale ışığında, kayanın pürüzlü yüzeyine çizilmiş bir bizon, bir at, bir aslan sürüsü… Güney Fransa'daki Chauvet Mağarası'nda bulunan resimler otuz bin yılı aşkın bir geçmişe sahiptir. Bu, yazının icadından yaklaşık yirmi beş bin yıl öncesi demektir.

1940 yılında dört genç, yine Fransa'da Lascaux Mağarası'na rastladığında karşılaştıkları manzara, sonradan "tarih öncesinin Sistina Şapeli" diye anılacaktı. Duvarlar boyunca koşan atlar, iri yaban öküzleri ve geyikler, yaklaşık on yedi bin yıl önce yapılmıştı.

İspanya'daki Altamira'nın tavanındaki bizonlar ise ilk bulunduklarında o kadar canlı görünüyordu ki, pek çok bilim insanı bunların gerçekten bu kadar eski olabileceğine uzun süre inanmadı.

Bu ilk ressamlar ellerindeki imkânları ustalıkla kullandı. Kırmızı ve sarı tonlar için toprak boyaları, siyah için kömür ve manganez kullandılar. En dikkat çekici olanı ise kayanın kendi biçimini resme katmalarıydı: Bir çıkıntı bizonun sırtı, bir çukur hayvanın karnı oldu. Resim, duvarın üstüne değil, duvarın içinden çıkıyordu.`,
  },
  {
    id: "p07",
    pageNumber: 7,
    type: "text",
    content: `Mağara duvarlarında hayvanların yanında başka bir iz daha vardır: insan eli. Bir eli kayaya dayayıp etrafına boya üfleyerek bırakılan bu "negatif el" izleri, dünyanın pek çok yerinde karşımıza çıkar. Belki bir imza, belki bir dua, belki de yalnızca "ben buradaydım" demenin en eski yolu.

Aynı dönemde insanlar küçük heykelcikler de yaptı. 1908'de Avusturya'da bulunan, yaklaşık on bir santimetre boyundaki Willendorf Venüsü bunların en bilinenidir. Yaklaşık otuz bin yıllık bu kireçtaşı figürün yüzü yoktur; vurgu, dolgun bedeninde ve abartılı oranlarındadır.

Bu eserlerin neden yapıldığını kesin olarak bilmiyoruz. Bereket, av büyüsü, bir ritüel ya da bir hikâye anlatma isteği gibi pek çok açıklama öne sürüldü. Ama hiçbiri tek başına yetmiyor.

Kesin olan bir şey var: Bu imgeleri yapan insanlar, gördükleri dünyayı yalnızca yaşamakla yetinmedi. Onu yeniden yaratmak, kalıcı kılmak istedi. Bir hayvanı duvara çizmek, onu bir anlamda zamanın dışına taşımaktı.

İşte sanatın ilk ve belki de en temel sorusu buradadır: Geçip giden bir şeyi nasıl tutarız?`,
  },
  {
    id: "p08",
    pageNumber: 8,
    type: "text",
    content: `Uzun süre, anıtsal yapıların ancak tarım ve yerleşik hayatla birlikte ortaya çıktığı düşünüldü. Şanlıurfa yakınlarındaki Göbekli Tepe bu düşünceyi altüst etti.

1990'ların ortasında Alman arkeolog Klaus Schmidt'in başlattığı kazılar, yaklaşık on bir bin yıl önce dikilmiş dev T biçimli taş sütunları gün ışığına çıkardı. Bazıları beş metreyi aşan bu dikilitaşların üzerinde tilkiler, yaban domuzları, yılanlar ve akbabalar kabartma olarak işlenmişti. Bazı sütunlarda kollar ve eller belirir; sanki taşın kendisi bir varlığa dönüşür.

Bu yapıyı inşa edenler henüz çiftçi değildi. Yani insanlar önce bir araya gelip anıtsal bir yer inşa etmiş, belki de yerleşik hayat bu buluşmaların etrafında şekillenmişti. Göbekli Tepe, inancın ve sanatın insanlık tarihinde ne kadar erken ve ne kadar belirleyici bir yer tuttuğunu gösterir.

Konya yakınlarındaki Çatalhöyük ise biraz daha sonraki bir döneme, yaklaşık dokuz bin yıl öncesine uzanır. Birbirine bitişik evlerden oluşan bu yerleşimde duvarlar resimlerle süslenmiş, boğa boynuzları duvarlara yerleştirilmişti. Sanat artık mağarada değil, evin içindeydi.`,
  },
  {
    id: "p09",
    pageNumber: 9,
    type: "text",
    content: `Mağara resimlerinden Göbekli Tepe'ye uzanan bu ilk yolculukta dikkat çeken bir şey var: Sanat hiçbir zaman "süs" olarak başlamadı.

Bu imgeler gündelik hayatın, inancın, avın ve ölümün ortasındaydı. Bir duvara çizilen hayvan, bir taşa oyulan yılan, bir eve yerleştirilen boğa başı… Hepsi insanların dünyayı anlama ve onunla ilişki kurma çabasının parçasıydı.

Bugün "sanat eseri" dediğimiz şeyle bu ilk imgeler arasında büyük bir mesafe var gibi görünebilir. Ama aslında soru aynı: Gördüğümüzü, inandığımızı, korktuğumuzu ve sevdiğimizi nasıl görünür kılarız?

İlk sanatçıların adlarını hiçbir zaman bilemeyeceğiz. Onlar bize ne imza ne de açıklama bıraktı. Yalnızca eserlerini bıraktılar ve bu eserler on binlerce yıl boyunca karanlıkta bekledi.

Bir sonraki bölümde, insanların nehir kıyılarında şehirler kurduğu, yazıyı icat ettiği ve sanatın ilk kez bir devletin, bir kralın, bir tanrının hizmetine girdiği topraklara gidiyoruz: Mezopotamya'ya.`,
  },
  {
    id: "p10",
    pageNumber: 10,
    type: "chapter",
    chapterNumber: 2,
    title: "Kilin ve Yazının Ülkesi",
    subtitle: "Mezopotamya'da güç, inanç ve imge",
  },
  {
    id: "p11",
    pageNumber: 11,
    type: "text",
    title: "Kilin ve Yazının Ülkesi",
    content: `Dicle ile Fırat arasındaki topraklarda taş azdı, ağaç azdı; ama kil boldu. Mezopotamya uygarlığı bu çamurdan yükseldi. Evler, tapınaklar ve surlar kerpiçten yapıldı. Yazı, ıslak kil tabletlere sivri bir kamışla bastırılan çivi biçimli işaretlerle doğdu.

Güney Mezopotamya'daki Sümer şehirleri, özellikle Uruk ve Ur, MÖ 4. binyılın sonlarından itibaren dünyanın ilk büyük kentleri arasına girdi. Bu şehirlerin merkezinde tapınaklar vardı ve sanat büyük ölçüde bu tapınakların etrafında gelişti.

Uruk'ta bulunan, yaklaşık bir metre yüksekliğindeki alabastr vazo bunun güzel bir örneğidir. Vazonun yüzeyi üst üste dizilmiş kuşaklara bölünmüştür. En altta su ve bitkiler, onların üzerinde hayvanlar, daha yukarıda sunu taşıyan insanlar ve en üstte tanrıçaya ulaşan bir tören alayı yer alır.

Bu kuşaklı anlatım, Mezopotamya sanatının en önemli buluşlarından biridir. Dünya, alttan üste doğru bir düzen içinde gösterilir: doğa, insan ve tanrı. Bir hikâye ilk kez bu kadar düzenli bir biçimde resimle anlatılır.

Silindir mühürler de bu dünyanın küçük ama etkileyici parçalarıydı. Islak kil üzerinde yuvarlandığında sonsuz bir sahne bırakan bu mühürler, hem imza hem de minyatür bir sanat eseriydi.`,
  },
  {
    id: "p12",
    pageNumber: 12,
    type: "text",
    content: `Sümer tapınaklarında bulunan küçük adak heykelcikleri, bu kültürün inanç dünyasına açılan bir pencere gibidir. Bugünkü Irak'taki Tell Asmar'da bulunan bir grup heykelcik özellikle ünlüdür.

Bu figürlerin gözleri kocaman açıktır, elleri göğüslerinin önünde kenetlenmiştir. Bir heykeltıraşın beceriksizliği değildir bu; bilinçli bir seçimdir. Heykeller, onları tapınağa bırakan kişilerin yerine tanrının önünde sürekli dua etmek için yapılmıştı. Açık gözler, kesintisiz bir dikkatin ve bağlılığın ifadesiydi.

1920'lerde İngiliz arkeolog Leonard Woolley'nin Ur'daki kraliyet mezarlarında yaptığı kazılar ise bambaşka bir zenginliği ortaya çıkardı. Altın başlıklar, değerli taşlarla süslenmiş müzik aletleri ve "Ur Sancağı" olarak bilinen gizemli bir kutu…

Ur Sancağı'nın bir yüzünde savaş, diğer yüzünde barış ve ziyafet sahneleri yer alır. Lacivert lapis lazuli, kırmızı taş ve sedef parçalardan oluşan bu mozaik, yine kuşaklar halinde anlatılır. Savaş arabaları düşmanı çiğner, esirler krala getirilir; öbür yüzde ise hayvanlar taşınır, müzik çalınır, kadehler kaldırılır.

Aynı mezarlarda bulunan boğa başlı lirler, müziğin bu toplumda ne kadar önemli olduğunu gösterir. Sanat burada ölümle, törenle ve iktidarla iç içedir.`,
  },
  {
    id: "p13",
    pageNumber: 13,
    type: "text",
    content: `MÖ 3. binyılın ikinci yarısında Akad Kralı Sargon, Mezopotamya şehirlerini tek bir yönetim altında topladı. Bu yeni güç, sanata da yeni bir dil getirdi.

Sargon'un torunu Naram-Sin'in zafer steli bu dilin en güçlü örneklerinden biridir. Stel üzerinde kral, askerlerinin önünde bir dağa tırmanır. Diğer figürlerden çok daha büyüktür, başında tanrısallığı simgeleyen boynuzlu bir taç vardır. Ayaklarının altında yenilmiş düşmanlar yere serilmiştir.

Bu eserde kuşaklı düzen bozulur. Kompozisyon artık eğik bir çizgi boyunca, dağın yamacı boyunca yükselir. Bakışımız kaçınılmaz olarak en tepeye, krala yönelir. Sanat burada bir hükümdarın gücünü ilan eden bir araç haline gelir.

Yaklaşık beş yüz yıl sonra Babil Kralı Hammurabi, yasalarını bazalt bir stelin üzerine yazdırdı. Stelin tepesinde kral, adalet tanrısı Şamaş'ın önünde durur. Altında ise yüzlerce madde halinde yasalar sıralanır. Resim ile yazı burada aynı amaca hizmet eder: Yasanın kaynağı tanrıdır, uygulayıcısı kraldır.

Bu iki stel de bugün Paris'teki Louvre Müzesi'ndedir.

Mezopotamya'nın en görkemli yapıları ise zigguratlardı. Ur'daki zigurat gibi basamaklı bu kerpiç kuleler, şehri tanrıya bağlayan dev merdivenler gibi yükseliyordu.`,
  },
  {
    id: "p14",
    pageNumber: 14,
    type: "text",
    content: `MÖ 1. binyılın başlarında Kuzey Mezopotamya'da yükselen Asur İmparatorluğu, sanatı bir güç gösterisine dönüştürdü. Asur saraylarının duvarları, kralın savaşlarını ve avlarını anlatan taş kabartmalarla kaplanmıştı.

Saray kapılarını koruyan lamassular, insan başlı, kanatlı boğa ya da aslan gövdeli dev figürlerdir. Bu heykellerin ilginç bir özelliği vardır: Beş bacakları vardır. Önden bakıldığında hareketsiz duran, yandan bakıldığında yürüyen bir varlık görülür. Heykeltıraş, figürü iki farklı açıdan da eksiksiz göstermek istemiştir.

Ninova'daki sarayda bulunan Assurbanipal'in aslan avı kabartmaları ise Mezopotamya sanatının en etkileyici eserleri arasındadır. Okla vurulmuş, arka bacakları felç olmuş halde sürünen bir dişi aslan, bir kralın zaferini anlatmak için yapılmış bir sahnede beklenmedik bir acı duygusu yaratır.

Mezopotamya'nın son büyük eserlerinden biri Babil'deki İştar Kapısı'dır. II. Nebukadnezar'ın yaptırdığı bu kapı, mavi sırlı tuğlalarla kaplanmış, üzerine boğa ve ejderha figürleri yerleştirilmişti. Bugün Berlin'de yeniden kurulmuş haliyle görülebilir.

Kilden başlayan bu yolculuk, ışıl ışıl parlayan sırlı tuğlalarla sona erdi. Mezopotamya, sanata hikâye anlatmayı, iktidarı görünür kılmayı ve yazıyla imgeyi bir araya getirmeyi öğretti.`,
  },
  {
    id: "p15",
    pageNumber: 15,
    type: "chapter",
    chapterNumber: 3,
    title: "Sonsuzluğun Ölçüsü",
    subtitle: "Mısır sanatında kural ve ebediyet",
  },
  {
    id: "p16",
    pageNumber: 16,
    type: "text",
    title: "Sonsuzluğun Ölçüsü",
    content: `Mısır sanatına bakan biri ilk önce bir tuhaflık fark eder. Figürlerin başı yandan görünür, ama gözü önden. Omuzları önden, bacakları yine yandan. Bu, gerçek bir insanın asla duramayacağı bir duruştur.

Ama Mısırlı sanatçı gördüğünü değil, bildiğini çiziyordu. Bir insanın her parçasını en tanınır, en eksiksiz haliyle göstermek istiyordu. Baş profilden daha belirgindir, göz önden daha anlaşılır. Amaç bir anı yakalamak değil, bir varlığı bütün olarak kayda geçirmekti.

Bu yaklaşımın en erken örneklerinden biri, MÖ 3100 dolaylarına tarihlenen Narmer Paleti'dir. Paletin üzerinde kral, düşmanını yere sermiş halde, diğer figürlerden çok daha büyük gösterilir. Bu "hiyerarşik ölçek", önemli olanın büyük çizildiği bir anlatım dilidir ve Mısır sanatında üç bin yıl boyunca kullanılacaktır.

Mısırlı sanatçılar, figürlerin oranlarını belirlemek için ızgara sistemleri kullandı. Bir insan bedeni belirli sayıda kareye bölünür, her parça bu kurala göre yerleştirilirdi. Bu sayede yüzyıllar boyunca şaşırtıcı bir tutarlılık korundu.

Mısır sanatı değişmez göründüğü için zaman zaman "katı" bulunur. Oysa bu katılık bir eksiklik değil, bir amaçtı: Sonsuzluk değişmemeliydi.`,
  },
  {
    id: "p17",
    pageNumber: 17,
    type: "text",
    content: `Mısırlılar için ölüm bir son değil, bir geçişti. İnsanın yaşam gücü anlamına gelen "ka", beden öldükten sonra da yaşamaya devam ederdi. Ama bunun için bir yere, bir bedene, bir imgeye ihtiyacı vardı. Mısır sanatının büyük bölümü bu nedenle mezarlar için yapıldı.

Gize'deki piramitler bu inancın en görkemli ifadesidir. MÖ 26. yüzyılda Firavun Khufu için inşa edilen Büyük Piramit, yaklaşık dört bin yıl boyunca insan eliyle yapılmış en yüksek yapı olarak kaldı. Hemen yanında, aslan gövdeli ve insan başlı Büyük Sfenks, kayadan oyularak biçimlendirildi.

Bu dönemin heykelleri de aynı sonsuzluk duygusunu taşır. Firavun Menkaure ile kraliçesini gösteren çift heykelde iki figür dimdik durur, sol ayakları hafifçe öndedir. Kraliçenin kolu kralın beline dolanmıştır. Hareket vardır ama telaş yoktur.

Louvre'daki "Oturan Katip" heykeli ise bambaşka bir canlılık taşır. Bağdaş kurmuş, dizlerinin üzerinde bir papirüs tutan bu adamın gözleri kristal ve taş kakmalarla yapılmıştır. Bakışı o kadar canlıdır ki, karşısında duran kişi kendini izleniyor hisseder.

Mısır sanatında kural ile canlılık bir arada yaşar. Sınırlar kesindir, ama o sınırların içinde hayat nefes alır.`,
  },
  {
    id: "p18",
    pageNumber: 18,
    type: "text",
    content: `Mısır sanatının üç bin yıllık sürekliliği bir kez ciddi biçimde sarsıldı. MÖ 14. yüzyılda Firavun Akhenaton, geleneksel tanrıları bir kenara bırakıp güneş kursu Aton'u tek tanrı olarak öne çıkardı. Yeni bir başkent kurdu ve bu kısa dönem, bugün başkentin bulunduğu yerin adıyla Amarna Dönemi olarak anılır.

Amarna sanatı alışılmış kuralları gevşetti. Akhenaton'un portrelerinde yüz uzar, çene sivrileşir, karın belirginleşir. Kraliyet ailesi ilk kez bu kadar samimi sahnelerde görülür: Çocuklarını kucağına alan, onları öpen bir firavun.

Bu dönemin en ünlü eseri, Kraliçe Nefertiti'nin boyalı büstüdür. 1912'de heykeltıraş Thutmose'un atölyesinde bulunan büst, bugün Berlin'deki Neues Museum'da sergilenir. Zarif boynu, ince yüz hatları ve kusursuz simetrisiyle antik dünyanın en çok tanınan yüzlerinden biridir.

Akhenaton'un ölümünden sonra eski düzene geri dönüldü. Onun ardından tahta çıkan genç firavunlardan biri Tutankamon'du. 1922'de Howard Carter tarafından neredeyse el değmemiş halde bulunan mezarı, Mısır sanatının zenginliğini dünyaya yeniden hatırlattı. Altın ve değerli taşlarla işlenmiş ölüm maskesi, bugün belki de Mısır'ın en ünlü simgesidir.`,
  },
  {
    id: "p19",
    pageNumber: 19,
    type: "text",
    content: `Yeni Krallık döneminin en güçlü firavunlarından II. Ramses, sanatı bir kez daha görkemin hizmetine verdi. Güney Mısır'daki Ebu Simbel'de kayaya oyulan tapınağın girişinde, firavunun dört dev oturan heykeli yer alır.

Bu tapınağın kendi hikâyesi de etkileyicidir. 1960'larda Asuan Barajı'nın yapımı sırasında tapınağın sular altında kalma tehlikesi doğdu. UNESCO öncülüğünde yürütülen uluslararası bir çalışmayla tapınak bloklar halinde kesildi ve daha yükseğe taşındı. Antik bir eser, modern dünyanın ortak çabasıyla kurtarıldı.

Mısır'ın ölüm sonrasına dair inancı, papirüslere yazılan "Ölüler Kitabı" ile de görselleşti. Bu metinlerdeki en bilinen sahnede, ölen kişinin kalbi bir terazide hakikatin simgesi olan bir tüyle tartılır. Kalp hafifse sonsuz yaşama kapı açılır.

Mısır'ın uzun sanat geleneğinin son halkalarından biri, Roma döneminde yapılan Fayum portreleridir. Mumyaların yüzüne yerleştirilen bu ahşap panolar, sıcak balmumuyla karıştırılmış boyalarla yapılmıştır. Gözlerimizin içine bakan bu yüzler, şaşırtıcı derecede bireysel ve canlıdır.

Mısır, sanata sonsuzluk fikrini, kuralın gücünü ve bir imgenin ölümden sonra bile bir insanı temsil edebileceği inancını bıraktı.`,
  },
  {
    id: "p20",
    pageNumber: 20,
    type: "chapter",
    chapterNumber: 4,
    title: "Ege'nin Renkleri",
    subtitle: "Kiklad, Minos ve Miken dünyası",
  },
  {
    id: "p21",
    pageNumber: 21,
    type: "text",
    title: "Ege'nin Renkleri",
    content: `Ege Denizi'nin ortasında, çember gibi dizilmiş adalardan oluşan Kiklad Adaları'nda, MÖ 3. binyılda olağanüstü sade heykeller yapıldı. Beyaz mermerden yontulmuş bu figürlerin çoğu, kollarını karnının üzerinde kavuşturmuş ayakta duran kadınlardır.

Yüzlerinde yalnızca bir burun belirgindir. Gözler, ağız, kulaklar yoktur ya da çok silik bir biçimde gösterilmiştir. Beden birkaç temel çizgiye, birkaç düzlemsel yüzeye indirgenmiştir.

Bugün bu heykeller bize saf, beyaz ve soyut görünür. Oysa yapılan araştırmalar, birçoğunun aslında boyalı olduğunu gösteriyor. Gözler, saçlar ve süslemeler renklerle işlenmişti. Bugün gördüğümüz beyazlık, zamanın bıraktığı bir izdir.

Yine de bu sadelik, yirminci yüzyılın modern heykeltıraşlarını derinden etkiledi. Binlerce yıl önce yapılmış bu küçük figürlerde, kendi aradıkları özü, gereksiz her şeyden arınmış biçimi buldular.

Kiklad figürlerinin neden yapıldığını kesin olarak bilmiyoruz. Çoğu mezarlarda bulundu. Belki koruyucu, belki tanrısal, belki de ölen kişinin bir temsili. Bildiğimiz şey, bu küçük heykellerin Ege'nin ilk büyük sanatsal sesi olduğudur.`,
  },
  {
    id: "p22",
    pageNumber: 22,
    type: "text",
    content: `Ege'nin güneyindeki Girit Adası'nda, MÖ 2. binyılda Minos uygarlığı adıyla anılan parlak bir kültür gelişti. Bu ad, efsanevi Kral Minos'tan gelir ve yirminci yüzyılın başında İngiliz arkeolog Arthur Evans tarafından verilmiştir.

Evans'ın 1900 yılında Knossos'ta başlattığı kazılar, karmaşık planlı, çok katlı ve sayısız odadan oluşan bir saray ortaya çıkardı. Pek çok kişi bu yapıda, Yunan mitolojisindeki Minotor'un labirentinin izini gördü.

Minos sanatının en belirgin özelliği hareket ve doğa sevgisidir. Sarayların duvarları, yaş sıva üzerine yapılan fresklerle süslenmişti. Bu fresklerin en ünlüsünde, gençler bir boğanın sırtı üzerinden takla atar. Figürler ince, esnek ve neredeyse havada uçar gibidir.

Seramik de aynı canlılığı taşır. Ahtapotların kollarını vazonun bütün yüzeyine yaydığı, deniz yosunlarının ve dalgaların kabın etrafında döndüğü örnekler, denizle iç içe yaşayan bir kültürün dünyasını yansıtır.

Knossos'ta bulunan, iki elinde yılan tutan küçük kadın figürinleri de bu dünyanın gizemli simgeleri arasındadır. Bu figürlerin bir tanrıçayı mı, yoksa bir rahibeyi mi temsil ettiği hâlâ tartışılır.`,
  },
  {
    id: "p23",
    pageNumber: 23,
    type: "text",
    content: `Girit'in kuzeyindeki Thera Adası, bugünkü adıyla Santorini, Ege sanatının en şaşırtıcı hazinelerinden birini sakladı. MÖ 2. binyılın ortalarında adada büyük bir volkanik patlama yaşandı. Akrotiri kenti kalın bir kül tabakasının altına gömüldü.

Bu felaket, ironik bir biçimde, kentin duvar resimlerini binlerce yıl boyunca korudu. 1967'de Yunan arkeolog Spyridon Marinatos'un başlattığı kazılar, renkleri hâlâ canlı freskleri gün ışığına çıkardı.

Akrotiri fresklerinin en bilinenlerinden biri "Bahar Freski"dir. Kırmızı zambakların arasında uçuşan kırlangıçlar, kayaların dalgalı hatları… Bu sahnede ne insan ne de tanrı vardır. Yalnızca doğanın kendisi, coşkulu bir renk ve hareket gösterisi içinde.

Başka bir freskte iki çocuk boks yapar. Bir diğerinde bir genç, elinde balıklarla yürür. Bu sahneler bize Ege insanının gündelik hayatından, ritüellerinden ve denizle olan bağından kesitler sunar.

Akrotiri, Ege'nin Pompeii'si olarak anılır. Her iki kent de bir yanardağın gölgesinde yok oldu ve her ikisi de bu yok oluş sayesinde bize ulaştı. Taşın hafızası bazen bir felaketin içinden konuşur.`,
  },
  {
    id: "p24",
    pageNumber: 24,
    type: "text",
    content: `Yunanistan anakarasında, MÖ 2. binyılın ikinci yarısında Miken uygarlığı yükseldi. Minos dünyasının zarafetini devralan Mikenliler, ona sert ve savaşçı bir karakter kattı.

Miken kentlerini çevreleyen duvarlar o kadar büyük taşlardan yapılmıştı ki, sonraki çağlarda insanlar bunları ancak efsanevi tek gözlü devlerin, Kikloplar'ın yapabileceğine inandı. Bu yüzden bugün bu tür duvarlara "kiklopik" denir.

Kentin ana girişi olan Aslanlı Kapı, Avrupa'nın bilinen en eski anıtsal heykellerinden biridir. Kapının üzerindeki üçgen taş levhada, bir sütunun iki yanında karşılıklı duran iki aslan yer alır. Bu düzen, gücü ve korumayı aynı anda ifade eder.

1876'da Alman Heinrich Schliemann, Miken'deki mezarlarda altın bir ölüm maskesi buldu. Homeros'un destanlarına tutkuyla bağlı olan Schliemann, bunun Truva Savaşı'nın efsanevi kralı Agamemnon'a ait olduğunu düşündü. Sonraki araştırmalar maskenin Agamemnon'un yaşadığı varsayılan dönemden daha eski olduğunu gösterdi. Ama ad kaldı.

MÖ 1200 dolaylarında Miken dünyası çöktü. Ege uzun bir sessizlik dönemine girdi. Bu sessizliğin ardından ise Batı sanatının en etkili seslerinden biri doğacaktı: Yunan sanatı.`,
  },
  {
    id: "p25",
    pageNumber: 25,
    type: "chapter",
    chapterNumber: 5,
    title: "İnsanın Ölçüsü",
    subtitle: "Arkaik ve Klasik Yunan'da beden ve denge",
  },
  {
    id: "p26",
    pageNumber: 26,
    type: "text",
    title: "İnsanın Ölçüsü",
    content: `Miken dünyasının çöküşünden sonra Yunanistan'da sanat yeniden, adeta sıfırdan başladı. MÖ 8. yüzyılda yapılan büyük seramik kaplar bu yeni başlangıcın ilk işaretleriydi. Bu döneme, kapların yüzeyini kaplayan düzenli desenler nedeniyle "Geometrik Dönem" denir.

Atina'daki Dipylon mezarlığında bulunan dev vazolar, mezar işareti olarak kullanılıyordu. Üzerlerinde, ölünün yatağının etrafında yas tutan insanlar gösterilir. Figürler üçgen gövdeli, çubuk kollu, son derece şematiktir. Ama bu basit çizgilerde derin bir keder hissedilir.

MÖ 7. ve 6. yüzyıllarda, Arkaik Dönem olarak adlandırılan zamanda, Yunan heykeli büyük bir dönüşüm geçirdi. Mısır'la kurulan temaslar, taştan insan boyunda heykeller yapma fikrini getirdi.

Bu dönemin en karakteristik heykelleri "kouros" adı verilen çıplak genç erkek figürleridir. Dimdik dururlar, sol ayakları hafifçe öndedir, kolları iki yanlarındadır. Kadın karşılıkları olan "kore" heykelleri ise giyimlidir.

Bu figürlerin yüzünde çoğu zaman hafif, gizemli bir tebessüm vardır. "Arkaik gülümseme" denen bu ifade, heykele canlılık katmanın bir yoluydu. Yunan sanatçısı, taşa hayat vermenin peşindeydi.`,
  },
  {
    id: "p27",
    pageNumber: 27,
    type: "text",
    content: `Arkaik Dönem'de Yunan seramiği de altın çağını yaşadı. Atina'daki atölyelerde üretilen kaplar, Akdeniz'in her yerine taşındı.

Önce "siyah figür" tekniği gelişti. Bu teknikte figürler, kırmızımsı kil zemin üzerine siyah bir parlak astarla çizilir, ayrıntılar ise bir uçla kazınarak verilirdi. Bu tekniğin en büyük ustalarından biri Eksekias'tır. Onun bir amforasında, Truva Savaşı'nın iki kahramanı Akhilleus ve Aias, savaşın ortasında bir masa başında zar oynar. Gerilim, iki kahramanın birbirine eğilmiş başlarında yoğunlaşır.

MÖ 6. yüzyılın sonlarına doğru Atina'da bir tersine çevirme yaşandı: "Kırmızı figür" tekniği. Bu kez zemin siyaha boyanıyor, figürler kilin kendi renginde bırakılıyordu. Ayrıntılar artık kazınmak yerine fırçayla çiziliyordu. Bu, sanatçılara çok daha fazla özgürlük tanıdı. Kas yapıları, kumaş kıvrımları, yüz ifadeleri daha incelikli gösterilebiliyordu.

Bu kaplar bize yalnızca mitolojik hikâyeleri değil, Yunanlıların gündelik hayatını da anlatır: spor yapan gençler, şarap içilen sofralar, çalışan kadınlar, okula giden çocuklar.

Pek çok vazo ressamı eserlerine adını yazdı. Sanatçı, artık isimsiz bir zanaatkâr değil, kendini tanıtan bir birey olmaya başlamıştı.`,
  },
  {
    id: "p28",
    pageNumber: 28,
    type: "text",
    content: `MÖ 5. yüzyılın başlarında Yunan heykelinde sessiz ama büyük bir devrim oldu. Atina Akropolisi'nde bulunan ve "Kritios Oğlanı" diye anılan küçük bir mermer heykel bu değişimin ilk işaretlerinden biridir.

Bu genç figürün ağırlığı tek bir bacağına verilmiştir. Diğer bacağı gevşektir, kalçası hafifçe eğilir, omuzları buna karşılık verir. Bu duruşa İtalyanca bir terimle "kontrapposto" denir. Heykel artık dimdik durmuyor; dinleniyor, nefes alıyor.

Klasik Dönem'in en büyük heykeltıraşlarından Poliklitos, ideal insan bedeninin oranlarını anlatan bir kitap yazdı. "Kanon" adlı bu metin kayboldu, ama onun ilkelerini yansıttığı düşünülen "Mızrak Taşıyan" heykeli Roma kopyaları sayesinde bize ulaştı.

Yunan heykellerinin büyük bölümü aslında bronzdan yapılmıştı. Ne yazık ki bronz değerli bir metaldi ve sonraki yüzyıllarda heykellerin çoğu eritildi. Bugün bildiğimiz pek çok Yunan heykelini, Romalıların mermerden yaptığı kopyalardan tanırız. Myron'un ünlü "Disk Atan" heykeli de bunlardan biridir.

Denizden çıkarılan birkaç orijinal bronz ise bu kayıp mirasın ne kadar etkileyici olduğunu gösterir. Delfi'deki Arabacı ve Artemision Burnu açıklarında bulunan tanrı heykeli, bu nadir örneklerin en ünlüleridir.`,
  },
  {
    id: "p29",
    pageNumber: 29,
    type: "text",
    content: `Klasik Yunan sanatının zirvesi, Atina Akropolisi'nin tepesindeki Parthenon'dur. MÖ 447 ile 432 yılları arasında, tanrıça Athena için inşa edilen bu tapınak, mimarlar İktinos ve Kallikrates tarafından tasarlandı. Heykel programını ise Phidias yönetti.

Parthenon ilk bakışta kusursuz düz çizgilerden oluşuyor gibi görünür. Oysa yapıda neredeyse hiç düz çizgi yoktur. Zemin hafifçe kubbeleşir, sütunlar ortalarında hafifçe şişer ve hafifçe içe eğilir. Bu ince düzeltmeler, insan gözünün yanılgılarını dengelemek için yapılmıştı. Yapı, düz görünsün diye eğri inşa edilmişti.

Tapınağın içinde, Phidias'ın yaptığı, altın ve fildişiyle kaplı dev bir Athena heykeli duruyordu. Bu heykel bugün kayıptır. Dış duvarları çevreleyen friz ise Atina halkının tanrıçaya yaptığı büyük tören alayını anlatır. Atlar, müzisyenler, sunu taşıyanlar… Tanrılarla insanlar aynı taşın üzerinde buluşur.

MÖ 4. yüzyılda heykel daha yumuşak ve daha insani bir hale geldi. Praksiteles'in Knidos'taki Afrodit heykeli, anıtsal ölçekte yapılmış ilk çıplak kadın heykeli olarak bilinir. Lysippos ise figürlerin başlarını küçültüp bedenlerini inceltti.

Yunan sanatı, insanı sanatın ölçüsü yaptı. Tanrılar bile artık insan güzelliğinin en yüce haliyle gösteriliyordu.`,
  },
  {
    id: "p30",
    pageNumber: 30,
    type: "chapter",
    chapterNumber: 6,
    title: "Mermerin Çığlığı",
    subtitle: "Helenistik sanatta duygu ve hareket",
  },
  {
    id: "p31",
    pageNumber: 31,
    type: "text",
    title: "Mermerin Çığlığı",
    content: `MÖ 323'te Büyük İskender'in ölümü, antik dünyanın haritasını değiştirdi. İskender'in fethettiği geniş topraklar, komutanları arasında paylaşıldı. Mısır'dan Anadolu'ya, Mezopotamya'dan Hindistan sınırlarına kadar uzanan bu dünyada Yunan kültürü yerel kültürlerle karıştı.

Bu döneme Helenistik Dönem denir. MÖ 31'deki Aktium Savaşı'yla, yani Roma'nın Doğu Akdeniz'e kesin olarak hâkim olmasıyla sona erdiği kabul edilir.

Helenistik dünyanın yeni sanat merkezleri artık Atina değil, İskenderiye, Bergama, Rodos ve Antakya gibi kentlerdi. Bu kentlerde sanat, Klasik Dönem'in sakin dengesinden uzaklaştı.

Klasik heykeller çoğunlukla genç, güzel ve duygularını belli etmeyen figürlerdi. Helenistik sanatçılar ise insanın bütün hallerini göstermek istedi: yaşlılığı, yorgunluğu, acıyı, sarhoşluğu, çocukluğu.

Roma'da bulunan "Dinlenen Boksör" adlı bronz heykel bu yeni bakışın çarpıcı bir örneğidir. Maçtan yeni çıkmış bir boksör oturmuş, başını omzunun üzerinden çevirmiştir. Yüzünde yara izleri, kırık bir burun, şişmiş kulaklar vardır. Bu bir kahraman değil, yorgun bir insandır.`,
  },
  {
    id: "p32",
    pageNumber: 32,
    type: "text",
    content: `Helenistik sanatın en görkemli merkezlerinden biri, bugün İzmir'in Bergama ilçesinde bulunan antik Pergamon kentiydi. Attalos hanedanının yönettiği bu kent, kendini yeni bir Atina olarak görüyordu.

Kentin akropolisinde inşa edilen büyük Zeus Sunağı, MÖ 2. yüzyılın ilk yarısına tarihlenir. Sunağın kaidesini çevreleyen dev frizde, tanrıların devlerle savaşı anlatılır.

Bu frizde her şey hareket halindedir. Bedenler kıvrılır, kaslar gerilir, yüzler acıyla buruşur. Yenilen devlerin ızdırabı, kazanan tanrıların zaferi kadar güçlü bir biçimde gösterilir. Figürler neredeyse taşın içinden fırlayıp izleyicinin üzerine taşacak gibidir.

19. yüzyılın sonlarında Alman mühendis Carl Humann'ın kazılarıyla gün ışığına çıkan sunak, Berlin'e götürüldü ve bugün oradaki Pergamon Müzesi'nde sergilenmektedir.

Bergama krallarının Galatlara karşı kazandıkları zaferleri anlatan bronz heykeller de bu dönemin önemli eserleri arasındaydı. Bunların Roma kopyalarından biri olan "Ölmekte Olan Galat", yaralı bir savaşçının son anlarını gösterir. Düşmanın bile onurlu bir acıyla tasvir edilmesi, Helenistik sanatın insana bakışındaki derinliği ortaya koyar.`,
  },
  {
    id: "p33",
    pageNumber: 33,
    type: "text",
    content: `Helenistik heykelin en etkileyici eserlerinden biri, Louvre Müzesi'nin büyük merdiveninin tepesinde duran Semadirek Nike'sidir. Zafer tanrıçası Nike, bir geminin pruvasına yeni konmuş gibi gösterilir.

Heykelin başı ve kolları kayıptır. Ama bu eksiklik onun gücünü azaltmaz. Rüzgâr, tanrıçanın elbisesini bedenine yapıştırır, kumaş kıvrımları arkaya doğru savrulur. Mermer, ağır bir taş olmaktan çıkıp rüzgârın kendisine dönüşür.

1863'te Ege'deki Semadirek Adası'nda bulunan bu heykel, deniz zaferini anmak için yapılmıştı. Hem izleyiciyi hem de çevresindeki boşluğu kucaklayan dinamik bir eserdir.

Aynı müzede sergilenen bir başka Helenistik başyapıt, 1820'de Ege'deki Milos Adası'nda bulunan ve "Milo Venüsü" olarak bilinen Afrodit heykelidir. Kolları kayıp olan bu heykel, belki de bu eksiklik nedeniyle, yüzyıllardır hayal gücünü kışkırtır. Kolları ne yapıyordu? Elinde bir elma mı, bir kalkan mı, bir ayna mı tutuyordu?

Helenistik sanat, izleyiciyi sadece seyirci olarak bırakmaz. Onu sahnenin içine çeker, duygulara ortak eder.`,
  },
  {
    id: "p34",
    pageNumber: 34,
    type: "text",
    content: `1506 yılında Roma'da bir bağda yapılan kazıda, olağanüstü bir mermer heykel grubu bulundu: Laokoon ve oğulları. Truva'lı rahip Laokoon ve iki oğlu, tanrıların gönderdiği deniz yılanları tarafından boğulmaktadır.

Romalı yazar Plinius, bu eserin Rodoslu üç heykeltıraşın elinden çıktığını yazmıştı. Heykel bulunduğunda büyük bir heyecan yarattı. Anlatılana göre genç Michelangelo da onu görmeye gidenler arasındaydı. Laokoon'un kıvranan bedeni ve acıyla yukarı bakan yüzü, Rönesans ve Barok sanatçılarını derinden etkileyecekti.

Helenistik dönemin Anadolu'yla bağlantılı bir başka başyapıtı ise İstanbul'dadır. 1887'de Osman Hamdi Bey'in Sayda'da yaptığı kazılarda bulunan İskender Lahdi, İstanbul Arkeoloji Müzeleri'nin en değerli eserleri arasındadır.

Lahdin yüzlerinde İskender'in savaş ve av sahneleri anlatılır. Bu eserin özel bir önemi daha vardır: Üzerinde orijinal boyaların izleri hâlâ görülebilir. Antik heykellerin aslında ne kadar renkli olduğunu anlamak için bu lahit eşsiz bir kanıttır.

Helenistik sanat, mermere çığlık attırdı. Duyguyu, hareketi ve dramı taşa işledi. Bu miras, yüzyıllar sonra Avrupa'da yeniden canlanacaktı.`,
  },
  {
    id: "p35",
    pageNumber: 35,
    type: "chapter",
    chapterNumber: 7,
    title: "Anadolu'nun Taşları",
    subtitle: "Hititlerden Kommagene'ye bir toprak, bin iz",
  },
  {
    id: "p36",
    pageNumber: 36,
    type: "text",
    title: "Anadolu'nun Taşları",
    content: `Anadolu, antik dünyanın en kalabalık kavşaklarından biriydi. Doğu ile Batı, Mezopotamya ile Ege, Karadeniz ile Akdeniz burada buluştu. Bu buluşmalar, toprağın her katmanında farklı bir sanat dili bıraktı.

Çorum yakınlarındaki Alacahöyük'te bulunan, MÖ 3. binyıla tarihlenen bronz eserler bu mirasın erken örnekleridir. Geyik ve boğa figürleri ile ışınsal biçimli "güneş kursu" adı verilen törensel nesneler, bugün Ankara'daki Anadolu Medeniyetleri Müzesi'nde sergilenir.

MÖ 2. binyılda Orta Anadolu'da güçlü bir imparatorluk kuran Hititler, başkentleri Hattuşa'yı, bugünkü Çorum'un Boğazkale ilçesinde kurdular. Kentin surlarındaki Aslanlı Kapı, taştan yontulmuş iki aslanla korunuyordu. Kral Kapısı'nda ise savaşçı bir tanrı figürü kabartma olarak işlenmişti.

Hattuşa'nın hemen yakınındaki Yazılıkaya, doğal kaya duvarlarından oluşan bir açık hava tapınağıdır. Kayaların yüzeyine işlenen kabartmalarda, tanrılar ve tanrıçalar uzun bir alay halinde birbirine doğru yürür. Bir köşede ise on iki tanrı aynı adımla ilerler.

Hitit sanatı, gücü ve inancı doğrudan kayanın kendisine işledi. Sanat burada bir yapının süsü değil, manzaranın bir parçasıdır.`,
  },
  {
    id: "p37",
    pageNumber: 37,
    type: "text",
    content: `Hitit İmparatorluğu'nun yıkılmasından sonra Orta Anadolu'da Frigler güçlendi. Başkentleri Gordion, bugünkü Ankara'nın Polatlı ilçesi yakınlarındaydı.

Gordion'da bulunan, MÖ 8. yüzyıla tarihlenen çakıl taşı mozaik, bilinen en eski desenli mozaikler arasında yer alır. Kırmızı, beyaz ve koyu renkli çakıl taşlarıyla oluşturulmuş geometrik desenler, mozaik sanatının Anadolu'daki köklerini gösterir.

Kentin yakınındaki büyük tümülüs, yani toprak yığması mezar tepesi, efsanevi Kral Midas'la ilişkilendirilir. Tümülüsün içinde ahşaptan yapılmış bir mezar odası, binlerce yıl boyunca şaşırtıcı derecede iyi korunmuştu.

Eskişehir'deki Midas Şehri'nde ise kayaya oyulmuş dev bir anıt cephe yer alır. "Midas Anıtı" olarak bilinen bu cephe, geometrik desenlerle bezenmiştir ve tıpkı Yazılıkaya'da olduğu gibi sanatın kayanın kendisinde yaşadığını gösterir.

Batı Anadolu'da ise Lidyalılar yükseldi. Başkentleri Sardes'ti. Lidyalılar, MÖ 7. yüzyılda ilk sikkeleri bastılar. Altın ve gümüş alaşımından yapılan bu küçük paraların üzerinde aslan başları vardı. Bir avuç içine sığan bu metal parçaları, aynı zamanda minyatür birer sanat eseriydi.`,
  },
  {
    id: "p38",
    pageNumber: 38,
    type: "text",
    content: `Anadolu'nun Ege kıyıları, antik çağda İonya olarak bilinirdi. Efes, Milet, Priene gibi kentler burada yükseldi. Yunan mimarisinin en zarif düzenlerinden biri olan İon düzeni, adını bu bölgeden alır. İnce, uzun sütunlar ve kıvrımlı, salyangoz biçimli başlıklar bu düzenin belirgin özellikleridir.

Efes'teki Artemis Tapınağı, antik dünyanın yedi harikasından biri olarak kabul ediliyordu. Ondan bugün yalnızca tek bir sütun ayakta kalmıştır. Milet yakınlarındaki Didyma Apollon Tapınağı ise kalıntılarıyla hâlâ büyüleyici bir görkem sunar.

Yedi harikadan bir diğeri de Anadolu'daydı. Bugünkü Bodrum'da, antik Halikarnassos'ta, Karya Kralı Mausolos için MÖ 4. yüzyılda dev bir anıt mezar inşa edildi. Döneminin en ünlü heykeltıraşları bu yapının süslemesinde çalıştı. Bu yapı o kadar ünlü oldu ki, kralın adı "anıtsal mezar" anlamına gelen bir kelimeye dönüştü: mozole.

Güneybatı Anadolu'da Likya kentleri de kayaya oyulmuş mezar cepheleri ve anıt mezarlarıyla kendine özgü bir sanat dili geliştirdi.

Roma döneminde ise Karya'daki Afrodisias, kendi heykel okuluyla ünlendi. Buradaki atölyelerde yetişen heykeltıraşların eserleri, Akdeniz'in farklı kentlerine kadar ulaştı.`,
  },
  {
    id: "p39",
    pageNumber: 39,
    type: "text",
    content: `Anadolu'nun antik sanatının en çarpıcı manzaralarından biri, Adıyaman'daki Nemrut Dağı'nın zirvesindedir. MÖ 1. yüzyılda Kommagene Kralı I. Antiokhos, burada kendisi için bir anıt mezar ve kutsal alan yaptırdı.

Zirvenin terasları üzerinde tanrıların ve kralın dev heykelleri sıralanır. Zamanla yıkılarak yere düşen dev başlar, bugün gün doğumunda ve gün batımında ziyaretçileri karşılar. Bu heykellerde Yunan ve Pers sanat gelenekleri bir arada yaşar. Tanrıların adları bile iki kültürü birleştirir.

Anadolu'nun bir başka hazinesi de Gaziantep'teki Zeugma antik kentinden çıkarılan mozaiklerdir. Fırat kıyısındaki kentin bir bölümü, baraj suları altında kalmadan önce kurtarma kazılarıyla gün ışığına çıkarıldı.

Bu mozaiklerin en ünlüsü, "Çingene Kızı" adıyla tanınan bir yüzdür. Gözleri izleyiciyi her açıdan takip ediyormuş gibi görünen bu portre, bugün Gaziantep'teki Zeugma Mozaik Müzesi'nin simgesidir.

Anadolu'nun taşları tek bir kültürün değil, pek çok kültürün hafızasını taşır. Hitit kabartmaları, Frig mozaikleri, İon sütunları ve Kommagene'nin dev başları aynı toprağın farklı sesleridir. Bu sesler bir araya geldiğinde, antik dünyanın en zengin korolarından biri ortaya çıkar.`,
  },
  {
    id: "p40",
    pageNumber: 40,
    type: "chapter",
    chapterNumber: 8,
    title: "İmparatorluğun Yüzü",
    subtitle: "Roma sanatında portre, mimari ve gündelik hayat",
  },
  {
    id: "p41",
    pageNumber: 41,
    type: "text",
    title: "İmparatorluğun Yüzü",
    content: `Roma sanatını anlamak için önce Roma'dan önce İtalya'da yaşayan Etrüsklere bakmak gerekir. Etrüskler, Orta İtalya'da gelişmiş bir kültür kurmuş, Romalılara mimariden dine kadar pek çok şey bırakmıştı.

Etrüsk sanatının en sevimli örneklerinden biri, Roma'daki Villa Giulia Müzesi'nde sergilenen "Eşler Lahdi"dir. Pişmiş topraktan yapılmış bu lahdin kapağında bir karı koca, bir ziyafet sedirine uzanmış halde gösterilir. Yüzlerinde hafif bir tebessüm, el hareketlerinde bir sohbetin canlılığı vardır. Ölüm, bir ayrılık değil, sonsuz bir sofra gibidir.

Roma Cumhuriyeti döneminde ise portre sanatı bambaşka bir yöne gitti. Yaşlı Romalı devlet adamlarının portrelerinde kırışıklıklar, çökmüş yanaklar, kel başlar özenle gösterildi. Bu sert gerçekçiliğe "verizm" denir.

Bu gerçekçiliğin ardında bir değer yargısı vardı. Yaşlılık, deneyimin, ciddiyetin ve devlete adanmış bir hayatın işaretiydi. Kırışık bir yüz, erdemli bir hayatın kanıtı sayılıyordu.

Romalı aileler atalarının yüz maskelerini evlerinde saklar, cenaze törenlerinde taşırdı. Portre, Roma'da bir aile hafızası, bir soy ağacı ve bir onur meselesiydi.`,
  },
  {
    id: "p42",
    pageNumber: 42,
    type: "text",
    content: `Roma'nın ilk imparatoru Augustus, sanatı bir yönetim aracı olarak ustalıkla kullandı. Onun portreleri, Cumhuriyet dönemindeki kırışık yüzlerden çok farklıdır.

Prima Porta'da bulunan Augustus heykeli, imparatoru genç, güçlü ve idealize edilmiş bir figür olarak gösterir. Duruşu, Yunan heykeltıraş Poliklitos'un "Mızrak Taşıyan"ını hatırlatır. Augustus yaşlandıkça portreleri yaşlanmadı. İmparatorun yüzü zamanın dışında tutuldu.

Augustus döneminin bir başka önemli eseri, Roma'da barışı kutlamak için yaptırılan "Barış Sunağı"dır. Sunağın duvarlarında, imparatorluk ailesinin üyeleri bir tören alayı içinde yürür. Bu alayın içinde çocuklar da vardır. Biri annesinin eteğine tutunur, biri başını çevirip bakar. Resmi bir sahnede beklenmedik bir sıcaklık.

İmparatorların yüzleri yalnızca heykellerde değil, sikkelerde de imparatorluğun her köşesine ulaştı. Bir tüccar ya da asker, cebindeki paraya baktığında imparatorunun yüzünü görürdü.

Roma'daki Capitolino Müzeleri'nde bulunan Marcus Aurelius'un bronz atlı heykeli ise antik çağdan günümüze ulaşan bu türdeki tek büyük örnektir. Orta Çağ'da Hristiyan imparator Konstantin'e ait olduğu sanıldığı için eritilmekten kurtulduğu düşünülür.`,
  },
  {
    id: "p43",
    pageNumber: 43,
    type: "text",
    content: `Roma'nın sanata en büyük katkılarından biri mimarlıktır. Romalılar beton kullanmayı ustalıkla geliştirdi. Bu malzeme, kemerler, tonozlar ve kubbeler gibi daha önce bu ölçekte görülmemiş yapıların inşasını mümkün kıldı.

MS 1. yüzyılın sonlarında tamamlanan Kolezyum, binlerce seyirciyi alabilen dev bir amfi tiyatroydu. Kemerli katları, merdivenleri ve koridorlarıyla, kalabalıkların hızla girip çıkabileceği şekilde tasarlanmıştı. Bugün bile stadyum mimarisinin temel ilkeleri ona çok şey borçludur.

Roma mimarisinin başyapıtı ise Pantheon'dur. İmparator Hadrianus döneminde yeniden inşa edilen bu tapınağın kubbesi, yaklaşık kırk üç metre çapındadır. Kubbenin tepesinde, gökyüzüne açılan yuvarlak bir göz vardır. Bu açıklıktan giren ışık, gün boyunca içeride yavaşça dolaşır.

Pantheon'un kubbesi, yaklaşık iki bin yıl sonra bile dünyanın en büyük donatısız beton kubbesi olma özelliğini korur.

İmparator Trajan'ın zaferlerini anlatan Trajan Sütunu ise bambaşka bir anlatım biçimi sunar. Sütunun çevresine sarmal biçimde dolanan kabartma bant, uzun bir savaşı adım adım anlatır. Taştan yapılmış bir film şeridi gibidir.`,
  },
  {
    id: "p44",
    pageNumber: 44,
    type: "text",
    content: `MS 79 yılında Vezüv Yanardağı patladı. Pompeii ve Herculaneum kentleri kül ve lav altında kaldı. Tıpkı Akrotiri'de olduğu gibi, bu felaket de bir zamanın fotoğrafını dondurdu.

Pompeii'nin evlerinin duvarları, renkli fresklerle kaplıydı. Bazı freskler duvarı mermer kaplama gibi gösterir, bazıları duvarın ötesine açılan pencereler, bahçeler ve manzaralar yaratır. Kentin dışındaki "Gizemler Villası"nda, kırmızı bir zemin üzerinde gizemli bir ritüeli anlatan büyük bir fresk dizisi yer alır.

Pompeii'deki Faun Evi'nin zemininde bulunan büyük mozaik ise antik dünyanın en etkileyici savaş sahnelerinden biridir. Büyük İskender'in Pers Kralı Darius'la savaşını anlatan bu mozaik, kayıp bir Helenistik resmin kopyası olduğu düşünülür. Bugün Napoli'deki Ulusal Arkeoloji Müzesi'nde sergilenmektedir.

Roma'nın son dönemlerinde sanat yeniden değişti. İmparator Konstantin'in dev mermer başı, iri gözleri ve sabit bakışıyla artık bir insanı değil, bir gücü, bir fikri temsil eder. Gerçekçilik yerini simgeye bıraktı.

Bu değişim, antik dünyanın sonunu ve yeni bir sanat anlayışının, Bizans ve Orta Çağ sanatının başlangıcını haber veriyordu.`,
  },
  {
    id: "p45",
    pageNumber: 45,
    type: "chapter",
    chapterNumber: 9,
    title: "Taşın Hafızası",
    subtitle: "Antik mirasın bugüne uzanan izleri",
  },
  {
    id: "p46",
    pageNumber: 46,
    type: "text",
    title: "Taşın Hafızası",
    content: `Antik dünya sona erdi, ama eserleri ortadan kaybolmadı. Orta Çağ boyunca pek çok antik sütun, heykel ve taş blok yeni yapılarda yeniden kullanıldı. Kiliselerin duvarlarında, kale surlarında, çeşmelerde antik taşlar ikinci bir hayat yaşadı.

15. yüzyılda İtalya'da antik dünyaya duyulan ilgi büyük bir tutkuya dönüştü. Sanatçılar, mimarlar ve düşünürler Roma'nın kalıntıları arasında dolaşıp ölçümler yaptı, çizimler aldı. Antik heykeller toplanmaya, koleksiyonlar oluşturulmaya başlandı.

1506'da Laokoon heykel grubunun bulunması, bu ilgiyi doruğa çıkardı. Vatikan'da sergilenen Belvedere Apollonu ve kaslı gövdesiyle ünlü Belvedere Torsosu, Rönesans sanatçılarının hayranlıkla incelediği eserler arasındaydı.

Romalı mimar Vitruvius'un mimarlık üzerine yazdığı kitap da yeniden keşfedildi. Vitruvius, ideal insan bedeninin oranlarının hem bir daire hem de bir kare içine yerleştirilebileceğini yazmıştı. Leonardo da Vinci, bu fikri ünlü "Vitruvius Adamı" çiziminde görselleştirdi.

Böylece antik sanat, yeni bir dönemin, Rönesans'ın temel taşlarından biri oldu. Taş, sustuğu yerden yeniden konuşmaya başladı.`,
  },
  {
    id: "p47",
    pageNumber: 47,
    type: "text",
    content: `18. yüzyılda Herculaneum ve Pompeii'de başlayan düzenli kazılar, antik dünyayı Avrupa'nın gündemine bir kez daha taşıdı. Kül altından çıkan evler, freskler ve gündelik eşyalar, antik insanların hayatını ilk kez bu kadar yakından gösteriyordu.

Aynı yüzyılda Alman sanat tarihçisi Johann Joachim Winckelmann, antik sanatı tarihsel bir gelişim içinde inceleyen ilk büyük eserlerden birini yazdı. Winckelmann, Yunan sanatının özünü "soylu bir sadelik ve sakin bir büyüklük" olarak tanımladı. Bu sözler, bir kuşak sanatçı için bir ilke haline geldi.

Bu ilgi, Neoklasisizm adı verilen bir sanat akımını doğurdu. Fransız ressam Jacques-Louis David, antik tarih ve mitolojiden aldığı konularla erdemi ve fedakârlığı anlatan tablolar yaptı. İtalyan heykeltıraş Antonio Canova, beyaz mermerden yaptığı zarif figürlerle antik heykelin ruhunu yeniden canlandırmaya çalıştı.

Avrupa'nın varlıklı gençleri, eğitimlerinin bir parçası olarak İtalya ve Akdeniz'e uzun yolculuklara çıkıyordu. Bu yolculuklara "Grand Tour" denirdi. Antik kalıntılar, bu yolculukların en önemli durağıydı.

Antik dünya artık yalnızca geçmiş değildi. Bir model, bir ideal, bir ölçüydü.`,
  },
  {
    id: "p48",
    pageNumber: 48,
    type: "text",
    content: `Neoklasik sanatçılar antik heykelleri beyaz, saf ve renksiz olarak hayal ettiler. Bu imge, yüzyıllar boyunca "klasik güzellik" fikrinin ayrılmaz bir parçası haline geldi.

Oysa gerçek farklıydı. Antik heykellerin ve tapınakların büyük bölümü boyalıydı. Gözler, dudaklar, saçlar, elbiseler ve süslemeler canlı renklerle işlenmişti. Zaman, güneş, yağmur ve toprak bu renklerin çoğunu sildi. Geriye beyaz mermer kaldı ve biz bu beyazlığı antik sanatın kendisi sandık.

Modern araştırmalar, ultraviyole ışık ve başka bilimsel yöntemlerle heykellerin yüzeyindeki boya izlerini incelemeye başladı. Alman arkeolog Vinzenz Brinkmann ve ekibinin hazırladığı sergiler, antik heykellerin renkli kopyalarını yeniden üretti. Pek çok izleyici, bu canlı renkli heykeller karşısında şaşkınlığını gizleyemedi.

İstanbul Arkeoloji Müzeleri'ndeki İskender Lahdi, bu konuda en güçlü kanıtlardan biridir. Lahdin yüzeyinde mor, kırmızı, sarı ve mavi tonların izleri hâlâ görülebilir.

Bu keşif bize önemli bir şey hatırlatır: Geçmişe bakarken çoğu zaman kendi beklentilerimizi görürüz. Taşın hafızasını doğru okumak, önce kendi varsayımlarımızı sorgulamaktan geçer.`,
  },
  {
    id: "p49",
    pageNumber: 49,
    type: "text",
    content: `Bugün antik dünyanın izlerini yalnızca müzelerde değil, gündelik hayatın içinde de görürüz. Dünyanın pek çok kentindeki resmi binaların sütunlu cepheleri, üçgen alınlıkları ve kubbeleri Yunan ve Roma mimarisinin doğrudan mirasıdır.

Heykel, resim ve tasarımda oran, denge ve uyum üzerine yapılan pek çok tartışma, kökenini antik sanatçıların ve düşünürlerin sorularına dayandırır. Hikâye anlatmanın, iktidarı görünür kılmanın, ölüme karşı bir iz bırakmanın yolları hâlâ o ilk denemelerin yankısını taşır.

Mağara duvarındaki bizon ile bir müzede duran mermer tanrıça arasında binlerce yıl vardır. Ama ikisi de aynı isteğin ürünüdür: Görüneni kalıcı kılmak, geçip gideni durdurmak, bir anlamı taşa emanet etmek.

Antik sanat bize kesin cevaplar bırakmadı. Pek çok eserin neden yapıldığını, kim tarafından yapıldığını, nasıl kullanıldığını hâlâ bilmiyoruz. Ama sorular bıraktı. Ve belki de en değerli miras budur.

Taş konuşmaz, ama hatırlar. Kırık bir burunda, silinmiş bir boyada, kayıp bir kolda geçmişin sesi saklıdır. O sesi duymak için tek yapmamız gereken, durmak ve gerçekten bakmaktır.`,
  },
  {
    id: "p50",
    pageNumber: 50,
    type: "text",
    title: "Son Söz",
    content: `Bu kitapta mağara duvarlarından Roma'nın kubbelerine uzanan uzun bir yol yürüdük. Kilin, taşın, bronzun ve boyanın dilini dinlemeye çalıştık.

Her dönem kendi sorusunu sordu. Mağara ressamı geçip giden anı tutmak istedi. Mezopotamya hikâye anlatmayı, Mısır sonsuzluğu, Ege doğanın coşkusunu, Yunan insanın ölçüsünü, Helenistik dünya duygunun derinliğini, Anadolu kültürlerin buluşmasını, Roma ise bir imparatorluğun yüzünü aradı.

Bu sorular, antik dünyanın sona ermesiyle kaybolmadı. Yüzyıllar sonra yeni bir neslin gözünde yeniden canlandı.

Bir sonraki kitabımız "Işığın Yeniden Doğuşu", tam da o anı anlatıyor: Antik dünyanın unutulmuş seslerinin yeniden duyulduğu, sanatın yeniden doğduğu Rönesans'ı.

Taşın hafızası, yeni ellerde yeniden şekillenecek.`,
  },
];

export const TOTAL_PAGES = BOOK_PAGES.length; // 51
