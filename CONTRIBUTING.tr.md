# MSY-Welt'e katkıda bulunmak

> **MSY-Welt, üretmeye başlamadan önce birbirinden çok farklı insanların fikrine nasıl tepki verebileceğini sana gösterir.** Bunu daha iyi yapabilmesi için sen de yardım et.

*Bu, Almanca [CONTRIBUTING.md](CONTRIBUTING.md) dosyasının Türkçe çevirisidir. İki metin arasında fark olursa Almancası geçerlidir.*

Yardım etmek istediğin için teşekkürler. Şöyle işliyor:

## Neler memnuniyetle karşılanır

- **Düzeltmeler:** Bir karakter yaşına, yerine ya da mesleğine uymuyor, bir aile birbirini tutmuyor, bir metin anlaşılmıyor.
- **Daha fazla çeşitlilik:** dünyada eksik olan yeni yerler, meslekler, okul türleri, yaşam durumları ya da diller.
- **Yeni karakterler:** Ağa uymaları, yani aile, arkadaşlar ve arkadaş çevreleriyle bağlantılı olmaları gerekir.
- **Daha iyi araçlar:** denetim betikleri, üretici, iş akışları.
- **Gerçek insanlarla karşılaştırma:** Simülasyon ile gerçek test sonuçları arasındaki karşılaştırmalar, gerçek insanların kişisel verileri olmadan. Bunlar [README](README.tr.md#gerçek-insanlarla-karşılaştırma) dosyasındaki, çalıştırmadan önce yazılı olarak belirlenen isabet kuralına uyar.
- **Şablonlar ve geri bildirimler:** `vorlagen/` içinde daha iyi ya da çevrilmiş şablonlar (ör. `vorlagen/einblick-vorlage.md` şablonuna göre bir tanıtım) ve `rueckmeldungen/` içinde sakinlere yönelik, sade dille yazılmış, gerçek kişi içermeyen geri bildirimler.

## Karakterler için kurallar

1. **Yalnızca kurgu.** Gerçek ya da ünlü kişiler yok, gerçek insanların kişisel verileri (adresle birlikte isimler, iletişim bilgileri, hesaplar, fotoğraflar) yok. Kapı numaralı sokak adresleri yok.
2. **Gerçek işyerleri ve okullar mekân olarak kullanılmaz.** İşverenler, okullar ve işyerleri kurgudur. Yeni bir ismi önce internette kısaca araştır: Aynı yerde ya da yakınında bu isimde bir okul ya da firma varsa başka bir isim seç. Gerçek yerler, semtler, sokaklar ve üniversiteler yer alabilir. Bu, Alman Silahlı Kuvvetleri (Bundeswehr) ve diğer ordular, hastaneler, mahkemeler, polis, resmî daireler ve havalimanları gibi kamu kurumları için de, çalışma ya da öğrenim yeri olarak da geçerlidir. Ama bunlar hakkında gerçekmiş gibi algılanabilecek iddialarda bulunma.
3. **Adı geçen işyerleri, okullar ya da kurumlar hakkında suçlayıcı hiçbir şey yok.** Hukuka aykırılıkları (ör. kayıt dışı çalıştırma, reşit olmayanlar dahil), yöneticilerin ya da öğretmenlerin mobbing veya ayrımcılığını, iflası, kapanmayı, satışı ya da işten çıkarmaları asla adı olan bir işyerine, okula ya da kuruma yükleme; isim kurgu olsa bile: Böyle bir yer gerçekten varsa, ortaya gerçek bir işyeri hakkında bir iddia çıkar. Bir karakter böyle bir şey yaşıyorsa, karakterin tüm bilgilerinde, `welt/skelett.json` dahil, işyeri, okulu ya da kurumu için yalnızca genel bir tanım kullanılır, örneğin „bir büfede", „bir inşaat firmasında" ya da „okulunda". Genel tanım da belirli bir işyerine işaret etmemeli; örneğin orada tek hastane varsa „buradaki hastane" demek olmaz.
4. **Markalar yalnızca ürün olarak.** Oyunlar, uygulamalar, cihazlar ve platformlar bir karakter onları kullanıyorsa anılabilir. Markaları ya da firmaları küçük düşürmek yok.
5. **İncitici klişeler yok.** Her karakter, çelişkileriyle birlikte inandırıcı bir bireydir ve asla koca bir grubun temsili değildir.
6. **Saygı:** Hastalık, yoksulluk, aile içi çatışmalar ve diğer hassas yaşam durumları nesnel ve onurlu bir şekilde anlatılır. İlişkide şiddet, istismar ve intihar dünyada verilmez.
7. **Çocukların korunması:** 18 yaş altı karakterlerde cinsel içerik ve yetişkinlerle romantik ilişki yoktur. Alkol, uyuşturucu, şiddet ve kumar bu karakterlerde özendirilmez.
8. **Başkalarının metinleri yok.** Her şeyi kendin yaz: makalelerden, kitaplardan, Vikipedi'den ya da şarkı sözlerinden pasajlar yok. İstatistiklerden alınan sayılar yalnızca kuruluş planının kaynaklarına (`welt/bauplan.json`, `quellen[]`: başlık, yayıncı, URL, erişim tarihi, `lizenz` altında koşullar) ve `welt/bauplan.md` dosyasına kayıtla birlikte.
9. **Şemaya uy:** Alanlar `welt/figuren-*.json` dosyalarındaki gibi. İlişkiler iki taraflı olmalı: Evli olan biri eşinde de görünür.
10. **Denetle:** Göndermeden önce `node werkzeug/welt-pruefen.mjs` ve `node werkzeug/welt-index.mjs` betiklerini hatasız çalıştır. Karakterlerin yeni isimlerini önceden `node werkzeug/namen-pruefen.mjs --namen <datei>` (her satırda bir isim, internet gerekir) ve kısa bir web aramasıyla kontrol et: Bir isim daha çok tanınmış bir kişiyle özdeşleşiyorsa başka bir isim seç.

## Süreç

1. İstekler ve hatalar için GitHub'da bir **issue** aç.
2. Değişiklikler için kısa bir gerekçe ve denetim betiğinin sonucuyla birlikte bir **pull request** gönder. Değişikliği [`CHANGELOG.md`](CHANGELOG.md) dosyasında „Noch nicht veröffentlicht" (henüz yayımlanmadı) başlığının altına yaz: tarih, ne, neden, hangi dosyalar. Değişiklik iş akışlarının çalışma şeklini ya da dünyanın kendisini değiştiriyorsa, eski ve yeni çalıştırmaların hâlâ karşılaştırılabilir olup olmadığını da ekle.
3. MSY Studio katkıyı inceler (içerik, saygı, şema, ağ, haklar) ve onu alır ya da sorularıyla geri döner.

## Katkılarının lisansı

Katkılar projeyle aynı lisanslar altındadır:

- **Kod** (`werkzeug/`): MIT, bkz. [`LICENSE`](LICENSE).
- **Veriler ve metinler** (`welt/`, belgeler): CC BY 4.0, bkz. [`LICENSE-DATA.md`](LICENSE-DATA.md).

Pull request göndererek, katkıyı kendin oluşturduğunu ya da bu lisanslar altında paylaşma hakkın olduğunu ve başkalarının haklarını ihlal etmediğini onaylamış olursun.

## Yüklenmeyecekler

Kendi çalıştırmalarının sonuçları (`laeufe/`), özel listeler (`privat/`), kişisel veriler ve erişim bilgileri projeye girmez.

## Bir şey mi tanıdın?

Dünyada kendini, başka birini, bir okulu, bir firmayı ya da bir kurumu tanıdığını düşünen, bir issue açarak ya da [künyedeki](https://web.msystudio.com/impressum) iletişim bilgileri üzerinden bize ulaşabilir. MSY Studio ilgili yeri inceler ve değiştirir.
