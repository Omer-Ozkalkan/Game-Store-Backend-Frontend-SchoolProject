<p align="center">
  <img src="docs/screenshots/logo.svg" alt="GameStore Logo" width="380" />
</p>

# 🎮 GameStore — Digital Game Store (School Project)

> **🇹🇷 Türkçe açıklama aşağıdadır / 🇬🇧 English description is below.**

---

## 🇬🇧 English

A clean, full-stack **Digital Game Store** web application built with **Spring Boot**, **MySQL**, and **Vue 3** as a 3rd-year university software engineering project.

### ✨ Features
- **Game Catalog (Store):** Browse games in a dark-mode card grid, search by title/genre/developer, filter by genre, publish new games, or delete games.
- **USD Wallet System:** Players have a USD balance (`$`). Purchases deduct from the wallet with insufficient-balance validation, and refunds automatically return the amount.
- **Player Library & Playtime:** View owned games, purchase date, total library value, and track hours played with a **Play (+1h)** button.
- **Players & Developers Management:** Register and delete players or game studios (`CascadeType.REMOVE` cleans up related records).
- **Modern Dark UI:** Responsive layout with tab navigation, toast notifications, and zero build step (Vue 3 via CDN).

### 🛠️ Tech Stack
- **Backend:** Java 17, Spring Boot 4.1.1 (Web, Spring Data JPA, DevTools), SpringDoc OpenAPI (Swagger UI)
- **Database:** MySQL 8
- **Frontend:** HTML5, CSS3, Vue 3 (Global CDN)

### 🚀 Setup & Run
1. Make sure **MySQL** is running on `localhost:3306`.
2. Copy `src/main/resources/secrets.properties.example` as `src/main/resources/secrets.properties` and enter your MySQL password:
   ```properties
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
   *(If your MySQL username is not `root`, set `DB_USERNAME` or update `application.properties`.)*
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
4. Open **http://localhost:8080** in your browser.
   *(Swagger API Docs: `http://localhost:8080/swagger-ui.html`)*

### 📸 Screenshots

#### Store — Game Catalog & Filtering
Browse all published games, filter by genre or search query, see `Owned` badges for the active player, and buy/refund/delete games directly from cards.
![Store View](docs/screenshots/store.png)

#### Library — Owned Games, Wallet & Playtime
Shows the active player's wallet balance, owned game count, total playtime, quick USD top-up controls (`+$100`, `+$500`, or custom), purchase date, and **Play (+1h)** tracking.
![Library View](docs/screenshots/library.png)

#### Players — Account & Balance Management
Create new players with a starting USD balance, switch the active player, or remove players.
![Players View](docs/screenshots/players.png)

#### Developers — Studio Management
Register game studios with their country and view how many games each studio has published.
![Developers View](docs/screenshots/developers.png)

---

## 🇹🇷 Türkçe

**Spring Boot**, **MySQL** ve **Vue 3** kullanılarak geliştirilmiş; sade, anlaşılır ve modern arayüzlü bir **Dijital Oyun Mağazası** (3. sınıf üniversite) projesidir.

### ✨ Özellikler
- **Oyun Kataloğu (Store):** Karanlık tema (Dark Mode) kart tasarımıyla oyunları görüntüleme, isim/tür/geliştiriciye göre arama, türe göre filtreleme, yeni oyun ekleme ve silme.
- **USD Cüzdan Sistemi:** Her oyuncunun USD (`$`) bakiyesi bulunur. Satın alımda yetersiz bakiye kontrolü yapılır; iade (`Refund`) edildiğinde tutar cüzdana geri yatırılır.
- **Kütüphane & Oynama Süresi:** Seçili oyuncunun sahip olduğu oyunları, satın alma tarihini, toplam kütüphane değerini ve **Play (+1h)** butonuyla artan oynama süresini takip etme.
- **Oyuncu & Geliştirici Yönetimi:** Yeni oyuncu ve oyun stüdyosu ekleme/silme (`CascadeType.REMOVE` ile ilişkili kayıtlar otomatik temizlenir).
- **Modern Arayüz:** Sekmeli yapı, sağ altta toast bildirimleri, mobil uyumlu tasarım ve ek derleme aracı gerektirmeyen Vue 3 (CDN) entegrasyonu.

### 🛠️ Kullanılan Teknolojiler
- **Backend:** Java 17, Spring Boot 4.1.1 (Web, Spring Data JPA, DevTools), SpringDoc OpenAPI (Swagger UI)
- **Veritabanı:** MySQL 8
- **Frontend:** HTML5, CSS3, Vue 3 (CDN)

### 🚀 Kurulum ve Çalıştırma
1. Bilgisayarınızda **MySQL** servisinin (`localhost:3306`) çalıştığından emin olun.
2. `src/main/resources/secrets.properties.example` dosyasını `src/main/resources/secrets.properties` adıyla kopyalayıp kendi MySQL şifrenizi yazın:
   ```properties
   spring.datasource.password=MYSQL_SIFRENIZ
   ```
   *(MySQL kullanıcı adınız `root` değilse `DB_USERNAME` ortam değişkenini ayarlayın veya `application.properties` dosyasını güncelleyin.)*
3. Projeyi çalıştırın:
   ```bash
   ./mvnw spring-boot:run
   ```
4. Tarayıcıdan **http://localhost:8080** adresine gidin.
   *(Swagger API Dokümantasyonu: `http://localhost:8080/swagger-ui.html`)*

### 📸 Ekran Görüntüleri

#### Store — Oyun Kataloğu ve Filtreleme
Yayınlanan tüm oyunları kart görünümünde listeler; tür filtresi, anlık arama, aktif oyuncunun sahip olduğu oyunlar için `Owned` rozeti ve hızlı satın alma/iade/silme butonları sunar.
![Store Ekranı](docs/screenshots/store.png)

#### Library — Kütüphane, Cüzdan ve Oynama Süresi
Aktif oyuncunun bakiyesini, sahip olduğu oyun sayısını, toplam oynama süresini, hızlı bakiye yükleme (`+$100`, `+$500` veya özel tutar) panelini, satın alma tarihini ve **▶ Play (+1h)** butonunu gösterir.
![Library Ekranı](docs/screenshots/library.png)

#### Players — Oyuncu ve Bakiye Yönetimi
Başlangıç bakiyesiyle yeni oyuncu ekleme, aktif oyuncuyu tek tıkla değiştirme ve oyuncu silme işlemlerini içerir.
![Players Ekranı](docs/screenshots/players.png)

#### Developers — Geliştirici / Stüdyo Yönetimi
Oyun stüdyolarını ülke bilgisiyle kaydetmeyi, her stüdyonun yayınladığı oyun sayısını görmeyi ve stüdyo silmeyi sağlar.
![Developers Ekranı](docs/screenshots/developers.png)
