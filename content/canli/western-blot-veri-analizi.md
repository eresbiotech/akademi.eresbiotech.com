{
  "title": "Western Blot: Temel Prensiplerden Veri Analizine",
  "seo_title": "Western Blot Uygulamalı Atölye | Merve Koçoğlu | ERES Akademi",
  "description": "İki canlı akşamda Western blot deneyini planlayın, gerçek makale görüntülerinden bant yoğunluğunu ölçün, normalizasyon ve temel istatistikle sonuçlarınızı yorumlayın.",
  "date": "2026-12-23T00:00:00+03:00",
  "draft": false,
  "type": "page",
  "url": "/canli/western-blot-veri-analizi/"
}

<p class="eyebrow">ERES AKADEMİ · AKRANDAN AKRANA UYGULAMALI ATÖLYE</p>

## Bir Western Blot görüntüsü aldınız. Peki bulgunuz bilimsel olarak ne kadar güvenilir?

Bir bant daha koyu göründüğünde, hedef proteinin düzeyi gerçekten artmış mıdır? Yoksa farklı protein yüklemesi, antikor özgüllüğü, doygunluk ya da arka plan sinyali mi sonucu etkiliyordur? Bir genin CRISPR-Cas9 ile silindiği bir deneyde, protein düzeyinde hangi kanıtı aramalısınız?

Western Blot, moleküler biyoloji ve biyokimya araştırmalarında proteinlerin tanımlanması ve göreli miktarlarının karşılaştırılması için temel yöntemlerden biridir. Ancak deneyin ürettiği görüntüyü güvenilir bilimsel veriye dönüştürmek, doğru protokol kadar doğru kontrol, ölçüm ve yorumlama ister.

Merve Koçoğlu ile iki canlı akşam boyunca **deneyin arkasındaki bilimsel mantığı, gerçek bir makaleye ait kırpılmamış blot görüntülerini ve sayısal veri analizini** bir araya getireceğiz. Bir protokolü ezberlemek yerine, neden her adımın yapıldığını ve verinizden hangi sonuçları güvenle çıkarabileceğinizi öğreneceksiniz.

**18 Ocak Pazartesi ve 22 Ocak Cuma 2027 · 19.00–22.00 (TSİ) · Canlı, çevrim içi · Toplam 6 saat (aralar dahil)**

**Normal kayıt ücreti: 2.100 TL (iki oturum için).**

<div data-ny-banner hidden style="background:#fff2e9;border:1px solid #b62a3c;padding:1rem;border-radius:12px;margin:1rem 0"><strong style="color:#a3192e">🎄 Yılbaşına özel kayıt · 1.500 TL</strong><p>31 Aralık 2026 saat 23.59’a kadar 600 TL avantaj. <a href="/yilbasi/" style="font-weight:800;color:#a3192e">Yeni yıl takvimini incele →</a></p></div>

<a class="btn btn-primary" href="/yilbasi/" data-ny-payment data-ny-normal-url="https://iyzi.link/AK-shA" data-ny-promo-url="https://iyzi.link/AK-sTw" data-ny-normal="Normal kayıt · 2.100 TL" data-ny-promo="Yılbaşına özel kaydol · 1.500 TL" style="display:inline-flex;min-height:44px;align-items:center">Güncel kayıt seçenekleri</a>

## Neden bu yönteme hâkim olmak önemli?

Laboratuvarda Western Blot yapıyor olmanız şart değil. Protein düzeyindeki kanıtları değerlendiren, moleküler mekanizmaları araştıran veya makalelerdeki blot figürlerini okuyan herkes için aşağıdaki ayrımlar kritik:

- **Özgüllük:** Beklediğiniz bant gerçekten hedef proteine mi ait? Antikorun hangi türde, hangi uygulamada ve hangi koşullarda doğrulandığını nasıl değerlendirirsiniz?
- **Deney tasarımı:** Pozitif, negatif ve yükleme kontrolleri farklı hangi soruları cevaplar? Üç teknik tekrar ile üç bağımsız biyolojik tekrar aynı bilimsel kanıtı sağlar mı?
- **Kantifikasyon:** Görüntü sinyalinin doygun olduğu durumda ölçüm neden yanıltıcıdır? Bir yükleme kontrolünün deney koşullarında değişmemesi neden önemlidir?
- **Bilimsel yorum:** Bir protein miktarındaki değişiklik, proteinin aktivitesinin veya hücre içi konumunun değiştiğini tek başına gösterir mi? İstatistiksel fark ve biyolojik anlamı nasıl ayırırsınız?

Bunlar yalnızca bir Western Blot protokolünün ayrıntıları değil; **tezinizde, laboratuvar projenizde ve makale değerlendirirken bilimsel kanıtın kalitesini sorgulamanızı sağlayacak beceriler.**

## Gerçek bir araştırma sorusu üzerinden çalışacağız

**Bir genin silindiğini protein düzeyinde nasıl doğrularız? Bir proteinin kaybı başka bir proteinin düzeyini etkiler mi?**

