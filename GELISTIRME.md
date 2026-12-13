# İstanbul · Yedi Lanet — Fener 0.1

12 Aralık 2026 | Bağımsız çalışma | Birinci aşama açık

## Oynama

Fener.html dosyasını indirip WebGL 2 destekli tarayıcıda aç. Ağ, hesap veya sunucu gerekmez. W ile düz ilerle, kavşağı geç ve kıyıya ulaş. Solda ve sağda iskeleler var. WASD ile yürü, Shift ile koş, sürükleyerek bak ve tekerlekle yaklaş. M haritayı, P ölçümleri açar. Telefonda soldaki yön düğmesini ve sağda sürüklemeyi kullan. Koş düğmesini basılı tut. Dişliden çözünürlük profili, yağmur, kamera, performans ve başlangıca dönüş ayarlanır.

## Uygulananlar

- Three.js WebGL 2 ve bağımsız HTML derlemesi. Dört yapay zekâ yüzey dokusu ile panoramik gökyüzü gömülü. Taş zeminde kabartma, fenerlerde noktasal ışık ve parıltı, yönlü gölge, sis ve hareketli yağmur var.
- 8192 m kare dünya, 64 m parça, merkez çevresinde 3 × 3 yükleme. Sabit uzak silüet ve parçalar içinde gruplanan örnekler. Yükleme eşzamanlı, sınır geçişlerinde takılabilir.
- Fener çevresindeki 448 × 256 metrelik yerleşim kuşağı yol ve bina üretimini içerir. Yakın çevre daha ayrıntılı. Harita genelinde mavi bant suyu, sarı alan yerleşim sınırını gösterir. Haritanın çoğu geçici ağaçlık, kuzey kıyısı erişime kapalı. Koordinat alanının tamamı tasarlanmış şehir değildir.
- Eklemlerden hareket eden kapüşonlu karakter, hıza bağlı yürüyüş ve koşu, dalgalanan işlemeli pelerin. Başlangıç silahsız. Oyun sistemleri ve sınıfsız gelişim görsel onaydan sonraya ayrıldı. İki orijinal talimat kaynak paketinde.
- Bina ve fıçı sınırları, kıyı ve iskele geçişleri, kameranın engele yaklaşması. Küçük süslemelerin ayrı çarpışmaları yok.

## Test ve sınırlar

Chromium ve SwiftShader ile yerel dosya açılışı, ileri hareket, sürükleme ve harita denendi. check.py sahne içi kontrolleri çalıştırır ve kıyıdan dokunmatik ekran görünümünü kaydeder. test.py başlangıç ve yan açıyı kaydeder. Görüntüler doğrudan tarayıcıdan gelir. Kısa başlangıç kaydı derleme ve ilk çizim gecikmelerini de içerir. P göstergesi son 240 karedeki ortalama, yüzde 99 kare süresinin FPS karşılığı, çizimler, üçgenler ve destek varsa JS belleğini gösterir. GPU süresi ölçülmedi. Gerçek telefon, tablet ve donanım hızlandırmalı bilgisayar performansı doğrulanmadı.

Sıradaki işler karakter yüzü ve giysi modellemesi, ayak sabitleme, eğim ve basamaklar, farklı sokak planları, çatılar ve yan cepheler, organik kıyı, gerçek su yansımaları, uzak geometri ve gölge maliyeti. Referans görsel bu teslimin eklerinde yok. Görsel onay bekleniyor.

## Kaynak

Node.js ile npm ci ve node build.mjs çalıştır. Test için Python Playwright kurulu olmalı. CHROME ortam değişkenini Chromium çalıştırılabilir dosyasına ayarla. Ardından python test.py ve python check.py çalıştır. Testler yazılımsal WebGL kullanır. Three.js lisansı pakete dahildir.

## 0.2 • Fener Pazarı • 12 Aralık 2026

- Ana sokak ve kıyıda beş tenteli tezgâh, fenerler, kumaşlar, ürün kasaları ve iki kubbeli çeşme eklendi. Yan cephelerde pencere ve ahşap dikmeler var. Başlangıç pazara üç metre yaklaştı. W ile düz ilerleyerek tezgâhların arasından rıhtıma çıkılır.
- Ayak bilekleri ayrı eklemler. Yürüme ve koşmada hedef adım mesafesinden iki parçalı bacak açıları hesaplanıyor. Bot tabanları, omuzluklar, çapraz kayışlar ve başlık katmanları eklendi. Zemine göre eğim düzeltmesi ve kusursuz ayak sabitleme henüz yok.
- Haliç yüzeyi zamanla değişen yüzey normalleri ve gökyüzü yansıması kullanıyor. Yakındaki teknelerin ve yapıların gerçek zamanlı yansıması henüz yok.
- Nesne örnekleri mesafe, boy ve kaliteye göre süzülüyor. Kamera görüş sınırı kontrolü için toplu geometri sınırları güncelleniyor. Meyve ve tente kenarlarında düşük üçgen sayılı geometri kullanılıyor. Performans günlükleri kısa yazılımsal başlangıç ölçümleri. Eski sürümle aynı konumda uzun süreli karşılaştırma yapılmadı.
- valid.log otomatik sınır ve yükleme kontrollerini, run.log tarayıcı testini içerir. Kontroller tekil noktalarda yapılır. Gerçek cihaz testi ve görsel onay bekleniyor. Birinci aşama sürüyor.

## 0.3 • Servili Köşk • 12 Aralık 2026

Fener Pazarı'nda kuzeye yürüyüp ilk kavşakta sağa dön. Doğudaki taş merdivenden bahçeye çık. Alternatif olarak ayarlardan Köşke git seçeneğini kullan. Fener'e dön düğmesi başlangıca götürür.

- Doğudaki tekrar eden konut adası yerine 36 × 32 metrelik seyir terası eklendi. 12 basamak, 12 metrelik rampa, korkuluklar, dört bitki yatağı, 28 servi, fenerler ve sekiz kemerli kubbeli köşk aynı dünya koordinatlarında. Mini harita yükseltilmiş geçidi gösterir.
- Yürüyüş küçük adımlara bölünür. Karakterin yüksekliği zeminle değişir. Ayakların hedef konumu ve kamera engel testi yerel yüksekliği hesaba katar. Hızlı dönüş ve basamak geçişlerinde ayak kayması kalabilir.
- Uzak örnekleri kamera yönüne göre süzme ve sabit çevre gölgelerini tekrar kullanma eklendi. Gölge çözünürlüğü 1536'dan 1024'e indi. Karakterin dinamik gölgesi yerine temas gölgesi kullanılıyor. Kamera çevrildiğinde uzak detaylar aniden görünebilir.
- Chromium SwiftShader, yüksek profil, 800 × 450, başlangıç konumu. bench.py 12 ısınma karesinden sonraki 48 kareyi duvar saatiyle ölçer. v0.2 tek koşu 2,54 FPS ve v0.3 tek koşu 3,71 FPS. Çizim çağrısı 238 → 134, üçgen 237158 → 85066. Günlükteki ekran sayacı başlangıç karelerini de içerir. Donanım hızlandırmalı test yapılmadı.
- check.py 14 denetim içerir. Yol kontrolü 241 noktayı tarar. Kamera kontrolü yalnızca engel sorgusunu sınar. visit.py ayarlardan köşke geçişi sınar. Derlemek için npm ci ve node build.mjs çalıştır. CHROME değişkenine tarayıcı yolunu ver. python bench.py Fener.html yeni komutuyla ölçümü tekrarla.
- Dünya tamamlanmadı. Yüz, giysi, doğal topoğrafya, su ve yapı çeşitliliği için çalışma sürüyor. Görsel onay öncesinde RPG aşamasına geçilmedi.

## 0.4 • Fener ve Servili Köşk • 12 Aralık 2026

