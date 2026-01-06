# T.C. İSTANBUL RUMELİ ÜNİVERSİTESİ
# MÜHENDİSLİK VE DOĞA BİLİMLERİ FAKÜLTESİ

---

# KİŞİSEL PORTFOLYO WEB UYGULAMASI: MİMARİ TASARIM VE İMPLEMENTASYON RAPORU

**ARDA ŞENGÜL**

**BLG331 WEB TEKNOLOJİLERİ DÖNEM PROJESİ RAPORU**

**Öğr. Gör. MUHAMMET SAİT AĞ**

**İSTANBUL - 2 Ocak 2026**

---

## İÇİNDEKİLER

1. [GİRİŞ VE PROJE TANIMI](#1-giriş-ve-proje-tanımı)
2. [KULLANILAN TEKNOLOJİLER VE KÜTÜPHANELER](#2-kullanılan-teknolojiler-ve-kütüphaneler)
3. [MİMARİ VE DOSYA YAPISI](#3-mimari-ve-dosya-yapısı)
4. [UYGULAMA DETAYLARI VE FONKSİYONEL ÇÖZÜMLER](#4-uygulama-detayları-ve-fonksiyonel-çözümler)
5. [TEKNİK ÇÖZÜMLER VE ALGORİTMALAR](#5-teknik-çözümler-ve-algoritmalar)
6. [GEREKSİNİM KARŞILAMA ANALİZİ](#6-gereksinim-karşılama-analizi)
7. [SONUÇ](#7-sonuç)
8. [EKLER](#8-ekler)

---

## 1. GİRİŞ VE PROJE TANIMI

### 1.1. Proje Amacı

Bu rapor, BLG331 Web Teknolojileri dersi kapsamında geliştirilen kişisel portfolyo web uygulamasının teknik detaylarını, mimari yapısını ve kullanılan teknolojileri belgelemektedir. Projenin temel amacı; modern web teknolojileri (React 19.2, Vite 7.2) kullanılarak, kullanıcının projelerini, teknik yeteneklerini ve profesyonel geçmişini sergileyebileceği, aynı zamanda tema (Dark/Light) ve dil (TR/EN) desteği gibi dinamik özellikler barındıran ölçeklenebilir bir web uygulaması geliştirmektir.

### 1.2. Proje Kapsamı

Geliştirilen uygulama, React kütüphanesi üzerine inşa edilmiş olup, **Tek Sayfa Uygulaması (SPA - Single Page Application)** mimarisine sahiptir. Proje kapsamında aşağıdaki temel modüller hayata geçirilmiştir:

- **Dinamik içerik yönetimi** sağlayan JSON tabanlı veri yapısı
- **Kullanıcı deneyimini (UX)** artıran CSS geçiş animasyonları
- **Cihaz bağımsız (Responsive)** tasarım
- **Form validasyonu** içeren iletişim modülü
- **Dark/Light tema** ve **TR/EN çoklu dil** desteği

### 1.3. Proje Özellikleri Özeti

| Özellik | Açıklama |
|---------|----------|
| Toplam Sayfa Sayısı | 5 adet (Ana Sayfa, Hakkımda, Yetenekler, Projeler, İletişim) |
| Toplam Component Sayısı | 14 adet UI bileşeni |
| Proje Sayısı | 6 adet farklı proje |
| Yetenek Sayısı | 11 adet yetenek, 3 kategori |
| Dil Desteği | Türkçe ve İngilizce |
| Tema Desteği | Açık (Light) ve Koyu (Dark) |

---

## 2. KULLANILAN TEKNOLOJİLER VE KÜTÜPHANELER (Tech Stack)

### 2.1. Çekirdek Teknolojiler

#### React (v19.2.0)
Kullanıcı arayüzünü bileşen bazlı (component-based) bir yapıda oluşturmak için kullanılmıştır. React 19'un sunduğu gelişmiş hook yapıları (`useState`, `useEffect`, `useContext`) ile durum yönetimi ve yan etkiler optimize edilmiştir.

**Kullanım Alanları:**
- Component tabanlı UI mimarisi
- Hook'lar ile state yönetimi
- Context API ile global state yönetimi

#### Vite (v7.2.4)
Proje iskeletinin oluşturulması ve modül paketleme (bundling) işlemleri için Webpack yerine, çok daha hızlı HMR (Hot Module Replacement) sunan Vite tercih edilmiştir.

**Avantajları:**
- Anlık Hot Module Replacement (HMR)
- Hızlı geliştirme sunucusu
- Optimize edilmiş production build
- Modern ES modülleri desteği

#### React Router DOM (v7.11.0)
SPA mantığında sayfalar arası geçişleri yönetmek için kullanılmıştır. `BrowserRouter` ve `Routes` yapıları ile sanal rotalar tanımlanmıştır.

**Tanımlanan Rotalar:**
- `/` - Ana Sayfa (Hero)
- `/hakkimda` - Hakkımda
- `/yetenekler` - Yetenekler
- `/projeler` - Projeler
- `/iletisim` - İletişim

### 2.2. Stil ve Tasarım

#### CSS Modules
Bileşen bazlı stil izolasyonu sağlamak için CSS Modules yapısı kullanılmıştır. Her component'in kendi `.module.css` dosyası bulunmaktadır.

**Kullanılan CSS Dosyaları:**
- `Navbar.module.css` - Navigasyon stilleri
- `Hero.module.css` - Ana sayfa stilleri
- `Hakkimda.module.css` - Hakkımda sayfası stilleri
- `Yetenekler.module.css` - Yetenekler sayfası stilleri
- `Projeler.module.css` - Projeler sayfası stilleri
- `Iletisim.module.css` - İletişim sayfası stilleri
- `Footer.module.css` - Footer stilleri
- `ProjectCard.module.css` - Proje kartları stilleri
- `Modal.module.css` - Modal stilleri
- `SkillBar.module.css` - Yetenek çubuğu stilleri
- `ContactForm.module.css` - İletişim formu stilleri
- `ThemeToggle.module.css` - Tema butonu stilleri
- `LanguageSwitcher.module.css` - Dil butonu stilleri
- `SocialLinks.module.css` - Sosyal medya linkleri stilleri

#### CSS Custom Properties (Değişkenler)
Tema yönetimi için CSS değişkenleri kullanılmıştır:

```css
:root {
    --bg-color: #ffffff;
    --text-color: #333333;
    --primary-color: #2563eb;
    --card-bg: #f8f9fa;
    --border-color: #e2e8f0;
}

[data-theme='dark'] {
    --bg-color: #0f172a;
    --text-color: #f1f5f9;
    --primary-color: #60a5fa;
    --card-bg: #1e293b;
    --border-color: #334155;
}
```

### 2.3. İkon Kütüphanesi

#### React Icons (v5.5.0)
Uygulama genelinde kullanılan ikonlar için React Icons kütüphanesi tercih edilmiştir.

**Kullanılan İkonlar:**
| İkon | Kullanım Alanı |
|------|----------------|
| `FaSun` / `FaMoon` | Tema değiştirme butonu |
| `FaGlobe` | Dil değiştirme butonu |
| `FaDownload` | CV indirme butonu |
| `FaGithub` | GitHub linki |
| `FaLinkedin` | LinkedIn linki |
| `FaInstagram` | Instagram linki |
| `FaBars` / `FaTimes` | Mobil hamburger menü |

### 2.4. Bağımlılıklar Özeti

```json
{
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-icons": "^5.5.0",
    "react-router-dom": "^7.11.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "vite": "^7.2.4"
  }
}
```

---

## 3. MİMARİ VE DOSYA YAPISI

### 3.1. Klasör Yapısı

Proje, sürdürülebilirlik ve okunabilirlik gözetilerek modüler bir klasör yapısında düzenlenmiştir. **"Separation of Concerns"** (İlgi alanlarının ayrılması) prensibi uygulanmıştır.

```
portfolyositem/
├── index.html                    # HTML giriş noktası
├── package.json                  # Proje bağımlılıkları
├── vite.config.js               # Vite yapılandırması
├── public/
│   └── vite.svg                 # Favicon
└── src/
    ├── main.jsx                 # React uygulama giriş noktası
    ├── App.jsx                  # Ana uygulama bileşeni ve rota tanımları
    ├── App.css                  # Global uygulama stilleri
    ├── index.css                # Global stiller ve CSS değişkenleri
    ├── assets/                  # Statik dosyalar (resimler, CV)
    │   ├── profil.jpg           # Profil fotoğrafı
    │   ├── cv.pdf               # İndirilebilir CV dosyası
    │   ├── arda-wear.png        # Proje görseli
    │   ├── wp.jpeg              # Proje görseli
    │   ├── kütüphane.jpg        # Proje görseli
    │   ├── uçak.png             # Proje görseli
    │   ├── ana.png              # Proje görseli
    │   └── rl.jpeg              # Proje görseli
    ├── components/              # Yeniden kullanılabilir UI bileşenleri
    │   ├── layout/              # Sayfa düzeni bileşenleri
    │   │   ├── Navbar.jsx
    │   │   ├── Navbar.module.css
    │   │   ├── Footer.jsx
    │   │   ├── Footer.module.css
    │   │   └── Layout.jsx
    │   ├── sections/            # Sayfa bölümleri
    │   │   ├── Hero.jsx
    │   │   ├── Hero.module.css
    │   │   ├── HakkimdaBolumu.jsx
    │   │   ├── Hakkimda.module.css
    │   │   ├── YeteneklerBolumu.jsx
    │   │   ├── Yetenekler.module.css
    │   │   ├── ProjelerBolumu.jsx
    │   │   ├── Projeler.module.css
    │   │   ├── IletisimBolumu.jsx
    │   │   └── Iletisim.module.css
    │   └── ui/                  # Tekrar kullanılabilir UI parçaları
    │       ├── ProjectCard.jsx
    │       ├── ProjectCard.module.css
    │       ├── SkillBar.jsx
    │       ├── SkillBar.module.css
    │       ├── Modal.jsx
    │       ├── Modal.module.css
    │       ├── ContactForm.jsx
    │       ├── ContactForm.module.css
    │       ├── SocialLinks.jsx
    │       ├── SocialLinks.module.css
    │       ├── ThemeToggle.jsx
    │       ├── ThemeToggle.module.css
    │       ├── LanguageSwitcher.jsx
    │       └── LanguageSwitcher.module.css
    ├── context/                 # Global state yönetimi
    │   ├── TemaContext.jsx      # Tema (Dark/Light) yönetimi
    │   └── DilContext.jsx       # Dil (TR/EN) yönetimi
    ├── data/                    # Statik JSON verileri
    │   ├── profile.json         # Proje verileri (alternatif)
    │   ├── projeler.json        # Proje verileri
    │   ├── yetenekler.json      # Yetenek verileri
    │   └── locales/             # Dil çeviri dosyaları
    │       ├── tr.json          # Türkçe çeviriler
    │       └── en.json          # İngilizce çeviriler
    └── pages/                   # Sayfa bileşenleri (wrapper)
        ├── AnaSayfa.jsx
        ├── Hakkimda.jsx
        ├── Yetenekler.jsx
        ├── Projeler.jsx
        └── Iletisim.jsx
```

### 3.2. Component Hiyerarşisi

```
App
├── BrowserRouter
│   └── Layout
│       ├── Navbar
│       │   ├── Logo (Link)
│       │   ├── NavLink'ler (5 adet)
│       │   ├── LanguageSwitcher
│       │   ├── ThemeToggle
│       │   └── Hamburger Menu (mobil)
│       ├── main (Routes)
│       │   ├── Hero (/)
│       │   │   └── SocialLinks
│       │   ├── HakkimdaBolumu (/hakkimda)
│       │   ├── YeteneklerBolumu (/yetenekler)
│       │   │   └── SkillBar (map)
│       │   ├── ProjelerBolumu (/projeler)
│       │   │   ├── ProjectCard (map)
│       │   │   └── Modal
│       │   └── IletisimBolumu (/iletisim)
│       │       └── ContactForm
│       └── Footer
│           └── SocialLinks
```

### 3.3. Bileşen Kategorileri

#### Layout Bileşenleri
Sayfa düzenini kontrol eden ana bileşenlerdir.

| Bileşen | Dosya | Açıklama |
|---------|-------|----------|
| Navbar | `Navbar.jsx` | Üst navigasyon çubuğu, menü linkleri, tema ve dil butonları |
| Footer | `Footer.jsx` | Alt bilgi, telif hakkı ve sosyal medya linkleri |
| Layout | `Layout.jsx` | Tüm sayfaları saran wrapper bileşeni |

#### Section Bileşenleri
Her sayfanın ana içerik bileşenleridir.

| Bileşen | Dosya | Rota |
|---------|-------|------|
| Hero | `Hero.jsx` | `/` |
| HakkimdaBolumu | `HakkimdaBolumu.jsx` | `/hakkimda` |
| YeteneklerBolumu | `YeteneklerBolumu.jsx` | `/yetenekler` |
| ProjelerBolumu | `ProjelerBolumu.jsx` | `/projeler` |
| IletisimBolumu | `IletisimBolumu.jsx` | `/iletisim` |

#### UI Bileşenleri
Yeniden kullanılabilir arayüz parçalarıdır.

| Bileşen | Dosya | Açıklama |
|---------|-------|----------|
| ProjectCard | `ProjectCard.jsx` | Proje önizleme kartı |
| SkillBar | `SkillBar.jsx` | Yetenek seviye çubuğu (progress bar) |
| Modal | `Modal.jsx` | Proje detay popup'ı |
| ContactForm | `ContactForm.jsx` | İletişim formu |
| SocialLinks | `SocialLinks.jsx` | Sosyal medya ikon linkleri |
| ThemeToggle | `ThemeToggle.jsx` | Tema değiştirme butonu |
| LanguageSwitcher | `LanguageSwitcher.jsx` | Dil değiştirme butonu |

---

## 4. UYGULAMA DETAYLARI VE FONKSİYONEL ÇÖZÜMLER

### 4.1. Ana Sayfa (Hero Section)

Ana sayfa, kullanıcıyı karşılayan ilk bölümdür ve aşağıdaki özellikleri içerir:

**Dosya:** `src/components/sections/Hero.jsx`

#### İçerik Özellikleri:
- **Profil Fotoğrafı:** Gradient kenarlıklı yuvarlak çerçeve içinde
- **İsim:** Gradient renk geçişli başlık (Arda ŞENGÜL)
- **Unvan:** Bilgisayar Mühendisliği Öğrencisi
- **Slogan:** "Başarı asla tesadüf değildir."
- **CV İndirme Butonu:** PDF formatında özgeçmiş indirme

#### Kod Yapısı:
```jsx
import { FaDownload } from 'react-icons/fa';
import cvDosyasi from '../../assets/cv.pdf';
import SocialLinks from '../ui/SocialLinks';

export default function Hero() {
    const { cevir } = dilKullan();

    return (
        <section className={styles.hero}>
            <div className={styles.resimCercevesi}>
                <img src={varsayilanResim} alt={profilVerisi.name} />
            </div>
            <h1>{cevir('hero.name')}</h1>
            <h2>{cevir('hero.title')}</h2>
            <p>{cevir('hero.description')}</p>
            <a href={cvDosyasi} download="Arda_Sengul_CV.pdf">
                <FaDownload /> {cevir('hero.downloadCV')}
            </a>
        </section>
    );
}
```

#### CSS Stillendirme Özellikleri:
- Ekran yüksekliğinin %80'ini kaplayan tam ekran tasarım
- Gradient arka plan geçişi
- Profil resmi için dönen gradient kenarlık
- İsim için gradient metin efekti
- Hover animasyonlu CV butonu

### 4.2. Hakkımda Sayfası

Kullanıcının biyografisini, eğitim ve deneyim bilgilerini sunan sayfadır.

**Dosya:** `src/components/sections/HakkimdaBolumu.jsx`

#### İçerik Bölümleri:

| Bölüm | Açıklama |
|-------|----------|
| Biyografi | Kullanıcının kendini tanıttığı metin |
| Eğitim | İstanbul Rumeli Üniversitesi, Bilgisayar Mühendisliği, 2022-Günümüz |
| Deneyim | Fmbl & Java Projects - Stajyer, 2024 Yaz |
| İlgi Alanları | Yapay Zeka, Futbol, Yürüyüş, Müzik, Kodlama |

#### İlgi Alanları Dinamik Listeleme:
```jsx
{Array.isArray(cevir('about.interests')) && 
    cevir('about.interests').map((hobi, index) => (
        <li key={index}>{hobi}</li>
    ))
}
```

### 4.3. Yetenekler Sayfası

Teknik becerileri kategorilere ayrılmış şekilde gösteren sayfadır.

**Dosya:** `src/components/sections/YeteneklerBolumu.jsx`

#### Yetenek Kategorileri ve Teknolojiler:

**Frontend Kategorisi:**
| Teknoloji | Seviye |
|-----------|--------|
| HTML5 / CSS3 | %95 |
| JavaScript (ES6+) | %85 |
| React.js | %80 |
| Tailwind CSS | %75 |

**Backend Kategorisi:**
| Teknoloji | Seviye |
|-----------|--------|
| Node.js | %60 |
| SQL (MySQL) | %70 |
| Java (Spring Boot) | %50 |
| C++ | %65 |

**Araçlar & Diğer:**
| Teknoloji | Seviye |
|-----------|--------|
| Git / GitHub | %90 |
| VS Code | %95 |
| Figma | %60 |

#### SkillBar Bileşeni:
```jsx
const SkillBar = ({ name, level }) => {
    return (
        <div className={styles.skillItem}>
            <div className={styles.skillInfo}>
                <span>{name}</span>
                <span>%{level}</span>
            </div>
            <div className={styles.progressBar}>
                <div style={{ width: `${level}%` }}></div>
            </div>
        </div>
    );
};
```

### 4.4. Projeler Sayfası

Geliştirilen projeleri grid düzeninde gösteren ve filtreleme özelliği sunan sayfadır.

**Dosya:** `src/components/sections/ProjelerBolumu.jsx`

#### Proje Listesi:

| ID | Proje Adı | Kategori | Teknolojiler |
|----|-----------|----------|--------------|
| 1 | Mağaza Satış ve Stok | Java | Java, Swing, File IO |
| 2 | Rumeli İletişim Uygulaması | React | React, JavaScript, Context API, CSS Modules |
| 3 | Kütüphane Yönetim Yazılımı | Java | Java, OOP, File IO, Collections |
| 4 | Uçuş Rezervasyon Sistemi | Java | Java, OOP, Exception Handling |
| 5 | Kişisel Portfolyo Sitesi | React | React, Context API, I18n, CSS Modules |
| 6 | Rumeli Kurs Sayfası | React | React, Context API, I18n, CSS Modules |

#### Filtreleme Mekanizması:
```jsx
const [filtre, setFiltre] = useState('Hepsi');

const gorunurProjeler = filtre === 'Hepsi'
    ? projeVerisi
    : projeVerisi.filter(p => p.kategori === filtre);
```

#### Filtre Butonları:
- **Hepsi:** Tüm projeleri göster
- **Java:** Sadece Java projelerini göster
- **React:** Sadece React projelerini göster

#### Modal Sistemi:
Proje kartına tıklandığında detaylı bilgi gösteren modal açılır:

```jsx
const [seciliProje, setSeciliProje] = useState(null);

{seciliProje && (
    <Modal
        proje={seciliProje}
        resimSrc={resimGetir(seciliProje.resim)}
        kapatFonksiyonu={() => setSeciliProje(null)}
    />
)}
```

### 4.5. İletişim Sayfası

Ziyaretçilerin site sahibiyle iletişime geçebileceği form içeren sayfadır.

**Dosya:** `src/components/sections/IletisimBolumu.jsx`

#### Form Alanları:
- **Ad Soyad:** Zorunlu text input
- **E-posta:** Zorunlu email input (email validasyonu)
- **Konu:** Zorunlu text input
- **Mesaj:** Zorunlu textarea

#### Form Validasyonu ve Gönderim Simülasyonu:
```jsx
const [gonderildi, setGonderildi] = useState(false);

const formuGonder = (e) => {
    e.preventDefault();
    setGonderildi(true);
    
    setTimeout(() => {
        setGonderildi(false);
        e.target.reset();
    }, 3000);
};
```

#### Başarı Mesajı:
Form başarıyla gönderildiğinde 3 saniye süreyle başarı mesajı gösterilir.

---

## 5. TEKNİK ÇÖZÜMLER VE ALGORİTMALAR

### 5.1. Global State Yönetimi (Context API)

Projede **"Props Drilling"** sorununu önlemek için React Context API kullanılmıştır. İki ayrı context yapısı mevcuttur:

#### TemaContext (Tema Yönetimi)

**Dosya:** `src/context/TemaContext.jsx`

**İşlev:** Dark/Light mode yönetimi ve localStorage'da saklama

```jsx
import { createContext, useState, useEffect, useContext } from 'react';

const TemaContext = createContext();

export const TemaSaglayici = ({ children }) => {
    // 1. LocalStorage'dan 'tema' bilgisini oku, yoksa 'acik' (light) olsun
    const [tema, setTema] = useState(() => {
        return localStorage.getItem('tema') || 'acik';
    });

    // 2. Tema değişince HTML'e uygula ve kaydet
    useEffect(() => {
        const htmlTemaDegeri = tema === 'koyu' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', htmlTemaDegeri);
        localStorage.setItem('tema', tema);
    }, [tema]);

    const temayiDegistir = () => {
        setTema((oncekiTema) => (oncekiTema === 'acik' ? 'koyu' : 'acik'));
    };

    return (
        <TemaContext.Provider value={{ tema, temayiDegistir }}>
            {children}
        </TemaContext.Provider>
    );
};

export const temaKullan = () => useContext(TemaContext);
```

**Çalışma Mantığı:**
1. Sayfa yüklendiğinde `localStorage`'dan tema tercihi okunur
2. Tercih yoksa varsayılan olarak "açık" tema kullanılır
3. `useEffect` ile tema değişikliklerinde HTML `data-theme` attribute'u güncellenir
4. CSS değişkenleri `[data-theme='dark']` seçicisi ile değişir

#### DilContext (Dil Yönetimi)

**Dosya:** `src/context/DilContext.jsx`

**İşlev:** Türkçe/İngilizce çeviri yönetimi ve localStorage'da saklama

```jsx
import { createContext, useState, useEffect, useContext } from 'react';
import trVerisi from '../data/locales/tr.json';
import enVerisi from '../data/locales/en.json';

const DilContext = createContext();

const diller = {
    tr: trVerisi,
    en: enVerisi
};

export const DilSaglayici = ({ children }) => {
    // 1. LocalStorage'dan dili oku, yoksa 'tr' olsun
    const [dil, setDil] = useState(() => {
        return localStorage.getItem('dil') || 'tr';
    });

    // 2. Dil değişince kaydet
    useEffect(() => {
        localStorage.setItem('dil', dil);
    }, [dil]);

    const diliDegistir = () => {
        setDil((onceki) => (onceki === 'tr' ? 'en' : 'tr'));
    };

    // Çeviri fonksiyonu: cevir('nav.home') -> "Ana Sayfa"
    const cevir = (anahtar) => {
        const parcalar = anahtar.split('.');
        let deger = diller[dil];

        parcalar.forEach((parca) => {
            if (deger) deger = deger[parca];
        });

        return deger || anahtar;
    };

    return (
        <DilContext.Provider value={{ dil, diliDegistir, cevir }}>
            {children}
        </DilContext.Provider>
    );
};

export const dilKullan = () => useContext(DilContext);
```

**Çeviri Algoritması:**
1. `cevir('nav.home')` çağrısı yapılır
2. Anahtar nokta ile parçalara ayrılır: `['nav', 'home']`
3. JSON dosyasında sırayla gezilir: `diller['tr']['nav']['home']`
4. Sonuç döndürülür: "Ana Sayfa"

### 5.2. Context Provider Sarmalama

**Dosya:** `src/main.jsx`

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { TemaSaglayici } from './context/TemaContext'
import { DilSaglayici } from './context/DilContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DilSaglayici>
      <TemaSaglayici>
        <App />
      </TemaSaglayici>
    </DilSaglayici>
  </React.StrictMode>,
)
```

### 5.3. Routing Yapısı

**Dosya:** `src/App.jsx`

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import HakkimdaBolumu from './components/sections/HakkimdaBolumu';
import YeteneklerBolumu from './components/sections/YeteneklerBolumu';
import ProjelerBolumu from './components/sections/ProjelerBolumu';
import IletisimBolumu from './components/sections/IletisimBolumu';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/hakkimda" element={<HakkimdaBolumu />} />
          <Route path="/yetenekler" element={<YeteneklerBolumu />} />
          <Route path="/projeler" element={<ProjelerBolumu />} />
          <Route path="/iletisim" element={<IletisimBolumu />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
```

### 5.4. Responsive Hamburger Menü

**Dosya:** `src/components/layout/Navbar.jsx`

```jsx
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
    const [menuAcik, setMenuAcik] = useState(false);

    const menuyuAcKapat = () => {
        setMenuAcik(!menuAcik);
    };

    const linkeTiklandi = () => {
        setMenuAcik(false); // Link tıklandığında menüyü kapat
    };

    return (
        <nav className={styles.navbar}>
            {/* Hamburger Butonu (Sadece mobilde görünür) */}
            <div className={styles.hamburger} onClick={menuyuAcKapat}>
                {menuAcik ? <FaTimes /> : <FaBars />}
            </div>

            {/* Menü - menuAcik true ise 'aktif' class'ı eklenir */}
            <div className={`${styles.menu} ${menuAcik ? styles.aktif : ''}`}>
                {/* NavLink'ler */}
            </div>
        </nav>
    );
}
```

**CSS Media Query:**
```css
@media (max-width: 768px) {
    .hamburger {
        display: block;
    }

    .menu {
        position: absolute;
        top: 70px;
        left: -100%;
        width: 100%;
        height: calc(100vh - 70px);
        transition: 0.3s ease-in-out;
    }

    .menu.aktif {
        left: 0;
    }
}
```

### 5.5. Dinamik Resim Yükleme

**Dosya:** `src/components/sections/ProjelerBolumu.jsx`

Vite'ın `import.meta.url` özelliği kullanılarak dinamik resim yolu oluşturulur:

```jsx
const resimGetir = (resimAdi) => {
    return new URL(`../../assets/${resimAdi}`, import.meta.url).href;
};
```

### 5.6. Aktif Link Gösterimi

React Router'ın `NavLink` bileşeni ile aktif sayfa vurgulanır:

```jsx
<NavLink
    to="/"
    className={({ isActive }) => 
        isActive ? styles.aktifLink : styles.link
    }
>
    {cevir('nav.home')}
</NavLink>
```

---

## 6. GEREKSİNİM KARŞILAMA ANALİZİ

BLG331 Web Teknolojileri dersi dönem projesi kapsamında belirtilen tüm teknik ve fonksiyonel gereksinimler, proje geliştirme sürecinde titizlikle ele alınmış ve eksiksiz bir şekilde uygulanmıştır.

### 6.1. Teknoloji Gereksinimleri

| Gereksinim | Durum | Açıklama |
|------------|-------|----------|
| React JS (Create React App veya Vite ile kurulum) | ✅ | Vite v7.2.4 ile kurulum yapıldı |
| React Router (Sayfa yönlendirmeleri için) | ✅ | React Router DOM v7.11.0 kullanıldı |
| Context API (Tema ve dil yönetimi için) | ✅ | TemaContext ve DilContext oluşturuldu |
| CSS/SCSS veya CSS Framework | ✅ | CSS Modules kullanıldı |
| Local Storage (Tema ve dil tercihini saklamak için) | ✅ | localStorage ile tercihler saklanıyor |

### 6.2. Sayfa ve Rota Gereksinimleri

| Sayfa | Rota | Durum |
|-------|------|-------|
| Ana Sayfa (Hero) | `/` | ✅ |
| Hakkımda | `/hakkimda` | ✅ |
| Yetenekler | `/yetenekler` | ✅ |
| Projeler | `/projeler` | ✅ |
| İletişim | `/iletisim` | ✅ |

### 6.3. Fonksiyonel Gereksinimler

#### 3.1 Ana Sayfa (Hero Section)
| Özellik | Durum |
|---------|-------|
| Profil fotoğrafı | ✅ |
| Ad, soyad ve unvan | ✅ |
| Kısa tanıtım yazısı veya slogan | ✅ |
| Sosyal medya linkleri | ✅ |
| "CV İndir" butonu | ✅ |

#### 3.2 Hakkımda Sayfası
| Özellik | Durum |
|---------|-------|
| Detaylı biyografi | ✅ |
| Eğitim bilgileri | ✅ |
| Deneyim bilgileri | ✅ |
| İlgi alanları ve hobiler | ✅ |

#### 3.3 Yetenekler Sayfası/Bölümü
| Özellik | Durum |
|---------|-------|
| Teknik beceriler listesi | ✅ (11 yetenek) |
| Her beceri için seviye göstergesi | ✅ (progress bar) |
| Kategorilere ayrılmış görünüm | ✅ (3 kategori) |

#### 3.4 Projeler Sayfası
| Özellik | Durum |
|---------|-------|
| Proje kartları grid düzeninde | ✅ |
| Ekran görüntüsü, başlık, açıklama, teknolojiler | ✅ |
| Kategoriye/teknolojiye göre filtreleme | ✅ |
| GitHub linki | ✅ |
| Proje detay modalı | ✅ |

#### 3.5 İletişim Sayfası
| Özellik | Durum |
|---------|-------|
| İletişim formu (ad, e-posta, konu, mesaj) | ✅ |
| Form validasyonu | ✅ (required attribute) |
| Form gönderim simülasyonu | ✅ |

#### 3.6 Tema Değiştirme (Dark/Light Mode)
| Özellik | Durum |
|---------|-------|
| Navbar'da tema değiştirme butonu | ✅ |
| Tüm sayfalarda tutarlı tema uygulaması | ✅ |
| Local Storage'da saklanma | ✅ |
| Sayfa yenilendiğinde tercih korunması | ✅ |

#### 3.7 Çoklu Dil Desteği (TR/EN)
| Özellik | Durum |
|---------|-------|
| Dil değiştirme butonu | ✅ |
| Tüm statik metinler iki dilde | ✅ |
| Local Storage'da saklanma | ✅ |
| Sayfa yenilendiğinde tercih korunması | ✅ |

#### 3.8 CV İndirme
| Özellik | Durum |
|---------|-------|
| PDF formatında CV dosyası | ✅ |
| Butona tıklayınca indirme başlaması | ✅ |

### 6.4. Component Gereksinimleri

| Kategori | Bileşen | Durum |
|----------|---------|-------|
| Layout | Navbar | ✅ |
| Layout | Footer | ✅ |
| Layout | Layout | ✅ |
| Section | Hero | ✅ |
| Section | About | ✅ |
| Section | Skills | ✅ |
| Section | Projects | ✅ |
| Section | Contact | ✅ |
| UI | ProjectCard | ✅ |
| UI | SkillBar | ✅ |
| UI | SocialLinks | ✅ |
| UI | ContactForm | ✅ |
| UI | ThemeToggle | ✅ |
| UI | LanguageSwitcher | ✅ |
| UI | Modal | ✅ |

### 6.5. Data Gereksinimleri

| Gereksinim | Durum | Detay |
|------------|-------|-------|
| En az 6 farklı proje | ✅ | 6 proje mevcut |
| En az 10 farklı yetenek (3+ kategori) | ✅ | 11 yetenek, 3 kategori |
| Tüm metinler hem Türkçe hem İngilizce | ✅ | tr.json ve en.json dosyaları |
| PDF formatında CV dosyası | ✅ | cv.pdf assets klasöründe |

### 6.6. Responsive Tasarım

| Özellik | Durum |
|---------|-------|
| Mobil uyumlu tasarım | ✅ |
| Hamburger menü (mobil görünümde) | ✅ |
| Media query breakpoint (768px) | ✅ |

---

## 7. SONUÇ

Hazırlanan bu proje, BLG331 Web Teknolojileri dersi kapsamında istenen tüm fonksiyonel gereksinimleri eksiksiz olarak karşılamaktadır. Proje, kod kalitesi ve mimari açıdan profesyonel standartlara uygun olarak geliştirilmiştir.

### 7.1. Projenin Güçlü Yönleri

1. **Modern Teknoloji Kullanımı:** React 19.2 ve Vite 7.2 gibi en güncel teknolojiler tercih edilmiştir.

2. **Modüler Mimari:** Component tabanlı yapı sayesinde kodun bakımı ve genişletilmesi kolaydır.

3. **CSS Modules ile Stil İzolasyonu:** Her bileşenin stilleri birbirinden bağımsızdır, çakışma riski yoktur.

4. **Context API ile State Yönetimi:** Props drilling sorunu yaşanmadan global state yönetimi sağlanmıştır.

5. **Tam Responsive Tasarım:** Mobil, tablet ve masaüstü cihazlarda sorunsuz çalışmaktadır.

6. **LocalStorage Entegrasyonu:** Kullanıcı tercihleri kalıcı olarak saklanmaktadır.

7. **Çoklu Dil Desteği:** Türkçe ve İngilizce desteği ile uluslararası erişilebilirlik sağlanmıştır.

8. **Temiz Kod Yapısı:** Separation of Concerns prensibi uygulanmıştır.

### 7.2. Öğrenilen Konular

- React Hook'ları (useState, useEffect, useContext)
- Context API ile global state yönetimi
- React Router ile SPA oluşturma
- CSS Modules ile modüler stillendirme
- CSS Custom Properties ile tema yönetimi
- localStorage API kullanımı
- Responsive tasarım teknikleri
- JSON tabanlı veri yönetimi

---

## 8. EKLER

### EK-1: Vite Konfigürasyonu

**Dosya:** `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### EK-2: HTML Giriş Noktası

**Dosya:** `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>portfolyositem</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### EK-3: Türkçe Çeviri Dosyası Yapısı

**Dosya:** `src/data/locales/tr.json`

```json
{
    "nav": {
        "home": "Ana Sayfa",
        "about": "Hakkımda",
        "skills": "Yetenekler",
        "projects": "Projeler",
        "contact": "İletişim"
    },
    "hero": {
        "name": "Arda ŞENGÜL",
        "title": "Bilgisayar Mühendisliği Öğrencisi",
        "description": "Başarı asla tesadüf değildir.",
        "downloadCV": "CV İndir"
    },
    "about": {
        "bioTitle": "Biyografi",
        "eduTitle": "Eğitim",
        "expTitle": "Deneyim",
        "interestTitle": "İlgi Alanları"
    },
    "projects": {
        "title": "Projelerim",
        "all": "Hepsi",
        "view_code": "GitHub'a Git"
    },
    "contact": {
        "title": "Bana Ulaşın",
        "send": "Gönder",
        "success": "Mesajınız başarıyla gönderildi."
    },
    "skills": {
        "title": "Yetenekler"
    }
}
```

### EK-4: Yetenekler JSON Yapısı

**Dosya:** `src/data/yetenekler.json`

```json
[
    {
        "kategori": "Frontend",
        "teknolojiler": [
            { "isim": "HTML5 / CSS3", "seviye": 95 },
            { "isim": "JavaScript (ES6+)", "seviye": 85 },
            { "isim": "React.js", "seviye": 80 },
            { "isim": "Tailwind CSS", "seviye": 75 }
        ]
    },
    {
        "kategori": "Backend",
        "teknolojiler": [
            { "isim": "Node.js", "seviye": 60 },
            { "isim": "SQL (MySQL)", "seviye": 70 },
            { "isim": "Java (Spring Boot)", "seviye": 50 },
            { "isim": "C++", "seviye": 65 }
        ]
    },
    {
        "kategori": "Araçlar & Diğer",
        "teknolojiler": [
            { "isim": "Git / GitHub", "seviye": 90 },
            { "isim": "VS Code", "seviye": 95 },
            { "isim": "Figma", "seviye": 60 }
        ]
    }
]
```

### EK-5: Projeler JSON Yapısı

**Dosya:** `src/data/projeler.json`

```json
[
    {
        "id": 1,
        "key": "p1",
        "kategori": "Java",
        "resim": "arda-wear.png",
        "teknolojiler": ["Java", "Swing", "File IO"],
        "githubLink": "https://github.com/ArdaSengull/MagazaSatisStokKontrolSistemi"
    },
    {
        "id": 2,
        "key": "p2",
        "kategori": "React",
        "resim": "wp.jpeg",
        "teknolojiler": ["React", "JavaScript", "Context API", "CSS Modules"],
        "githubLink": "https://github.com/..."
    }
]
```

### EK-6: Proje Çalıştırma Komutları

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build oluştur
npm run build

# Build önizleme
npm run preview

# Code linting
npm run lint
```

---

**Rapor Hazırlayan:** Arda ŞENGÜL  
**Tarih:** 2 Ocak 2026  
**Ders:** BLG331 Web Teknolojileri  
**Danışman:** Öğr. Gör. Muhammet Sait AĞ