Vakamız, [Sherpa ve arkadaşları (2022), eLife 11:e77937](https://doi.org/10.7554/eLife.77937) çalışmasından geliyor. Araştırmacılar insan K562 hücrelerinde MAEA ve UBE2H genlerine yönelik CRISPR-Cas9 knockout modellerini inceleyerek protein düzeylerindeki değişimleri değerlendirdiler.

Makalenin paylaşılan ve [kırpılmamış Western Blot kaynak görüntülerini](https://elifesciences.org/articles/77937/figures) kullanarak, hangi bantların beklenmesi gerektiğini, görüntülerin ölçüme uygunluğunu ve kontrol gruplarına göre nasıl yorumlanabileceğini birlikte araştıracağız. İstatistik uygulaması ise eğitmenin üç tekrarlı, eğitim amaçlı oluşturduğu örnek veri setiyle yapılacak.

## 1. Oturum: Western Blot deneyini anlamak ve planlamak

**18 Ocak 2027 · 19.00–22.00**

### Protein kimliğinden antikor seçimine

- SDS-PAGE ve antikor temelli tespitin mantığı; moleküler ağırlık ve göreli protein miktarı.
- [UniProt](https://www.uniprot.org/) üzerinden MAEA ve UBE2H protein kayıtlarını inceleme: beklenen moleküler ağırlık, izoformlar ve bant konumunu etkileyebilecek modifikasyonlar.
- Gerçek antikor bilgi föyü okuma: uygulama, tür, hedef bölge ve doğrulama verileri. Sadece ürün adına bakmanın neden yeterli olmadığını tartışma.

### Deneyin her basamağı, bilimsel sonuca nasıl etki eder?

Protein izolasyonu ve BCA ile miktar tayininden örnek hazırlama, SDS-PAGE, membrana transfer, bloklama, primer/sekonder antikor, yıkama ve görüntülemeye kadar aşamaların amacını ve kontrol noktalarını ele alacağız.

### Ters giden blotları okumak

Zayıf ya da kayıp sinyal, yüksek arka plan, doymuş ve beklenmeyen bantlar gibi sık karşılaşılan sorunları makaledeki ham görüntüler üzerinden yorumlayacağız. Olası nedenleri tartışıp, deney tasarımı açısından hangi bilgilerin yeniden kontrol edilmesi gerektiğini değerlendireceğiz.

**Uygulama çıktınız:** Hedef protein kimlik kartı, antikor bilgi föyü değerlendirmesi ve deney grupları, kontroller, tekrarlar ve beklenen bant özelliklerini içeren deney planı.

## İki oturum arasında: Aktin üzerinden bilimsel mini ödev

Merve Koçoğlu'nun hazırladığı pekiştirme çalışmasında, bir ilacın insan hücrelerindeki beta-aktin miktarını azaltıp azaltmadığını sorgulayan örnek bir deney senaryosuyla karşılaşacaksınız.

- UniProt'ta ACTB'yi bularak doğru protein kaydını, kütlesini ve izoform bilgisini inceleyeceksiniz; beklenen bandı moleküler ağırlık belirteçleriyle ilişkilendireceksiniz.
- Örnek antikor bilgi föyünde Western Blot uygulamasına ve insan örneğine uygunluk gibi kanıtları arayacaksınız.
- Pozitif kontrol, negatif kontrol ve yükleme kontrolünü deneydeki rollerine göre eşleştireceksiniz.
- **Aktin sık kullanılan bir yükleme kontrolüyken, aktin miktarının kendisini araştıran bu deneyde neden uygun bir kontrol olmayabilir?** Biyolojik tekrar ile aynı örneğin tekrar ölçümünü nasıl ayırırsınız?
- Blotu görmeden önce beklediğiniz sonucu yazacak, ikinci oturumda öngörülerinizi birlikte tartışacaksınız.

Ödevi teslim etmeniz gerekmiyor. 22 Ocak'taki oturumun açılışında yanıtları birlikte değerlendireceğiz. Böylece ilk akşamda öğrendiğiniz yöntemlerin gerçek bir araştırma sorusuna nasıl dönüştüğünü deneyimleyeceksiniz.

## 2. Oturum: Bir Western Blot bandından bilimsel sonuca

**22 Ocak 2027 · 19.00–22.00**

### Görüntü okuma ve Fiji ile bant yoğunluğu ölçümü

- Moleküler ağırlık belirtecini, hedef bandı ve yükleme kontrolünü tanıma; bandın kaybolmasını kısmi azalmadan ayırt etme.
- Doygunluk ve doğrusal ölçüm aralığı gibi güvenilirlik kontrolleri.
- [ImageJ/Fiji](https://imagej.net/software/fiji/) ile görüntüyü hazırlama, tutarlı ölçüm alanları seçme, arka planı değerlendirme, hedef ve kontrol bantlarının yoğunluklarını ölçme.

### Normalizasyon: Bant yoğunluğu tek başına yeterli mi?

Excel veya Google Sheets ile hedef protein sinyalini yükleme kontrolüne göre normalize edecek ve kontrol grubuna göre ifade edeceğiz. Housekeeping proteinlerine ve toplam protein normalizasyonuna dayalı yaklaşımların farklarını, yükleme kontrolünün kararlılığını ve biyolojik/teknik tekrar ayrımını tartışacağız.

### jamovi ile deney tasarımına uygun istatistik ve grafik

Normalize edilmiş değerleri [jamovi](https://www.jamovi.org/) ortamına aktarıp eğitim amaçlı hazırlanmış üç tekrarlı örnek veri üzerinden normal ve knockout gruplarını karşılaştıracağız. İki grup için t-testi, çok grup için ANOVA gibi yöntemlerin hangi tasarım ve varsayımlarda uygun olabileceğini değerlendireceğiz. Grafiklerimizde bireysel veri noktalarını görünür kılarak, istatistiksel sonucun biyolojik anlamını ve belirsizliğini tartışacağız.

### Bilimsel raporlama

Kırpılmamış görüntülerin, moleküler ağırlık belirteçlerinin, yöntem bilgilerinin ve ölçüm sonuçlarının bilimsel çalışmada şeffaf sunumunu ele alacağız. Bir Western Blot verisinin neyi gösterdiğini ve neyi tek başına kanıtlayamayacağını ayırt edeceğiz.

**Uygulama çıktınız:** Ölçülen bant yoğunlukları tablosu, normalizasyon hesapları, örnek istatistiksel karşılaştırma, bireysel verileri içeren grafik ve bilimsel yorum.

## Kendi bilgisayarınızda çalışacağınız araçlar

| Araç | Uygulamadaki amacı |
| --- | --- |
| **UniProt** | Hedef protein kimliği, kütle ve izoform bilgisi |
| **Antikor bilgi föyü** | Antikor uygunluğu, özgüllük ve doğrulama kanıtları |
| **ImageJ/Fiji** | Görüntü inceleme ve bant yoğunluğu ölçümü |
| **Excel veya Google Sheets** | Ölçümleri düzenleme ve normalizasyon |
| **jamovi** | İstatistiksel karşılaştırma ve bilimsel grafikler |

Ücretli yazılım satın almanız gerekmiyor. Excel yerine Google Sheets kullanılabilir. Planlanan çalışma materyalleri: protein kimlik kartı, deney planlama kontrol listesi, ham blot görüntüleri, hazır ölçüm tablosu, normalizasyon şablonu, örnek istatistik veri seti ve sonuç yorumlama çalışma kâğıdı.

## Kimler mutlaka incelemeli?

- Moleküler biyoloji, genetik, biyoloji, biyokimya, biyoteknoloji, tıp ve ilgili yaşam bilimleri alanlarında öğrenim görenler.
- Yüksek lisans, doktora veya laboratuvar projelerinde protein düzeyindeki değişiklikleri anlamak isteyen araştırmacılar.
- Western Blot görüntülerini tez ve makalelerde okuyan ya da kendi deneyinin analizini daha güvenilir yürütmek isteyenler.

Önceden Western Blot ya da programlama deneyimi zorunlu değil. Protein ve antikor kavramlarına ilişkin temel biyoloji bilgisi yeterli. Bu canlı çevrim içi atölye fiziksel laboratuvar eğitiminin yerini tutmaz; deney planlama, veri analizi ve bilimsel yorumlama becerilerine odaklanır.

## Gereksinimler ve ön hazırlık

- Uygulamalar için Windows, macOS veya Linux işletim sistemli bir bilgisayar ve internet bağlantısı.
- Fiji ve jamovi'nin en geç **17 Ocak 2027 Pazar** gününe kadar kurulması önerilir. Kurulum rehberi eğitimden önce paylaşılacaktır.
- Excel veya Google Sheets erişimi. jamovi'nin tarayıcı sürümü de kullanılabilir.

## Atölye yürütücüsü: Merve Koçoğlu

Merve Koçoğlu ile laboratuvar deneyiminin araştırma tasarımına, dijital ölçümlere ve bilimsel sonuca nasıl yansıdığını iki canlı oturumda keşfedeceğiz. Kısa anlatımlar, örnek araştırma vakası, birlikte yapılan uygulamalar ve soru-cevapla öğrenme yolculuğumuz ilerleyecek.

**Bir sonraki Western Blot figürüne yalnızca bir görüntü olarak değil, sorgulayabileceğiniz bir bilimsel veri olarak bakmak istiyorsanız bu iki akşamı kaçırmayın.**

## Kayıt ve duyurular

İki oturum için <strong data-ny-price data-ny-normal="2.100 TL" data-ny-promo="1.500 TL · Normal fiyat 2.100 TL">güncel kayıt ücreti</strong>. <a href="/yilbasi/" data-ny-payment data-ny-normal-url="https://iyzi.link/AK-shA" data-ny-promo-url="https://iyzi.link/AK-sTw" data-ny-normal="Normal kayıt bağlantısı" data-ny-promo="Yılbaşına özel kayıt bağlantısı">Güncel kayıt seçenekleri</a>. Ödeme veya kayıt sorularınız için [WhatsApp’tan bize ulaşabilirsiniz](https://wa.me/905313780485).

<script src="/js/eres-yilbasi-fiyat.js" defer></script>