- Yeni üretilen iki saydam servi dokusu WebP olarak oyuna gömüldü. Ağaçlar gövde çevresinde üç kesişen yüzey ve tepeye doğru artan rüzgâr hareketi kullanıyor. Bu yöntem yakından tek tek dalları modellemiyor. Bahçedeki iri geometrik çalıların yerine 140 küçük bitki yüzeyi kondu.
- Sekiz kemer kalınlığı ve kenar eğimi olan sürekli taş modellerle değiştirildi. Saçak altına kumaş ve metal şeritler eklendi. Zeminin kabartması ve gökyüzü yansıması düzenlendi. Bazı konutlar kapı panoları, tokmaklar, bacalar ve pencere bitkileri aldı.
- Kapüşonun ön kısmı yüzü daha az örtecek biçimde yeniden şekillendirildi. Kulak, sakal, yanak ve dudak ayrıntıları, kısa omuz pelerini, zincir, broş ve yeni etek kıvrımları eklendi. Yüz hâlâ stilize.
- M ile açılan haritada Yakın çevre ve Dünya seçenekleri var. Yerel görünümde 20 m ölçek, iskeleler, pazar, merdiven, köşk ve sabit yürüyüş güzergâhı bulunur. Kesikli çizgi otomatik yol bulma yapmaz. H masaüstünde başlığı, menüyü, performans ve kontrol yazılarını gizler. Ayarlardan Köşke git ile yeni çevreyi inceleyebilirsin.
- 800 × 450 yüksek, Chromium SwiftShader, 12 kare ısınma ve sonraki 48 kare ortalaması 3,72 FPS. Önceki 3,71 ile anlamlı fark yok. 146 çizim ve 92.522 üçgen. Gerçek GPU ve telefon henüz ölçülmedi. Hedef 60 FPS karşılanmış sayılmıyor.
- check.py içindeki 16 kontrol geçti. Servi ve kemer kontrolleri örnek sayısını sınar. tour.py dokunmatik tarayıcı arayüzünü dener. Kaynağı derlemek için npm ci ve node build.mjs kullan. WebP dosyaları gereklidir.
- Görsel onay bekleniyor. Dünya tekdüzeliği, yakın plan anatomi, kumaşın vücutla çarpışması, gerçek zamanlı su yansımaları ve performans açık konular.

## 0.5 • Çinili Han • 12 Aralık 2026

Pazardan W ile ilk kavşağa kadar yürü. A ile batı yönünde devam et. Avluya doğu kapısından ulaşabilirsin. Ayarlar içindeki Çinili Han düğmesi de avluya götürür. M ile yerel haritayı aç. Kesikli yol şadırvanı dolaşıp kuzey kapısından rıhtıma gider.

- Batıdaki konut adası dört girişli hanla değiştirildi. Kemerler, revaklar, üst galeriler, korkuluklar, ahşap kapılar, saksı servileri, çini kuşaklar ve sekiz su akışlı şadırvan eklendi. Zemin kat ve avlu gezilebilir. Üst kat, odalar ve kapılar görsel amaçlı.
- Yeni İznik tarzı doku iznik.webp olarak gömüldü. Şadırvanın çevresinde 12 kez tekrarlanıyor. Su akışındaki ışık değişimi gölgelendiriciyle hesaplanıyor. Han ve köşkün izdüşümüne göre yağmur maskesi eklendi. Bütün şehir için çatı simülasyonu yok.
- Ayaklar birbirinden uzaklaşırken gövdenin yükselmesine neden olan faz hatası düzeltildi. Basış yönünde ağırlık aktarımı, baş dengesi ve dönerken gövde eğimi eklendi. Duvar boyunca kayarken gövde gerçek yer değiştirmeye yöneliyor. Ayak kayması ve dönüşlerde pelerin kesişmesi tamamen çözülmedi.
- Bina çarpışmaları 5 metrelik hücrelere ayrıldı. 3000 örnek noktada önceki taramayla eşdeğerlik kontrol edildi. Kamera için şadırvan ve galeri tavan sınırları eklendi. Kamera arkasındaki uzak çizimler azaltıldı. Fener sıralaması artık her karede yapılmıyor.
- Chromium SwiftShader 800 × 450 yüksek profil, aynı başlangıç açısı, 12 ısınma ve 48 ölçüm karesi. bench.py dış zaman ölçümü 4,18 FPS, 138 çizim ve 78.702 üçgen. v0.4 kaydı 3,72 FPS, 146 çizim ve 92.522 üçgen. Tek koşu ve yazılımsal çizim sınırlamaları geçerli. Cihaz testleri yapılmadı.
- npm ci ve node build.mjs ile derle. CHROME yolunu ayarladıktan sonra Python Playwright ile check.py, han.py ve bench.py Fener.html Pazar05 çalıştırılabilir. check.py noktasal ve güzergâh kontrolleri yapar. han.py dokunmatik tarayıcıda harita, ayarlardan hana geçiş ve klavye hareketini sınar.
- Görsel onay bekleniyor. Doğal sokak çeşitliliği, karakter anatomisi, tam gölgeler, 60 FPS ve dünya kapsamı hedefleri açık.
- Son derlemede 21 kontrol geçti. han.py tarayıcı hatası kaydetmedi.

## 0.6 • Haliç iskeleleri • 12 Aralık 2026

Pazarda W ile rıhtıma ulaş. Sağa veya sola yaklaşık 15 metre yürüyüp ahşap iskeleye gir. İki uç artık su üstünde birbirine bağlı. Ayarlar içindeki İskele düğmesi doğu koluna götürür. M ile bağlantıyı ve dolanma rotasını görebilirsin.

- Merkezde iki adet 18 metrelik iskele kolu, arada yaklaşık 25 metrelik ahşap yürüyüş yolu, oturaklar, fıçılar, direkler ve fenerler var. Oturaklar çevre nesnesidir. Hareket sınırı suya düşmeyi engeller. Çarpışma testinin ortaya çıkardığı dar geçitler için direk konumları düzeltildi.
- Eğrisel kesitlerden üretilen gövdeler, iç döşeme, kabarık yelkenler, halatlar, kabinler ve bayraklar eklendi. Tekneler hafifçe yalpalar, yüzeyde yükselip alçalır. Binme veya seyir mekaniği yok. Uzak teknelerde bazı ayrıntılar gizlenir.
- Yüksek ve Ultra profillerinde kuzey kıyısına yaklaşınca Three.js Reflector ikinci görüşü çizer. Su üzerindeki dalgalanma ekran koordinatlarında yansımayı bozar. Yüksek profilde sabit kamerada yansıma en sık 80 ms arayla yenilenir. Hızlı harekette daha sık çizilebilir. Düşük ve Orta gökyüzü tabanlı eski suyu korur. Yansıma ek GPU maliyeti getirir. Uzak silüette kasnak, pencere, payanda ve bitki ayrıntıları artırıldı.
- Dokuz aktif parçaya ek olarak en fazla altı parça sahne dışında tutulur. Hareket yönündeki 64 metrelik parçalar sınırdan önce, tarayıcı boş zaman verdiğinde tek tek hazırlanır. İş ana iş parçacığında gerçekleşir. Zaman aşımı veya doğrudan konum değişimi sırasında eşzamanlı yükleme ve takılma hâlâ mümkün. P ekranında yedek ve tekrar kullanım sayıları görülebilir.
- npm ci ve node build.mjs ile derle. CHROME değişkenine Chromium yolunu ver. Python Playwright ile check.py, pier.py ve bench.py Fener.html Fener06 komutlarını çalıştır. İskeledeki gerçek performans başlangıç ölçümünden farklı olabilir. Kaynak paketindeki HTML şablonu ui.html dosyasıdır.
- 28 otomatik kontrol geçti. İki kol boyunca 67'şer, bağlantı boyunca 121 nokta sınandı. Önbellek testinde hazırlama işlevi doğrudan çağrıldı. Boş zaman planlayıcısının her cihazda zamanında yetişeceği doğrulanmadı. Dokunmatik görünümde harita geçişi, iskeleye gitme ve W ile yürüyüş testi geçti.
- Chromium SwiftShader, 800 × 450 yüksek profil, 12 ısınma ve 48 ölçüm karesi ile pazar başlangıcı 4,18 FPS. 157 çizim, 92.202 üçgen. 960 × 540 dokunmatik görünümde menüler ve iskeleye geçişi de içeren kısa sayaç örneği 2,3 FPS. İki test doğrudan kıyaslanamaz. 60 FPS ve gerçek donanım testi açık. Görsel aşama sürüyor.

