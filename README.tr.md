[Deutsch](README.md) · [English](README.md#english-summary) · Türkçe

# MSY-Welt: 1000 karakterli simüle bir dünya

> **MSY-Welt, üretmeye başlamadan önce birbirinden çok farklı insanların fikrine nasıl tepki verebileceğini sana gösterir.**

*Bu, Almanca README'nin Türkçe çevirisidir. Dünyanın verileri (karakter kartları, kuruluş planı) ve araçların çıktıları Almancadır.*

MSY-Welt, gerçek insanlar gibi yaşayan **1000 karakterden oluşan kurgusal bir dünya**. Her karakterin bir mesleği ya da okulu, bir ailesi (bazıları birbiriyle evli, bazılarının çocuğu var), arkadaşları, dertleri ve sorunları, boş zamanı, bir telefonu ve oyun oynarken, internette gezinirken kendine has alışkanlıkları var. Karakterler Almanya'dan, Türkiye'den ve daha birçok ülkeden geliyor. Yüzde 70'i çoğu insan gibi içgüdüsüyle karar veriyor, yüzde 30'u ise bir yapay zekâ gibi soğukkanlı ve sistemli düşünüyor. **Hedef kitle yok**: Kimin neye ilgi duyduğu, karakterlerin kendi hayatından çıkıyor.

Dünyayı [MSY Studio](https://web.msystudio.com) kurdu. Başkaları da kullanabilsin ve birlikte geliştirebilsin diye açık. Neyin ne zaman ve neden değiştiği [CHANGELOG.md](CHANGELOG.md) dosyasında yazıyor (Almanca).

## Ne işe yarar

İnsanların deneyimleyeceği bir şey yapmadan önce (bir oyun, bir uygulama, bir web sitesi, bir logo, bir bölüm) farklı insanların buna nasıl tepki vereceğini bilmek istersiniz. Dünya bunun için [Claude Code](https://claude.com/claude-code) ile çalışan iki iş akışı sunar:

- **Entwicklungsrunde** (geliştirme turu, `werkzeug/entwicklungsrunde.js`): Dünyadan rastgele 100 karakter seçilir. Her birinin konuya dair bir havası vardır; bazıları susar, konuşanlar söz alır ve toplantı baştan sona canlandırılır. Rapor her görüşün **kimden geldiğini** ve karakterin **neden** öyle düşündüğünü bir cümleyle belirtir. Muhtemel kullanıcıların seslerini diğer karakterlerinkinden ayırır ve sonuçları **gruplara göre** de gösterir (aşağıya bakın).
- **Lebens-Simulation** (yaşam simülasyonu, `werkzeug/lebens-simulation.js`): Dünyadaki arkadaş çevreleri birkaç hafta yaşar. Buluşmalar olur ya da olmaz. Ürün oynanır ya da kullanılır, başka bir şey yapılır ya da hiçbir şey yapılmaz; her seferinde bir nedeni vardır. Seçilen akşamlar ayrıntılı olarak canlandırılır. Sonunda **ürünü gerçekten kimin kullandığı**, diğerlerinin neden kullanmadığı ve onun yerine ne yaptıkları ortaya çıkar.

Bunlara ek olarak **`werkzeug/runden-vergleich.mjs`** aracı iki geliştirme turunu yan yana koyar, örneğin A fikrini B fikrine karşı.

**Önemli:** Bunlar simüle edilmiş görüşlerdir, gerçek insanlar değil. Sonuçlar veri değil, ipucudur. Bunlara dayanarak karar verecek olan, simülasyonu önce gerçek test sonuçlarıyla, hem de sabit kurallara göre sınamalıdır (bkz. [Gerçek insanlarla karşılaştırma](#gerçek-insanlarla-karşılaştırma)). Gerçek insanlarla yapılan gerçek testler her simülasyondan üstündür.

## İçerik

| Klasör | İçerik |
|---|---|
| `welt/` | `bauplan.md` ve `bauplan.json` (dağılımlar, yerler, listeler, kaynaklar), `skelett.json` (haneler, evlilikler, çocuklar, arkadaşlık ağı), `kreise.json` (arkadaş çevreleri), `figuren-01.json` ile `figuren-10.json` arası (F0001–F0100 vb. karakter kartları), `index.json` (1000 karakterin hepsinin kısa listesi), `BEKANNTE-ABWEICHUNGEN.md` (dünyanın kuruluş planından ve gerçeklikten nerede saptığı) |
| `werkzeug/` | `entwicklungsrunde.js` ve `lebens-simulation.js` iş akışları, iki turu karşılaştıran `runden-vergleich.mjs`, üretici `welt-skelett.mjs`, denetim betikleri `welt-pruefen.mjs`, `welt-inhalt-pruefen.mjs` ve `bauplan-pruefen.mjs`, isim denetimi `namen-pruefen.mjs` (Wikidata üzerinden ünlü birinin bir karakterle aynı adı taşıyıp taşımadığına bakar; internet gerekir), dizin betiği `welt-index.mjs` |
| `vorlagen/` | `einblick-vorlage.md`: Karakterlere neyin söz konusu olduğunu tek sayfada, az metin, üç ila altı görsel ve bir sözcük listesiyle nasıl anlatacağınızı gösterir; doldurulmuş bir örnekle birlikte |
| `rueckmeldungen/` | Sakinlere, cevaplarından ne çıktığını anlatan geri bildirimler, ör. `2026-11-bewohner-umfrage.md` ([Türkçesi](rueckmeldungen/2026-11-bewohner-umfrage.tr.md)) |
| `CHANGELOG.md` | Değişiklik listesi: dünyada ve araçlarda neyin ne zaman ve neden değiştiği |
| `LICENSE`, `LICENSE-DATA.md` | Lisanslar: kod için MIT, veriler ve metinler için CC BY 4.0 (bkz. [Lisans](#lisans)) |
| `laeufe/` | yalnızca yerel: kendi çalıştırmalarınızın sonuçları, asla yüklenmez (`.gitignore`) |
| `privat/` | yalnızca yerel: özel listeler, ör. `ausschluss.json` (dünyanın vermediği isimler); asla yüklenmez (`.gitignore`). Klasör yoksa üretici ve denetim betikleri bu adımı bir uyarıyla atlar |

## Kullanım (Claude Code)

```
Workflow({scriptPath: '<pfad>/werkzeug/entwicklungsrunde.js', args: {
  welt: '<pfad>/welt', thema: '…', frage: '…', produkt: '…',
  material: ['<datei aus Nutzersicht>'], anzahl: 100, seed: 42,
  maxBilder: 8, wiederholen: false,          // wahlweise, siehe unten
  ausgabe: '<pfad>/laeufe/<projekt>/<datum>-<thema>',
  projektablage: '<ordner im eigenen, privaten Projekt>'   // wahlweise: Kopie des Berichts
}})
```

```
Workflow({scriptPath: '<pfad>/werkzeug/lebens-simulation.js', args: {
  welt: '<pfad>/welt', produkt: '…', version: '…', material: [ … ],
  wochen: 4, kreise: 8, abende: 3, seed: 42,
  maxBilder: 12, wiederholen: false,         // wahlweise, siehe unten
  ausgabe: '<pfad>/laeufe/<projekt>/<datum>-leben', projektablage: '…'
}})
```

Çıktı, yüklenmeyen `laeufe/` klasörüne gider. Saklamak istediklerinizi `projektablage` ile kendi projenize koyun.

**Malzeme:** Malzemeye en iyisi [vorlagen/einblick-vorlage.md](vorlagen/einblick-vorlage.md) şablonuna göre kısa bir tanıtımla başlamak: tek sayfa, az metin, üç ila altı görsel, bir sözcük listesi. Sakinlere daha önce soru sorduysanız, bir sonraki turda [rueckmeldungen/2026-11-bewohner-umfrage.md](rueckmeldungen/2026-11-bewohner-umfrage.md) gibi bir geri bildirimi malzeme olarak verebilirsiniz. Böylece karakterler önceki cevaplarından ne çıktığını bilir.

### Seçenekler

Tüm seçenekler ilgili iş akışının başında yazar. En önemlileri:

- **`maxBilder`** (varsayılan: geliştirme turunda 8, yaşam simülasyonunda 12, en küçük değer 1): Her ajanın malzemeden en fazla kaç görsel göreceği. Görsel daha fazlaysa, liste boyunca eşit dağılmış bir seçim yapılır; ilk ve son görsel her zaman dahildir, `material` içindeki sıra önemlidir. Her görsel en fazla bir kez açılır. Diğer dosyalar sınırlanmaz.
- **`wiederholen`** (varsayılan: kapalı): Aynı tur aynı karakterlerle, yaşam simülasyonunda aynı arkadaş çevreleriyle ikinci kez çalışır. Rapor, iki geçişin nerede örtüştüğünü ve nerede ayrıldığını gösterir. Böylece bir sonucun ne kadar sağlam olduğunu görürsünüz. 2. geçiş `<ausgabe>/durchgang-2/` altındadır. Çalıştırma yaklaşık iki kat tutar.
- **`bilderBeschreiben`** (yalnızca yaşam simülasyonu): Akşamlardan önce bir ajan malzemedeki her görseli tam bir kez betimler (çıktı klasöründe `bilder-beschreibung.md`). Oyun yöneticileri bu betimlemeyi okur ve sonra yalnızca `maxBilder` seçimindeki görselleri, yalnızca gerektiğinde ve her birini en fazla bir kez açar. Çok görsel olduğunda işe yarar; en iyisi `wochenOhneDateien: true` ile birlikte.
- **`sparModell`** ve **`sparEffort`** (yalnızca geliştirme turu): Yalnızca seçilen tüm karakterlerin ilk havası için geçerlidir (varsayılan `'sonnet'` ve `'medium'`; daha ucuzu ör. `'haiku'` ve `'low'`). Söz almalar, tartışma ve rapor olduğu gibi kalır.
- **`diskussionModell`**, **`diskussionEffort`**, **`berichtModell`**, **`berichtEffort`** (yalnızca geliştirme turu): Tartışma ve rapor için model ve düşünme çabası, ör. `'sonnet'` ve `'medium'`. Belirtilmezse ikisi de eskisi gibi oturumun modeliyle çalışır.
- **`spielleiterModell`**, **`spielleiterEffort`**, **`auswertungModell`**, **`auswertungEffort`**, **`beschreibenModell`**, **`beschreibenEffort`** (yalnızca yaşam simülasyonu): Akşamların oyun yöneticileri, değerlendirme ve görsel betimleme (`bilderBeschreiben`) için model ve düşünme çabası. Belirtilmezse eskisi gibi oturumun modeliyle çalışırlar. Daha zayıf bir model token tasarrufu sağlar, ama sahneleri ve raporu yüzeyselleştirebilir.

`maxBilder` ve `bilderBeschreiben`, karakterlerin malzemeyi nasıl algıladığını değiştirir. Birbiriyle karşılaştırdığınız ya da gerçek testlerle sınadığınız çalıştırmaları aynı ayarlarla yapın.

### Her zaman dahil

- **Gerekçe:** Karakter her görüşü için neden öyle düşündüğünü kısa bir cümleyle söyler (`begruendung` alanı). Bu, ilk hava ve söz alma için, yaşam simülasyonunda ise akşamdan sonraki görüş için geçerlidir. Rapor bu cümleyi görüşün yanında verir.
- **Gruplara göre:** Raporun ayrı bir bölümünde öğrenciler, çıraklar ve üniversite öğrencileri, çalışanlar, ebeveynler, 12 yaşından küçük çocuğu olan ebeveynler, emekliler, iş arayanlar ve diğerleri yer alır. Sayıları betik, karakter kartındaki alanlardan sayar (`status`, `kinder_ids`, `kleine_kinder`, `kinder_ausserhalb`); bunlar `zahlen.nach_gruppen` içinde durur. Her karakterin tam olarak bir yaşam durumu vardır; ebeveynler bunun yanında ayrıca sayılır. Küçük grupların söylediği pek bir şey ifade etmez.

### İki turu karşılaştırmak

```
node werkzeug/runden-vergleich.mjs --a <rohdaten.json> --b <rohdaten.json> --ausgabe <ordner> [--namen "Idee A" "Idee B"]
```

Araç iki geliştirme turunu yan yana koyar ve çıktı klasörüne `vergleich.md` ile tek başına açılabilen bir `vergleich.html` yazar. İlgiyi ve kullanma niyetini genel olarak ve yaşa göre, konuşanların en çok neyi beğenip neyden rahatsız olduğunu ve her iki turda da yer alan karakterlerden kimin fikrini değiştirdiğini gösterir (ham veride böyle bir alan varsa gerekçesiyle birlikte). Gruplar çok küçükse (5 karakterin altında) ve seçimler farklıysa bunu kendisi söyler. Yalnızca Node gerekir, internet gerekmez. Adil bir karşılaştırma için iki turu da aynı `seed` ve aynı ayarlarla çalıştırın.

## Gerçek insanlarla karşılaştırma

Dünyanın sonuçlarına güvenmeden önce bir çalıştırmayı gerçek bir testle (test akşamı, anket) karşılaştırırsınız. Karşılaştırma sonradan güzel gösterilmesin diye şu isabet kuralı geçerlidir. Kural **çalıştırmadan önce yazılı olarak belirlenir** ve sonra değiştirilmez.

**Önceden belirlenecekler**

- Gerçek bulguların listesi. Her bulgu için şunlar sabitlenir: **Öz** (tam olarak ne söylendi), **Kısmi** (aynı yön, ama belirsiz ya da genel) ve **Tersi**.
- Her bulgu için: Dünya bu bulguyu verilen malzemeyle görebilir mi? Göremiyorsa sayılmaz.
- İki taraf da aynı soruları alır.

**Bulgu başına değerlendirme**

- **İsabet:** Katılan karakterler özü fırsatların en az yarısında, en az iki kez söyler ve tersi daha seyrek geçer.
- **Kısmen isabet:** Öz ya da kısmi geçer, ama çok seyrek. Ya da öz ile tersi aşağı yukarı aynı sıklıktadır.
- **Iska:** geri kalan her şey; tersi, öz ile kısminin toplamından sıksa „tersiyle ıska".
- „Her şey çok kolay" gibi genel ifadeler en fazla kısmi sayılır. Her değerlendirme için birebir bir alıntı gerekir.

**Kim değerlendirir:** Çalıştırmaya katılmamış iki denetçi birbirinden bağımsız değerlendirir. Anlaşamazlarsa zayıf olan derece geçerlidir.

**Dünya ne zaman işe yarar:** İsabet 1, kısmen isabet 0,5, ıska 0 sayılır; gerçek bulgunun gücüne göre ağırlıklandırılır, alan başına (ör. anlama ya da eğlence).

- **İpucu olarak** dünya bir alanda 0,5'ten itibaren işe yarar; yeter ki en az bir güçlü bulgu isabet etmiş olsun ve hiçbiri tersiyle ıskalanmasın.
- **Ön eleme olarak** 0,6'dan itibaren işe yarar; yeter ki tüm güçlü bulgular en az kısmen isabet etmiş olsun, hem de art arda iki karşılaştırmada.
- Bunun altında dünya o soru için kullanılmaz.

Gerçek insanların kişisel verilerini içermeyen karşılaştırmalar katkı olarak memnuniyetle karşılanır (bkz. [CONTRIBUTING.tr.md](CONTRIBUTING.tr.md)).

## Katkıda bulunmak

Yeni karakterler, düzeltmeler, yeni yerler, daha iyi araçlar: Nasıl yapılacağı [CONTRIBUTING.tr.md](CONTRIBUTING.tr.md) dosyasında yazıyor. Gerçek kişiler ya da incitici klişeler içeren katkıları kabul etmiyoruz.

## Notlar

- **Her şey kurgu:** Dünyadaki bütün karakterler ve aileler kurgudur, okulları ve işyerleri de öyle. Üniversiteler ve kamu kurumları bunun dışındadır (bir sonraki madde). Yaşayan ya da ölmüş kişilerle benzerlikler ve gerçek okul ya da şirketlerle örtüşmeler tesadüftür, kasıtlı değildir.
- **Gerçek yerler ve kurumlar:** Yerler, semtler, sokaklar ve üniversiteler gerçektir; Alman Silahlı Kuvvetleri (Bundeswehr) ve diğer ordular, hastaneler, mahkemeler, polis, resmî daireler ve havalimanları gibi kamu kurumları da öyle. Karakter kartlarında bunlar hakkında söylenen her şey kurgudur. Kuruluş planındaki yer tanımları kaba özetler ve tahminlerdir.
- **Dünya nasıl oluştu:** Dağılımlar kamuya açık istatistiklere dayanır (bkz. [Kaynaklar](welt/bauplan.md#quellen-lizenzen-und-namensnennung)). Karakter kartları yapay zekâ dil modelleriyle yazıldı ve denetim betikleriyle kontrol edildi. Gerçek insanlarla yapılmış anketlere ya da gerçek insanların verilerine dayanmazlar.
- **Markalar:** Adı geçen oyunlar, uygulamalar, cihazlar ve markalar sahiplerine aittir. MSY-Welt'in onlarla hiçbir bağı yoktur.
- **18 yaş altı karakterler:** Dünyada 12 ile 17 yaş arası 132 karakter var. Reşit olmayanlara sunulmaması gereken ürünleri (ör. kumar, alkol ya da 18 yaş üstü içerik) sınayan, bu karakterlerin seslerini değerlendirmenin dışında bırakır.
- **Gerçek veri yok:** İş akışlarına gerçek insanların kişisel verilerini içeren malzeme vermeyin.
- **Bir şey mi tanıdınız?** Dünyada kendini, başka birini ya da bir kurumu tanıdığını düşünen, bir issue açarak ya da [künyedeki](https://web.msystudio.com/impressum) iletişim bilgileri üzerinden bize ulaşabilir. İlgili yeri inceleyip değiştiririz.

## Lisans

- `werkzeug/` içindeki **kod**: [MIT Lisansı](LICENSE).
- **Veriler ve metinler** (`welt/`, `vorlagen/` ve `rueckmeldungen/` içindeki her şey ile bu belgeler): [Creative Commons Atıf 4.0 Uluslararası (CC BY 4.0)](LICENSE-DATA.md).

Her şeyi ticari amaçla da dahil olmak üzere kullanabilir, değiştirebilir ve paylaşabilirsiniz. Koşul, kaynak göstermektir, örneğin: *„MSY-Welt", MSY Studio, CC BY 4.0*, bu projeye bağlantıyla birlikte. Yaptığınız değişiklikleri belirtin. MSY Studio, kendi çalıştırmalarınızın sonuçları üzerinde hiçbir hak talep etmez.

**İstisnalar:**
- **Kaynaklardan alınan değerler:** İstatistiklerden alınan sayılar için ayrıca yayıncılarının koşulları geçerlidir; özellikle kuruluş planındaki BM verileri (CC BY 3.0 IGO) ve Statcounter değerleri (CC BY-SA 3.0) için. Ayrıntılar ve gerekli kaynak gösterimi [welt/bauplan.md](welt/bauplan.md#quellen-lizenzen-und-namensnennung) dosyasında yazıyor.
- **Ad ve logo:** „MSY Studio" adı ve MSY Studio logosu lisansların kapsamında değildir. MSY Studio'nun başka bir projenin arkasında durduğu ya da onu desteklediği izlenimini uyandıracak şekilde kullanılamazlar. Lisansa göre kaynak gösterme yükümlülüğü bundan etkilenmez.

## Durum

**Yayımlanan:** Dünyanın 1.0 sürümü, kesim tarihi 07.11.2026. Araçlarda ve belgelerde yapılan, henüz yayımlanmamış daha yeni değişiklikler [CHANGELOG.md](CHANGELOG.md) dosyasında yazıyor. Dünyanın kuruluş planından ve gerçeklikten nerede saptığı [welt/BEKANNTE-ABWEICHUNGEN.md](welt/BEKANNTE-ABWEICHUNGEN.md) dosyasında (Almanca).

Yayıncı: MSY Studio · [Künye (Impressum)](https://web.msystudio.com/impressum) (MSY Studio'nun GitHub'daki varlığı için de geçerlidir)
