# HYS Personel - HR Dashboard

React + TypeScript + Vite tabanlı bu panel, HYS insan kaynaklarının günlük PDKS raporlarını modern ve koyu temalı bir arayüzde izlemesi için hazırlandı. Backend olarak `https://b2c.hysavm.com.tr:4500/api` kullanılır ve tüm API çağrıları `src/api/hys.ts` üzerinden yönetilir.

## Özellikler
- Genel Bakış ekranında tarih ve mağaza filtreleri, özet kartları, mağaza bazlı sütun grafiği ve geç gelenler tablosu
- Şube Bazlı Rapor ekranında toplu tablo, satır içi detaylar ve vardiya bilgisi isteğe bağlı yükleme
- Personel Detay ekranında TC/ad bazlı arama, kaydırmalı drawer ve mock yoklama özeti
- TailwindCSS ile koyu zemin + turuncu vurgu teması, responsive layout ve skeleton loader bileşenleri
## Klasör Yapısı
```
hr-dashboard/
├── src/
│   ├── api/        # Axios tabanlı API istemcisi
│   ├── components/ # Sidebar, kartlar, tablolar, drawer vb.
│   ├── hooks/      # Veri çekme için custom hook'lar
│   ├── pages/      # Dashboard, şube raporu, personel detay
│   ├── config.ts   # BASE_API_URL ve sabitler
│   └── types/      # Tip tanımları
```

## Geliştirme
Projeyi çalıştırmadan önce bağımlılıkları kurmayı unutmayın.

```
npm install
npm run dev
npm run build
```
# hys-personel-web-panel
# hys-personel-web-panel