## 0.7 • Fener geçitleri ve kamera • 12 Aralık 2026

- C veya ayarlardaki Bakış yönünü koru, hareketi kamera eksenine bağlar. A ve D yan adım, S geri adım verir. Serbest dönüş varsayılan olarak korunur. Ayak hedefleri, gövde eğimi, kol salınımı ve hareket hızı yöne bağlıdır. Ani yön değişiminde ayak kayması hâlâ mümkün.
- Q ile orta, sağ ve sol kamera arasında geçilir. Kamera omuz konumuna kayarken yan engelleri tarar. Kameranın iskele kenarında su üstüne çıkabilmesi sağlandı. Karakterin su sınırı korunuyor. Mobilde iki parmağı birbirinden ayırarak yaklaş, birleştirerek uzaklaş. Sürükleme hassasiyeti ayarlanabilir.
- Pazar ve komşu sokaklara beş asma fener, sarkan halatlar ve rüzgâr etkili 20 kumaş eklendi. Kamera yüksekliği kumaşların sınırını dikkate alır. Kumaşlar tepe kenarından sabit, alt kenarları gölgelendiriciyle hareket ediyor.
- Yakın evlerin kapattığı uzak ve küçük kutu biçimli cephe parçaları görüş hesabıyla elenir. Bu yaklaşık bir testtir. Köşelerde geç beliren ayrıntılar olabilir. Ayarlardan otomatik çözünürlük açıldığında 24 veya daha fazla karelik medyana göre seçili profilin doğrusal çözünürlüğü %65–100 arasında değişir. Kalite karşılaştırması için varsayılan kapalıdır. P ile gerçek çizim boyutu görülebilir. Ayarlar oturumluk.
- Derleme için npm ci ve node build.mjs kullan. Chromium yolunu CHROME ortam değişkenine ver. Python Playwright ile check.py, controls.py ve bench.py Fener.html Fener07 çalıştırılabilir. Yazılımsal tarayıcı testi fiziksel cihaz doğrulaması sağlamaz. Karakterin yüzü, ayak teması, dünya çeşitliliği ve akıcılık hâlâ geliştirme gerektiriyor. Görsel aşama sürüyor.
- check.py 35 kontrolü geçti. controls.py yön kilidi ve omuz seçimi, sol ve geri hareket, iki parmak yakınlaştırma ve otomatik çözünürlük testlerini geçti. Tarayıcıda 960 × 540 çizim boyutu 864 × 486 oldu.
- SwiftShader 800 × 450 yüksek profilde 12 ısınma ve 48 ölçüm karesinde 2,96 FPS, 162 çizim ve 85.920 üçgen kaydedildi. Önceki sürümde 4,18 FPS ve 92.202 üçgen vardı. Tek koşuda ölçülen düşüşün nedeni ayrıştırılmadı. FPS kazanımı doğrulanmadı.

## 0.8 • Kartal işlemeli pelerin ve hava • 12 Aralık 2026

- Yeni üretilen kartal işlemeli kumaş kartal.webp olarak çevrimdışı pakete gömüldü. Ayarlardan bordo brokara dönülebilir. Pelerinin dönüşlerdeki yanal savrulması ve hız değiştiğinde geriye açılması sönümlü yaylarla hesaplanır. Tam kumaş ve vücut çarpışma çözümü henüz yok.
- Her ayağın dünya konumuna ve zemine uzaklığına göre değişen iki temas gölgesi eklendi. Karakterin aynı eklem ve malzemeye sahip sabit yüzeyleri birleştirildi. Mafsallar ve pelerin bağımsız kalıyor.
- Yağmurlu gece, ay ışığı, yoğun sis ve fırtına profilleri sis yoğunluğu, gökyüzü parlaklığı, yönlü ışık, rüzgâr, yağış ve ıslaklık parametrelerini değiştirir. Yağmur kapanınca yol kademeli kurur. Yağmur halkaları pazar döşemesinde yüzey gölgelendiricisiyle üretilir. Pencerelerin ışığı zamanla hafifçe değişir.
- Ahşap, sıva ve bazı taşlarda Lambert malzemesi kullanılıyor. Islak yüzeyler ve metalde fiziksel malzeme korunuyor. Eşzamanlı noktasal ışık üst sınırı beşten dörde çekildi. Ultra profilde önceki kadar çok ışık aynı anda etkin olmayabilir.
- Ayarlar tarayıcının yerel depolaması izin verirse aynı dosyada korunur. Dosya taşınır veya adı değişirse ayarlar taşınmayabilir. Ayarları sıfırla ilk değerleri geri yükler. Karakter konumu kaydedilmez.
- Aynı ortamda Chromium SwiftShader 800 × 450 yüksek kalite, 12 ısınma ve 48 ölçüm karesi. v0.7 yeniden ölçüm 3,83 FPS, 162 çizim, 85.920 üçgen. v0.8 son derleme 4,52 FPS, 129 çizim, 85.820 üçgen. Tek koşu ölçümleri dalgalanıyor. Donanım hızlandırmalı 60 FPS doğrulanmadı.
- 38 denetim geçti. npm ci ve node build.mjs ile derle. CHROME değişkenini ayarlayıp Python Playwright ile check.py, weather.py, controls.py ve bench.py Fener.html Fener08 çalıştır. Görsel aşama sürüyor. Karakterin yüz ve anatomi çalışması, sokak çeşitliliği ve donanım performansı açık.
- weather.py ile sis görünümü, yağış değişimi, sayfa yenilemede seçimlerin korunması ve sıfırlama doğrulandı.

## 0.9 • Karakter ve portre kamerası • 12 Aralık 2026

- V veya sağ üstteki Portre düğmesi karakterin önüne geçer. Sürükleyerek etrafında dön. Tekerlek veya iki parmak ile uzaklığı ayarla. Tekrar V, Geri, Escape veya yürüyüş normal kameraya döndürür. Portre ayarı kalıcı değildir. Dar alanda yapılar görüntü mesafesini sınırlayabilir.
- Özgün yüz dokusu yuz.webp. Kesitlerden oluşturulan kafa yüzeyinde burun köprüsü, burun ucu, yanaklar, kaşlar, göz çevresi ve çene için yerel derinlik verildi. Yakın model 96 × 80, uzak model 36 × 28 bölümlüdür. Yüz bütünüyle arkada kaldığında çizimi atlanır. Göz, sakal ve dudak ayrıntısı dokuya bağlıdır. Ayrı göz hareketi, mimik ve saç simülasyonu yok.
- Başlık ve kapüşonun açık kısmı, kenar dikişleri, yakalık, kemer tokaları, omuzluklar ve eldivenler yeniden şekillendirildi. doku0.webp ve doku1.webp yeni deri ve brokar yüzeyleridir. Omuz mesafesi, kol kalınlığı ve baş yüksekliği değiştirildi. Beklerken küçük baş hareketleri ve koşarken başın gövde eğimini kısmen dengelemesi eklendi. Pelerin ve önceki hareket seçenekleri korunuyor.
- npm ci ve node build.mjs ile derlenir. CHROME ortam değişkeni ve Python Playwright ile check.py, portrait.py ve bench.py Fener.html Fener09 çalıştırılır. Referans görsel karşılaştırması, gerçek GPU ölçümü, daha doğal gövde eklemleri ve şehir çeşitliliği açık. Görsel aşama devam ediyor.
- Giysideki sabit parçalar 2,25 m altında daha ayrıntılı geometriye geçer. Aynı yakın planın omuz üstlerinde kayış uçları kısmen görünür. Kıyafet yüzeylerinin birleşimleri hâlâ iyileştirilmeli.
- 42 denetim geçti. Portreye klavye ve dokunmayla giriş, sürükleme, normal kameraya dönüş ve yürürken portreden çıkış denendi. Chromium SwiftShader, yüksek profil, 800 × 450, 12 ısınma ve 48 ölçüm karesi başlangıç ortalaması 4,21 FPS. 133 çizim ve 92.740 üçgen. 60 FPS hedefi doğrulanmadı.

