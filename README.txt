NOVA - AŞAMA 3 DOSYALARI

Dosyalar:
- index.html: Ana sayfa
- style.css: Tasarım ve açık tema stilleri
- script.js: Tema, SSS ve form doğrulama JavaScript kodları
- islem.php: POST formunu işler, verileri temizler ve onay sayfası gösterir
- kayitlar.txt: Form gönderimleri buraya eklenir

KURULUM / ÇALIŞTIRMA:
1. Bu dosyaları mevcut NOVA proje klasörüne kopyala.
2. Mevcut assets klasörünü ve içindeki görselleri silme; index.html bu klasörü kullanmaya devam eder.
3. PHP destekli yerel sunucu kullan (ör. XAMPP). Proje klasörünü htdocs içine koy.
4. Apache'yi başlat ve http://localhost/PROJE_KLASORU/ adresini aç.
5. Formu gönderince islem.php çalışır ve kayitlar.txt dosyasına kayıt ekler.

ÖNEMLİ: Live Server yalnızca HTML/CSS/JS gösterir; PHP çalıştırmaz. PHP kısmını test etmek için XAMPP gibi PHP destekli sunucu gerekir.


YENİ ÖZELLİK - YILDIZLI GEMİ KEŞFİ:
- Ana sayfadaki "Projeleri İncele" düğmesi yıldızlı keşif alanına gider.
- Haritadaki yıldızlardan birine tıklayınca rastgele bir deniz gemisi gösterilir.
- Gemi kartına tıklayınca geminin türü ve kullanım amacı hakkında kısa bilgi açılır.
- Görseller için mevcut assets klasöründeki container-ship.jpg, sailboat.jpg ve ferry.jpg dosyaları kullanılır.
- assets klasörünü proje klasöründe tutmayı unutma.
