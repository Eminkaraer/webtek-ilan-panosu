# Staj ve İş İlanı Panosu

**Hazırlayan:** Mehmet Emin Karaer  
**Yayın adresi:** https://eminkaraer.github.io/webtek-ilan-panosu/

## Proje hakkında

Sakarya Üniversitesi öğrencilerinin staj ve iş ilanlarını tek sayfada inceleyebilmesi için hazırlanmış, HTML, CSS ve JavaScript tabanlı bir web uygulamasıdır. İlanlar JSON dosyasından yüklenir; kullanıcılar alan ve metin aramasıyla ilanları süzebilir, ilgilendikleri ilanları tarayıcıdaki LocalStorage alanında saklayabilir ve örnek başvuru formunu doldurabilir.

## Geliştirme adımları

- **Adım 0:** GitHub üzerinde `webtek-ilan-panosu` deposu oluşturuldu.
- **Adım 1:** Türkçe dil ayarlı, anlamsal HTML sayfa iskeleti hazırlandı.
- **Adım 2:** Zorunlu alanlar, HTML5 doğrulaması ve gönderim sonrası bilgilendirme içeren başvuru formu eklendi.
- **Adım 3:** CSS özel değişkenleriyle öğrenci numarasından hesaplanan 63 tonu ana renk olarak tanımlandı.
- **Adım 4:** İlanlar için duyarlı CSS Grid yerleşimi hazırlandı.
- **Adım 5:** İlanlar JSON dosyasından Fetch API ile yüklenir hale getirildi; toplam 10 ilan eklendi.
- **Adım 6:** Alan filtresi ve firma/pozisyon araması birlikte çalışacak şekilde eklendi.
- **Adım 7:** Başvuracaklarım listesi LocalStorage üzerinde saklanır hale getirildi.
- **Adım 8:** Veri getirme işlemi `veri.js` ES modülüne ayrıldı; `app.js` bu modülü import eder.

## Yapay zekâ kullanımı

Yapay zekâ, ödev yönergesini anlamak, dosya iskeletlerini oluşturmak ve kodları açıklamak amacıyla destek aracı olarak kullanıldı. Kodların çalıştırılması, test edilmesi ve son kontrolü öğrenci tarafından yapılmalıdır.

## Çalıştırma

Projeyi bir yerel geliştirme sunucusu üzerinden açın. `file://` ile açıldığında Fetch API ve JavaScript modülleri çalışmayabilir. GitHub Pages üzerinden yayınlanabilir.