## 0.10 • Kemerli Yokuş • 12 Aralık 2026

- Fener'in güneyindeki tekrar eden yapı adası, iki ucu rampalı 52 metrelik bir yürüyüş rotasıyla değiştirildi. Orta bölüm 2,16 m yüksekliğinde. Yedi kemerli taş yapı, kuşaklar, söveler, korkuluklar, aydınlatma, çini su tekneleri ve yan sokak konutları eklendi. Kemerlerin üstü gezilemez.
- Başlangıçtan S ile güneye ilerle veya ayarlarda Kemerli Yokuş'u seç. İki rampa da aynı dünya parçasına bağlı. Yakın harita rotayı ve kemer sırasını gösterir.
- Eğim karakter hızını ve ayak gölgelerinin açısını etkiler. Kemer açıklığı kamera yüksekliğini sınırlar. Eğim ve kemer için kullanılan çarpışma şekilleri basitleştirilmiştir. Kemer altındaki yağmur maskelenir.
- Yeni kemer geometrisi parça önbelleğinden atılınca serbest bırakılır. Açık dünya ve karakter animasyonu önceki görsel aşamanın kapsamındadır. Referans ve 60 FPS hedefi henüz doğrulanmadı.
- Derlemek için npm ci ve node build.mjs. Chromium için Python Playwright, check.py ve slope.py. Geçiş kontrolü güzergâhı 225 örnek noktada tarar. slope.py, ayarlardan yokuşa gider ve klavyeyle merkez kemeri geçer.
- 45 otomatik kontrol ve klavyeyle orta kemerin ötesine geçiş testi başarılı. SwiftShader 800 × 450 yüksek profil başlangıç ölçümü 3,96 FPS, 133 çizim ve 92.740 üçgen. v0.9 aynı yöntemde 4,21 FPS ölçülmüştü. Tek koşuda iyileşme doğrulanmadı.

## Fener 0.11 — 12 Aralık 2026

- Bağımsız görsel çalışma sürüyor. Fener-v11.html dosyasını WebGL 2 destekleyen tarayıcıda aç. Ayarlardan Kubbeli Arasta'yı seç. W ile kuzeye doğru iki kemerin arasından geç. Ortadaki kavşaktan doğuya veya batıya sapabilirsin.
- Kemerli Yokuş'un batısındaki 64 × 64 m alanda dört kubbeli yapı, iki revak, çini kaplı ayaklar, serviler, saçaklı tezgâhlar, kumaş ve seramikler var. Dükkân içleri kapalı. Alışveriş ve RPG sistemleri görsel onayı bekliyor.
- M veya küçük harita ile yakın çevreyi açıp hedefe dokun. Yön ve kuş uçuşu mesafe yürürken güncellenir. Hedefi sil düğmesi işareti kaldırır. İşaret duvar ve su üstüne de konabilir. Yol bulma veya otomatik yürüyüş yok. Büyük harita açıkken 3B çizim durur.
- Saçaklar ve revaklar yağmur ile kamera için yaklaşık hacimler kullanır. Tezgâhlar ve sütunlar yaya çarpışma dizinine bağlıdır.
- npm ci ve node build.mjs ile Fener.html üretilebilir. Playwright ile check.py, arasta.py ve python bench.py Fener.html Baslangic11 çalıştırıldı. CHROME değişkeni Chromium yolunu seçer.
- SwiftShader 800 × 450 başlangıç ölçümü 3,76 FPS, 133 çizim ve 92.740 üçgen. 0.10 ölçümü 3,96 FPS. Bu koşuda hız artışı görülmedi. Gerçek cihazda 60 FPS ve referans görselle eşleşme doğrulanmadı.
- 50/50 otomatik kontrol geçti. İki eksende toplam 482 geçiş noktası tarandı. Dokunmatik hedef seçimi, klavyeyle koşu (23 m → 8 m) ve hedef silme Chromium testinde geçti. Gerçek cihaz testi yapılmadı.

## Fener 0.12 — 12 Aralık 2026

- Çevrimdışı Fener-v12.html dosyasını WebGL 2 destekli tarayıcıda aç. M veya mini harita ile yakın çevreyi aç. Turkuaz bir yer adı veya açık yol seç. Hedefi sil ile geri al. Kamera yönüne göre dönen ok ilk dönüşü, metre göstergesi hesaplanan toplam yatay yürüyüş mesafesini gösterir.
- Yüklü çevrede 80 cm aralıklı sekiz yönlü arama, 12 cm veya daha kısa adımlarla çarpışma ve yükseklik denetimi, görüş hattına göre rota sadeleştirme ve sapınca yeniden hesaplama eklendi. İskele, Pazar, Servili Köşk, Çinili Han, Merdiven, Kemerli Yokuş ve Kubbeli Arasta etiketleri belirlenmiş yaya noktalarına bağlandı.
- Kapalı alan veya su seçimi reddedilir ve önceki hedef korunur. Arama 241 × 241 örnek ve aktif dünya parçalarıyla sınırlı. Çok dar geçitleri kaçırabilir. En kısa yol garantisi, uzak dünya rotası veya otomatik yürüyüş yok.
- Harita tuvalinin oranı düzeltildi. Cephe sınırları, kubbe izleri, rota çizgisi ve dönüş göstergesi eklendi. Kenar etiketleri görünür alana taşındı.
- Çizim için görünür nesne matrislerinin kullanılan kısmı güncelleniyor. Dünya parçası değiştiğinde görünürlük hesabı yenileniyor. Arama kuyruğu ve öncül tablosu tekrar kullanılıyor.
- Bu turdaki başlangıç ölçümü 800 × 450 SwiftShader ile 3,68 FPS, 133 çizim ve 92.740 üçgen (etiket ve rota sadeleştirmesinin son düzeltmesinden önce). Önceki 3,76 FPS değerine göre hızlanma doğrulanmadı. Fiziksel telefon, tablet, donanımlı GPU ve 60 FPS hedefi açık. Görsel aşama sürüyor.
- Derleme için npm ci ve node build.mjs. Python Playwright ve CHROME ile check.py, rota.py ve bench.py Fener.html Baslangic12 çalıştırılabilir.
- 55/55 kontrol geçti. Chromium dokunma testinde kapalı hedef reddi, yer adından seçim, 96 m yokuş rotası, yürürken 23 m → 22 m değişimi, kamera döndürme ve hedef silme doğrulandı.

## Fener 0.13 — 12 Aralık 2026

