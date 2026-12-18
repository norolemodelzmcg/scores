# scores

Mobil uyumlu futbol ve basketbol canlı skor arayüzü.

Bu sürüm test amaçlı örnek maç verileri kullanır. Futbol kapsamı Süper Lig’den TFF Bölgesel Amatör Lig’e kadar genişler; basketbol Süper Lig ve TBL’yi kapsar. Takım adına tıklayınca oyuncu paneli açılır.

Gerçek anlık veriler için API sağlayıcısına sunucusuz bir proxy eklenmelidir; API anahtarı tarayıcıya açık bırakılmamalıdır.

## Yerel çalıştırma

```bash
python3 -m http.server 8080
```

Ardından `http://localhost:8080` adresini açın.
