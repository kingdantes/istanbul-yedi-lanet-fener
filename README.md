# İstanbul: Yedi Lanet — Fener v0.20

Üçüncü şahıs açık dünya keşif prototipi. Eski izometrik depodan ayrıdır.

**Aktarım durumu:** Derleme ve grafik testi altyapısı bu depoya eklenmiştir. Oyun kaynağı, kilit dosyası, tasarım belgeleri ve görsel varlıkların aktarımı henüz tamamlanmadı. Bu nedenle temiz derleme ve WebGL 2 testi doğrulanmış değildir.

Görsel kalite açıkça onaylanmadan RPG mekaniklerine geçilmez. Şifreli giriş kapsam dışıdır.

Tam kaynak aktarıldığında Node.js 22 ile `npm ci && node build.mjs`, ardından `python -m pip install -r tests/requirements.txt`, `python -m playwright install --with-deps chromium` ve `python tests/webgl_smoke.py` çalıştırılır. GitHub Actions bu kontrolleri otomatik yapar. SwiftShader gerçek GPU performansını doğrulamaz. Canlı dağıtım yapılmaz.