- Bağımsız görsel aşama devam ediyor. WebGL 2 ile Fener-v13.html açılır. Ayarlardan Kemerli Yokuş veya Köşke git seçilebilir. Q omuz konumunu, C hareket sırasında bakış kilidini değiştirir.
- Kalça, diz ve ayak bileği iki parçalı ters kinematikle birlikte çözülüyor. Basış noktası dünya koordinatlarında tutuluyor. Çok keskin yön değişiminde 19 cm'den büyük hedef ayrışması ve düşük hızda kilit bırakılıyor. Bu nedenle her hareket koşulunda sıfır kayma garantisi yok. Diz bükülmesi ve kalça alçalması bacağın erişimine bağlı. Bot tabanı, topuk, burun ve deri kuşaklar yeniden modellendi.
- Bilek ve ayak gölgesi iki eksende zemin eğimini örnekliyor. Kamera yüksekliği düşeyde daha yavaş izliyor. Omuz engelde içeri çekiliyor, açıklıkta kademeli geri dönüyor. Portre görünümünde kamera odağının takip noktası tarafından ezilmesi düzeltildi.
- Yağmur ve basış için ortak örtü testi, 8 adım ve 32 damla için yeniden kullanılan halka yuvaları eklendi. Dalgalar 0,44 saniyede sönüyor. Düşük profilde damla halkaları kapalı. Etki ıslaklık parametresini kullanıyor, derinlikli su simülasyonu yok. Pelerin dalga hesabı satır başına yapılıyor, bot parçaları eklem düzeyinde birleştiriliyor.
- npm ci ve node build.mjs ile Fener.html üretilebilir. Python Playwright için CHROME değişkeni Chromium yolunu seçer. gait.py 61 kontrol, movement.py omuz ve dokunmatik denetimler, climb.py yokuş, bench.py Fener.html Fener13 başlangıç sahnesi içindir.
- 61/61 kontrol geçti. Dört düz ve eğimli güzergâhta 65'er sabit adımda bilek hedef sapması ve kilitli basış kayması ölçüldü. İlk denemede 5,17 ve 3,60 cm bulundu. Kalça alçalma payı düzeltildikten sonra her ikisi de 0,01 cm altında ölçüldü. Bu ölçüm eklem merkezini kapsar, çizme yüzeyindeki tüm noktaları kapsamaz.
- 800 × 450 yüksek profil SwiftShader koşusu 3,69 FPS, 134 çizim, 93.892 üçgen. 0.12 ölçümü 3,68 FPS. Hız artışı sonucu çıkarılamaz. Gerçek GPU, telefon, tablet, 60 FPS ve referans uyumu doğrulanmadı.
- Chromium omuz, geri ve yana hareket, iki parmakla yakınlaştırma ve çözünürlük testi geçti. Eşzamanlı 50 karelik yokuş koşusu 4192 m konumunda eşik altında kaldı. Tek başına 68 karelik koşuda aynı 4193 m eşiği aşıldı (4200 m). Kare sayısı gerçek süreyi sabitlemez.

## Fener 0.14 — 13 Aralık 2026

- Birinci aşama, bağımsız çevrimdışı sürüm. Fener-v14.html WebGL 2 ile açılır. Başlangıçtan W ile Haliç'e doğru ilerlerken sağ ve soldaki tezgâhları incele. Kamera için fareyi veya parmağını sürükle. Rıhtımdaki iki tezgâh için kıyıda sağa ve sola dön.
- Sokak sıralarında cumba, çapraz ahşap destekli ve bacalı cephe, kumaş asılı balkon ve kepenkli cephe dönüşümlü kullanılıyor. Yakın cephelerde pencere kayıtları, balkon konsolları ve kapı süsleri var. Ana kütleler hâlâ ortak. Bina içleri ve alışveriş bu görsel aşamanın dışında.
- Fener ve rıhtımdaki beş tezgâha meyve, seramik kaplar, kumaş ruloları, baharat ve fener modelleri ile farklı tente renkleri eklendi. Tezgâhların yaya engelleri korunuyor.
- Tente, cumba ve balkonların dünya koordinatlarındaki sınırları 5 metrelik hücrelere kaydediliyor. Kamera ve yağmur bu hacimleri kullanıyor. Eğimli saçaklar için sınır kutusu yaklaşık sonuç verir.
- En yakın ışıklar aynı kaynağa bağlı kaldıkça konumlarını korur. Yeni ışıklar kademeli aydınlanır. Etkin bölgedeki haleler 128 örnek kapasiteli tek çizimde toplanır. Küçük silindir ve koni gruplarında kenar sayısı düşürüldü. Uzak süsler ve duvar arkasındaki küçük nesneler eleniyor.
- npm ci ve node build.mjs ile Fener.html derlenir. Chromium yolu CHROME ile seçilebilir. Python Playwright ile gait.py, market14.py ve bench.py Fener.html Fener14 çalıştırılır. 68/68 kontrol geçti. Yeni testler hale sayısı, kaynak eşleme, ışık tekrarı, tezgâh çeşitliliği, tente, cumba ve yağmur örtüsünü kapsıyor.
- 800 × 450 yüksek SwiftShader koşusunda ilk taslak 3,22 FPS, 132 çizim, 99.996 üçgen. Son derleme 3,48 FPS, 126 çizim, 87.904 üçgen. Önceki 0.13 ölçümü 3,69 FPS, 134 çizim, 93.892 üçgen. Tek koşudan hızlanma sonucu çıkarılamaz. Gerçek cihaz, 60 FPS ve referans eşleşmesi doğrulanmadı.
- Chromium testinde ileri hareket, kamera dönüşü ve dokunmatik Arasta ile Fener geçişleri sayfa hatası olmadan çalıştı. Yürüyüş 4139 → 4138 m ile sınırlı kaldı. Tüm pazar rotası bu testte yürünmedi. Yakın çekimde saçak köşeleri görüntüyü kısmen örtebiliyor.

## Fener 0.15 — 13 Aralık 2026

- Bağımsız çevrimdışı görsel aşama. Fener-v15.html dosyasını WebGL 2 destekli tarayıcıda aç. Ayarlardan Kırık Burç'a git. W ile iki su teknesinin arasından geçip ana kemere ilerle. Doğudaki gedik ikinci geçit. M ile yakın çevreyi açıp Kırık Burç veya Gedik adından yaya hedefi seçebilirsin.
- Servili Köşk'ün güneyinde bir 64 × 64 m yapı adası değiştirildi. Kısmen yıkılmış sur, farklı yükseklikte iki kule, kemer, iki çatısız ev ve avlu, taş yığınları, selviler, dört fenerli iki su teknesi ve rüzgârla hareket eden iki sancak eklendi. Kule içleri ve üstü erişime kapalı. Su teknelerindeki yüzey durağan.
- Yıkıntılar, gövdeler, fener direkleri ve duvarlar yaya ve kamera çarpışma dizinine katıldı. Molozlar yaklaşık kutularla temsil ediliyor. Kemer altındaki yağmur ve damla halkaları maskeleniyor. Üst açıklık kamera yüksekliğini sınırlıyor.
- Kamera, merkez hattına ek olarak üstte iki yanal noktadan saçakları kontrol ediyor. Bu örnekleme görüşün tüm kenarlarının her açıda açık olacağını garanti etmez. Ekran dışı bırakılmış parçaların örnek matrisleri işlenmiyor. Geri döndüklerinde görünürlük yeniden hesaplanıyor. Yağmur tamponunda yalnızca kullanılan aralık aktarılıyor.
- Derleme için npm ci ve node build.mjs. Python Playwright ile CHROME değişkeni Chromium yolunu belirtir. gait.py genel kontrolleri, gate15.py kapı rotasını, walk15.py pazar yürüyüşünü, bench.py Fener-v15.html Fener15 açılış ölçümünü çalıştırır.
- 77/77 kontrol geçti. Önceki 68 teste ana geçit, gedik, sur çevresi rotası, kemer tavanı, avlu, saçak kenarı, su teknesi, sancak ve 161 noktalı pazar ekseni kontrolleri eklendi.
- 800 × 450 yüksek ayar SwiftShader ölçümü 3,65 FPS, 126 çizim, 87.664 üçgen. Önceki ölçüm 3,48 FPS, 126 çizim, 87.904 üçgen. Tek ölçüm hızlanmayı kanıtlamaz. Donanımlı GPU, telefon, tablet, 60 FPS ve referans görselle eşleşme doğrulanmadı.
- İki Chromium yürüyüş testi de geçti. Haritadan hedef seçilen kapı koşusu yerel Z 80 → 48 m, pazar boyunca klavyeyle ilerleme Z 11 → −28 m. Testler boyunca sayfa hatası gözlenmedi.

## Fener 0.16 — 13 Aralık 2026

