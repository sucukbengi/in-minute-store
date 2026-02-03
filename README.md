# In Minute Store (MVP)
Shopify mağazalarını birkaç dakikada demo içerikle ayağa kaldıran e-ticaret otomasyon MVP’si.

## Bu proje neyi kanıtlıyor?
Bu repo, ilandaki gereksinimleri “biliyorum” değil “uyguluyorum” şeklinde gösterir:

- **TypeScript**: Backend (NestJS) + Frontend (Next.js) tamamen TypeScript.
- **NestJS**: Modüler yapı (shops, setup, shopify, health).
- **Next.js + React + Tailwind CSS**: Modern dashboard + progress UI.
- **PostgreSQL + Prisma ORM**: Shop / SetupJob / SyncLog tabloları, migration akışı.
- **RESTful API**: /shops/connect, /setup/run, /setup/status, /health.
- **Docker & Docker Compose**: PostgreSQL tek komutla ayağa kalkar.
- **Git/GitHub**: Conventional commit düzeni + roadmap.

## MVP Akışı
1) Kullanıcı Shopify mağaza domain + **Admin API Access Token** ile bağlanır.
2) Dashboard’da “Run Setup” çalıştırır.
3) Sistem otomatik:
   - 3 sayfa oluşturur (About/Shipping/Contact)
   - 6 demo ürün oluşturur
   - 1 koleksiyon oluşturur ve ürünleri eklemeye çalışır
4) Job progress dashboard’da görünür.
5) SyncLog ile aksiyonlar DB’ye kaydolur.

> Not: OAuth/embedded app “v2 Roadmap” olarak planlandı.

## Kurulum (Local)
### 1) Env
Root’ta `.env.example` → `.env` yap ve düzenle.

### 2) Postgres
```bash
docker compose up -d