- İlk görsel aşama. Fener-v16.html dosyasını WebGL 2 destekli tarayıcıda aç. Ayarlardan Su tekneleri ile Kırık Burç'taki çeşmeye, Çinili Han ile şadırvana git. Kemerli Yokuş'un üst bölümündeki iki tekne de yenilendi.
- Kırık Burç ve Kemerli Yokuş'ta dört musluğa eğrisel akış, suyun düştüğü konumda genişleyen halkalar ve damla etkisi eklendi. Çinili Han'ın sekiz akış noktası da yüzey dalgası üretiyor. Su malzemesi yakın mesafede dalga normallerini hesaplıyor. Bunlar görsel efektler, akışkan simülasyonu yok.
- Değişken hava seçeneği 55'er simülasyon saniyesinde yağmur, fırtına, sis, ay ışığı ve tekrar sisten geçiyor. Seçim yerel ayarlarda tutuluyor. Yeniden açınca döngü baştan başlıyor. Haritada zaman duruyor. Çok düşük kare hızlarında simülasyon saati gerçek zamandan yavaş ilerliyor.
- Yağış yoğunluğu grafik ayarına bağlandı. Rüzgâr su yüzeylerini, yeni kırmızı ve yeşil sarmaşıkları, kumaşları ve damlaları etkiliyor. Islak zemin ve pelerin farklı hızlarda kuruyor. Tanımlı örtüler altında pelerin kuruyabiliyor. Manuel yağmur kapatma, zemin kurumadan damla üretimini durduruyor.
- İlk testte değişken hava kaydını yeniden yüklerken ilk zaman adımı negatif olabildiği için geçersiz hava profili seçildi. Zaman adımı ve döngü indeksi korunuyor. Yeniden derleme sonrası 86/86 kontrol geçti. Dokuz yeni kontrol döngü, yağış sayısı, kuruma, akış geometrisi, havuz, musluk, ilk kare, sarmaşık ve su temas konumunu kapsıyor.
- npm ci ve node build.mjs ile Fener.html üretilir. CHROME ile Chromium yolu seçilir. Python Playwright ile gait.py, water16.py ve bench.py Fener-v16.html Fener16 kullanılabilir.
- Chromium değişken hava kaydı, yeniden açılış, su tekneleri, ay ışığı, han, fırtına ve ayar sıfırlama testi hatasız geçti. 800 × 450 SwiftShader yüksek başlangıç ölçümü 3,28 FPS, 126 çizim, 87.616 üçgen. Önceki 3,65 FPS ölçümünün altında. Donanımlı GPU, telefon, tablet, 60 FPS ve referans uyumu doğrulanmadı.

## Fener 0.17 — 13 Aralık 2026 · Rota, atmosfer ve kontrol güncellemesi (doğrulama adayı)

- Ana-talimat.txt ve Ek-talimat.txt korundu. İlk görsel aşamadan çıkılmadı; 8192 × 8192 m dünya hedefi, mevcut 64 m parça düzeni, çevrimdışı tek HTML ve üçüncü şahıs kamera korunuyor. Bu sürüm yeni bir RPG sistemi, harita bölgesi veya karakter modeli eklemez.
- Yerel rota aramasında eş maliyetli BFS yerine mesafe maliyetli A* ve öncelik kuyruğu kullanıldı. Sekiz yön, 80 cm örnekleme, 12 cm çizgi çarpışma/yükseklik kontrolü, harita parça sınırı ve geçiş sadeleştirmesi korunuyor. Dizi sınırı ve sadeleştirme kontrolü eklendi. Ulaşma bildirimi için 1,35 m mesafeye ek olarak engelsiz görüş/yürüme çizgisi gerekiyor. Tam dünya rotası veya otomatik yürüyüş yok.
- Haritada sekiz mevcut konum doğrudan açılır listeden seçilebilir; yüklü alan ve geçilebilir nokta denetimleri aynıdır. Mini harita Enter/Space ile açılabilir; erişilebilir ad, durum bildirimi ve görünür klavye odak göstergeleri eklendi. Harita yön okunun dönüş işareti, kamera koordinatlarına uygun hale getirildi.
- Yağmur, fırtına, sis ve ay ışığı profilleri artık sis rengini ve yönlü ışığın rengini yumuşak biçimde ayrı paletlere taşır. Renk nesneleri bir kez hazırlanır. Yüksek ayarda ayna su yansımalarının güncellenmesi yaklaşık 85 ms ile sınırlandırıldı ve durağan kamerada 240 ms'ye kadar seyrekleşir; Ultra davranışı korunur. Hızlı kamera hareketlerinde yansıma gecikmesi görülebilir. Gerçek FPS veya görsel kalite artışı ölçülmedi.
- Ayar ve harita menüsü açıkken hareket ve 3B güncelleme durur; menü kapanınca, odak kaybında ve sekme görünürlüğü değişince giriş ve hız sıfırlanır. Tutulan tuş veya dokunmatik hareketin takılı kalmasını önlemeyi amaçlar. Görüş açısı değiştiğinde yalnızca kamera izdüşümü güncellenir, yansıma tamponu ve tuval gereksiz yere yeniden boyutlandırılmaz. Tam ekran desteklenmezse hataya karşı koruma eklendi; omuz seçimi klavye kısayoluyla kayda alınır.
- Uygulama `game.js`, `ui.html` ve bağımsız `Fener.html` içinde aynı değişiklikleri taşır. Çevrimdışı npm ci, Three.js 0.187.0 paketi önbellekte olmadığından ENOTCACHED ile başarısız oldu; HTML mevcut v0.16 derlemesine hedefli eşdeğer değişiklikler uygulanarak üretildi. Tam sıfırdan derleme doğrulanmadı. Bağımlılıklar sağlandığında `npm ci && node build.mjs` çalıştırılmalıdır.
- `node --check game.js` ve tek dosya içindeki JavaScript'in VM sözdizimi denetimi başarılı. `node test17.mjs` kaynak ve bağımsız HTML'deki aynı rota fonksiyonunu yedi model senaryosunda (14 doğrulama) çalıştırdı; düz rota, engel çevresi, güvenli sadeleştirme, kapalı hedef, yükleme sınırı, ulaşılamayan hedef, sınır çevresi ve aynı nokta kontrolleri başarılı. Bunlar gerçek dünya sahnesi testi değildir.
- Chromium dosya navigasyonu `ERR_BLOCKED_BY_ADMINISTRATOR` ile engellendi; çevrimdışı içerik denemesinde WebGL 2 bağlamı oluşturulamadı. Bu yüzden önceki 86 gerçek sahne denetimi yeniden doğrulanamadı, yeni ekran görüntüsü veya FPS ölçümü yok. `checks17.log`, `browser17.log`, `build17.log`, `unit17.log` eklenmiştir. Sürüm doğrulama adayıdır, tamamlanmış veya canlı yayınlanmış değildir. Sonraki öncelik: donanımda tam sahne regresyonu, farklı hava ve rota seçimlerinin görsel kontrolü, karakter/çevre sanat kalitesi ve 60 FPS hedefi.

## Fener 0.18 — 13 Aralık 2026 · Selvi Avlusu, keşif ve grafik dayanıklılığı

- Ana ve ek geliştirme talimatları pakette korunuyor. Görsel onay kapısı açık değil; görev, savaş, ekonomi, sınıf veya çok oyunculu sistem eklenmedi. Dünya hedefi ve 64 m parça sistemi korundu. GitHub'daki eski izometrik prototipe dokunulmadı.
- Kemerli Yokuş'un güneyinde (0,2) dünya parçası Selvi Avlusu olarak tasarlandı. 64 × 64 m alanda dört giriş, dört çevrelenmiş bahçe, on altı ağaç, iki üstü örtülü ve açık girişli ahşap köşk, taş sıralar, 14 ışık konumu, çini çerçeveli su havuzu, taş duvar ve yürüyüş aksları bulunuyor. Önceki materyaller, bitki dokuları, fener modelleri ve havuz yüzey gölgelendiricisi yeniden kullanıldı; yeni harici varlık veya tam profesyonel karakter modeli üretilmedi. Havuz merkezinin su püskürtme simülasyonu yok. Bölgeye Kemerli Yokuş'tan yürüyerek veya ayarlardaki Selvi Avlusu düğmesinden ulaşılır. Bölge çevresindeki diğer dünya parçaları mevcut üretim sistemine bağlıdır.
- Yeni bölge sahne parçalama, yaya çarpışma indeksi, ışık konumları, yağmur örtüsü, yakın harita, bölge adı ve A* hedef sistemine bağlandı. Avlu hedefi (0,118), başlangıç noktası (0,106). Mevcut hedefin yüklenen yakın çevre sınırını aşması durumunda yürüyüş rotası oluşturulmaz; harita ve ayar kısayolu kullanılabilir. Kısayolla başka bölgeye geçildiğinde eski hedef/rota temizlenir.
- Yağmur damlası ve ayak basışı dalgalarının yuva çakışması giderildi (ayak 0–7, yağmur 8–39). Arasta bölgesindeki özel örtü hesabı artık genel çatı indeksini ezmiyor. Negatif kıyı sınırının dışında geçersiz parça ön hazırlığının denenmesi önlendi.
- WASD'ye ek olarak ok tuşlarıyla hareket sağlandı. R veya Kamera düğmesi, portreden çıkıp kamerayı karakterin arkasına alır. Dokunmatik yakınlaştırmanın ayarları parmak bırakıldığında da kaydedilir. Mobil ilk açılış ve sıfırlama: düşük kalite ve otomatik çözünürlük, mevcut kaydedilmiş tercihler korunur. Performans paneli kapalıyken istatistik sıralama ve metin üretimi yapılmaz. Yansıma tamponu aynı boyutta yeniden oluşturulmaz. GPU bağlamı kaybında hareket ve çizim durur; geri yükleme veya yeniden açma arayüzü gösterilir.
- Test: node --check game.js ve bağımsız HTML VM sözdizimi denetimi geçti. Önceki test17.mjs ile kaynak/bağımsız HTML'de 14 rota denetimi geçti. test18.mjs: 15 yeni denetim ve kaynak/bundle avlu fonksiyonunun birebir eşleşmesi. Gerçek Three.js nesne dönüşümleri üzerinde test adaptörü kullanıldı; tüm matrisler sonlu, dört giriş açık, köşkler erişilebilir, havuz ve bahçe sınırları engel, A* çeşme rotası çarpışmasız. Bu test materyal/gölgelendirici görünümünü ölçmez.
- cpu18.py: Chromium içinde çizim yapmayan test render'ı ile gerçek Three.js sahne kurulumunda eski 86/86 kontrol, yeni 9/9 entegrasyon kontrolü, ok tuşuyla konum değişimi, kamera merkezleme ve sentetik WebGL kayıp/geri dönüş kontrolleri başarılı. GPU devre dışı olduğundan bu test gerçek görsel oynanış veya FPS ölçümü değildir. Gerçek tarayıcı denemesi WebGL 2 bağlamı oluşturamadı. Fiziksel cihaz testi, ekran görüntüsü ve 60 FPS doğrulaması yok.
- npm ci DNS EAI_AGAIN nedeniyle başarısız. Bağımsız HTML, v0.17 paketindeki üç.js derlemesine kaynakla eşdeğer düzenlemeler uygulanarak üretildi. Temiz derleme için npm ci && node build.mjs; testler için node test17.mjs ve node test18.mjs; CPU testi için Python Playwright ve /usr/bin/chromium gerekir. Test çıktıları regression18.log, unit18.log, cpu18.log, browser18.log, build18.log dosyalarında. Sürüm doğrulama adayıdır; görsel onay ve donanım testi bekleniyor. Sonraki öncelikler: gerçek GPU ile görüntü denetimi, karakter animasyonları ve yakın çevre mimarisinin detaylandırılması, yeni bölge geçişlerinin görsel kontrolü ve gerçek cihaz 60 FPS performansı.

## Fener 0.19 — 13 Aralık 2026 · Sessiz Hazire ve keşif sistemlerinin sağlamlaştırılması

- Görsel aşama sürüyor; ana/ek talimatlar değiştirilmedi. 8192 × 8192 m dünya hedefi, 64 m parçalar, üçüncü şahıs kamera ve çevrimdışı tek HTML korunuyor. Görsel onay alınmadığından RPG mekaniklerine geçilmedi.
- Kubbeli Arasta'nın güneyindeki (-1,2) parçası Sessiz Hazire olarak yeniden düzenlendi. 64 × 64 m alan; dört yaya girişi, dik kesişen taş yollar, üç mezar bahçesi ve 24 mezar, sekiz selvi, 10 ışık noktası, doğudan girilebilen çini panolu kubbeli revak ve banklar. Üç farklı eğrisel, konik ve çokgen baş taşı silueti bevel'lı extrude geometri ile oluşturuldu, aynı geometriler örnekleme ile paylaşıldı. Mezar taşı geometrileri ve revak kubbesi parça önbelleğinden kalıcı çıkarıldığında imha edilir. Mezarlar kurgusal, gerçek kişi/kitabe kullanılmadı. Mimari mevcut doku atlaslarını kullanır; yeni profesyonel 3B varlık veya yapay zeka dokusu üretilmedi. Kubbenin alt yarısı düzeltildi, iç mekâna sarkmaz. Yağmur örtüsü, çarpışma, A*, aydınlatma, yer etiketi ve yakın haritaya entegre. Ayarlardaki Sessiz Hazire kısayolu kuzey girişine bırakır; harita hedefi (-64,118). Selvi Avlusu'na doğu geçişi, mevcut Arasta'ya kuzey yönüyle bağlanır; dünya çapında kesintisiz yol garantisi yok.
- Selvi Avlusu'na dört pirinç çıkış ve mevcut eğrisel jet geometrisiyle su akışları eklendi. Jetler 1,236 m başlangıçtan 0,586 m yüksekliğe, merkezden 1,27 m uzaklığa ulaşır; havuz üst seviyesi 0,58 m. Su yüzeyi shader'ında bölgeye özgü dört temas noktasından dalga hesabı eklendi. Efekt akışkan simülasyonu değildir; GPU shader görüntüsü doğrulanmadı.
- Sahne animasyonları geçen gerçek duvar saati yerine sınırlandırılmış simülasyon zamanını kullanır. Menü/sekme duraklamasında pelerin, gemi ve su zamanı sıçramaz. Düşük FPS'de 150 ms zaman sınırı korunur, bu nedenle gerçek zamandan yavaş ilerleyebilir. Dokunmatik joystick gerçek CSS genişlik/yüksekliğinden merkez ve hareket yarıçapı alır, %12 ölü bölge ve analog normalizasyon kullanır. Fare tekerleği yakınlaştırması kaydedilir, istemsiz sayfa kaydırması önlenir. Kameranın konumu 0,5 m değiştiğinde de görünürlük önbelleği geçersiz kılınır; yanlış elenmiş ayrıntıları azaltır, FPS artışı olarak ölçülmedi.
- Harita tıklamaları tuvalin gerçek içerik boyutu ve kenarlık üzerinden hesaplanır. Uzak, kapalı veya bağlantısız yeni hedef önceki geçerli rotayı silmez; ayrı açıklama gösterilir. Açılır listeden yer seçildiğinde yakın harita açılır. Rota araması önceki gibi yalnızca aktif çevrede çalışır; harita genelinde rota veya otomatik hareket eklenmedi.
- Testler: node --check game.js, node test17.mjs (14 rota), node test18.mjs (15 kontrol), node test19.mjs (21 joystick senaryosu, kaynak/bundle eşleşmesi, shader ve arayüz kontrolleri) geçti. CPU testinde önceki 86 sahne, 9 Selvi entegrasyonu, ok tuşu, kamera merkezleme, bağlam kaybı/geri yükleme; yeni Hazire 16 kontrolü, simülasyon saatinin durması/devamı ve rota reddi ile dört su jeti (4 kontrol) geçti. CPU testi gerçek Three.js sahne nesneleri ve Chromium DOM kullanır fakat GPU çizimi yerine test render'ı kullanır. Görsel görüntü, shader derleme ve FPS doğrulanmadı.
- Normal ve ANGLE SwiftShader ile Chromium WebGL 2 oluşturamadı (BindToCurrentSequence failed). npm ci --offline Three.js 0.187.0 önbellekte bulunmadığı için ENOTCACHED. Bağımsız HTML önceki derleme üzerine kaynakla eşdeğer hedefli düzenlemelerle üretildi. Sıfırdan temiz derleme yapılmadı; erişilebilir paket deposu ile npm ci && node build.mjs gerekir. Testler regression19.log, unit19.log, cpu19.log, browser19.log, build19.log içinde; test19.mjs, cpu19.py ve browser19.py pakette. Donanımlı tarayıcıda görsel onay, fiziksel cihazlar ve 60 FPS hedefi açık. GitHub eski izometrik prototip değiştirilmedi. Sürüm görsel doğrulama adayıdır, tamamlanmış veya canlı dağıtılmış değildir.

## Fener 0.20 — 13 Aralık 2026 · Çifte Hamam ve çevresel dayanıklılık

- Ana-talimat.txt ve Ek-talimat.txt aynen korunuyor. İlk görsel aşama sürüyor; 8192 × 8192 m dünya koordinatları, 64 m parça düzeni, üçüncü şahıs kamera ve bağımsız çevrimdışı HTML korunmuştur. RPG sistemlerine geçilmedi, eski GitHub prototipi değiştirilmedi.
- Selvi Avlusu doğusundaki (1,2) 64 × 64 m parça Çifte Hamam olarak yeniden modellendi: dört sokak girişi, iki kubbeli ve içeriden gezilebilir hamam salonu, iki çinili su teknesi, iki açık revak, iki dinlenme bahçesi, sekiz selvi, 14 aydınlatma noktası. Duvar, sütun, tekne, bank ve ağaç sınırları fiziksel çarpışma dizinine, dört örtü yağmur/kamera örtü dizinine katıldı. Gerçek hamam suyu, buharı veya sıcaklık simülasyonu yok; yapı keşif amaçlıdır. Kubbeler prosedürel ağlardır, profesyonel harici model değildir. Harita, yer adı ve ayar kısayolu eklendi. Kısayoldan başlangıç (64,106); W ile avluya, yanlara dönerek salonlara girilebilir.
- Hamam tekneleri mevcut su shader'ında ayrı konum profili kullanır: iç mekânda yağmur ve musluk kaynaklı dalgalar kapatılır, hafif hareket korunur. Shader GPU üzerinde derlenemedi; yalnız kaynak eşleşmesi ve sözdizimi kontrol edildi.
- Yağmur parçacıkları yürüyüş sırasında dünya koordinatlarına göre sabitlenir ve yerel 26 m kutuda çift yönlü sarılır. 12 m üzeri ani yer değişiminde göreli kaydırma yapılmaz. Bu değişiklik görsel yağmur hareketi içindir, fiziksel yağış simülasyonu değildir.
- Yürüme ve rota kontrolü yüklenmiş parçaların gerçek üyeliğini denetler; geçersiz veya sonlu olmayan koordinatlar reddedilir. A* yaklaşık 465 KB maliyet tablosunu yeniden kullanır. Otomatik çözünürlük örnekleri 240 ile sınırlandı. Dokunmatik joystick tek pointer sahibine bağlandı, iptal ve odak kaybında sıfırlanır. Mobil gerçek cihaz çoklu dokunma testi yapılmadı.
- `node --check game.js`, `node test17.mjs`, `node test18.mjs`, `node test19.mjs`, `node test20.mjs` başarılı. Son test 1281 yağmur koordinat örneği, konum kaydırma, iki sürümde bölge ve fonksiyon eşleşmesi, shader kaynak ve arayüz kontrolleri içerir. Önceki 14 rota, 15 Selvi, 21 joystick örneği geçmiştir. `python cpu20.py` Chromium'da gerçek Three.js sahne nesneleri ve çizimsiz renderer taklidi ile 86 önceki kontrol, 9 Selvi, 16 Hazire, 22 Çifte Hamam ve 4 atmosfer denetimini geçirdi; ayrıca hareket, kamera, duraklatma, bağlam kaybı ve rota reddi senaryoları başarılı. Kontroller kısmen örtüşür, benzersiz toplam olarak raporlanmamalıdır. Yeni bölge rotası, dört giriş, iki salon erişimi, su teknesi engelleri, örtüler, ışıklar ve konum adı doğrulandı. `cpu20.log`, `unit20.log`, `browser20.log`, `build20.log` pakettedir.
- Normal Chromium ve SwiftShader seçeneklerinde WebGL 2 bağlamı yine oluşturulamadı; gerçek sahne görüntüsü ve FPS doğrulanmadı. `npm ci --offline --ignore-scripts` Three.js 0.187.0 önbellekte olmadığı için ENOTCACHED ile başarısız. Mevcut bağımsız HTML'e kaynakla eşdeğer değişiklikler uygulandı. `npm ci && node build.mjs` bağımlılık erişimi sağlandığında normal yeniden derleme yoludur. Yeni AI doku veya profesyonel karakter modeli üretilmedi. Görsel onay, donanımlı GPU testleri ve 60 FPS hedefi hâlâ açık; canlı dağıtım yapılmadı.

## Fener v0.20 — GitHub/Codex altyapı hazırlığı

- Mevcut kaynaklar ve ana/ek talimatlar korundu. Yeni oyun mekaniği veya görsel varlık eklenmedi. Ayrı özel GitHub deposuna yükleme için README, AGENTS.md, Codex kurulum komutları ve GitHub Actions derleme/WebGL iş akışı hazırlandı.
- Gerçek WebGL 2 bağlamı, sahne kontrolleri, dört konumun ekran görüntüsü ve tarayıcı hata raporu üreten Playwright smoke testi eklendi. Donanım FPS ölçümü değildir. Bu iş akışı henüz GitHub üzerinde çalıştırılmadı. Normal sohbetin bağlayıcısı yeni depo oluşturma veya Codex Cloud ayarı değiştirme işlemini sunmadığı için yükleme ve ortam oluşturma bekliyor.

## 13 Aralık 2026 — GitHub CI gerçek grafik doğrulaması

- Fener v0.20 ayrı herkese açık depoya aktarıldı. Ana ve ek talimatlar korundu; şifreli giriş kapsam dışı. İlk çalışma (49103330280) npm ci ve temiz derlemede başarılı, Playwright 1.57.0 ile Ubuntu 26.04 uyumsuzluğu nedeniyle tarayıcı kurulumunda başarısız oldu.
- İş akışı Ubuntu 24.04'e sabitlendi, test ve derleme dosyaları tetikleyiciye eklendi (cdbb151d86cf56b06235005671cd1896b0788bb9).
- [CI #2](https://github.com/kingdantes/istanbul-yedi-lanet-fener/actions/runs/49103401791) tamamı başarılı: npm ci, temiz derleme, Chromium, gerçek WebGL 2.0 (ANGLE/SwiftShader), sahne kontrolleri; tarayıcı hata listesi boş. fener.png, selvi.png, hazire.png, hamam.png, webgl-report.json ve temiz derlenmiş Fener.html [test arşivinde](https://github.com/kingdantes/istanbul-yedi-lanet-fener/actions/runs/49103401791/artifacts/16671432770) kayıtlı. Görseller bu oturumda piksel düzeyinde incelenmedi; 60 FPS veya donanım performansı doğrulanmadı. Codex Cloud ortamı kurulmadı; normal sohbetin yerel ağ/GPU kısıtları değişmedi. Görsel onay kapısı ve RPG mekanikleri için bekleme kuralı geçerlidir. Bu oturumda oyun kaynağı değiştirilmedi, canlı dağıtım yapılmadı.
