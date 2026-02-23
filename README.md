# Universitet Bal Hesablama Sistemi

## 📚 Layihə Haqqında
Universitet tələbələri üçün semestr balı və kəsr pulu hesablama sistemi. Seminar, kollekvium, sərbəst iş və davamiyyət ballarını avtomatik hesablayır.

## ✨ Xüsusiyyətlər

### 1. Semestr Balı Hesablama
- **Seminar Balları**: İstənilən sayda seminar balı (0-10 arası)
- **Kollekvium Balları**: İstənilən sayda kollekvium balı (0-10 arası)
- **Sərbəst İş**: 0-10 arası bal
- **Davamiyyət**: Avtomatik hesablama (maksimum 10 bal)
  - 30, 45, 60, 75, 90, 105 saat variantları
  - Qayıb sayına görə avtomatik bal və kəsr hesablaması

### 2. Davamiyyət Qaydaları
- **30 saat**: 1-2 qayıb=9, 3 qayıb=8, 4+ qayıb=KƏSR
- **45 saat**: 1 qayıb=10, 2-3 qayıb=9, 4-5 qayıb=8, 6+ qayıb=KƏSR
- **60 saat**: 1 qayıb=10, 2-4 qayıb=9, 5-7 qayıb=8, 8+ qayıb=KƏSR
- **75 saat**: 1 qayıb=10, 2-5 qayıb=9, 6-9 qayıb=8, 10+ qayıb=KƏSR
- **90 saat**: 1-2 qayıb=10, 3-6 qayıb=9, 7-11 qayıb=8, 12+ qayıb=KƏSR
- **105 saat**: 1-2 qayıb=10, 3-7 qayıb=9, 8-13 qayıb=8, 14+ qayıb=KƏSR

### 3. Hesablama Düsturu
```
Semestr Balı = (Seminar Orta × 0.4 + Kollekvium Orta × 0.6) × 3 + Davamiyyət + Sərbəst İş
Maksimum: 50 bal
```

### 4. Kəsr Pulu Hesablama (25% İmtahan)
```
Kəsr Məbləği = (((İllik Ödəniş / 60) × Kredit Sayı) / 4) + 1
```

### 5. Sərbəst İş WhatsApp Əlaqəsi
- Sərbəst iş hazırlanması xidməti
- Birbaşa WhatsApp əlaqəsi: +994559406018

## 🎨 Texnologiyalar
- **HTML5** - Struktur
- **CSS3** - Stil (Tailwind CSS)
- **JavaScript** - Funksionallıq
- **Font Awesome** - İkonlar

## 🚀 İstifadə

### Lokal Test
Sadəcə `index.html` faylını brauzerda açın.

### Render.com Deployment
1. GitHub repository-yə push edin
2. Render.com-da "New Static Site" yaradın
3. Repository-ni seçin
4. Build Command: (boş buraxın)
5. Publish Directory: `.` (root)
6. Deploy edin

## 📁 Fayl Strukturu
```
webapp/
├── index.html          # Əsas HTML fayl
├── styles.css          # Custom CSS
├── app.js             # JavaScript funksionallığı
├── README.md          # Dokumentasiya
└── .gitignore         # Git ignore faylı
```

## 🔗 Keçidlər
- **Live Demo**: https://3000-iggj4zt0190c1gwvu6i6l-cc2fbc16.sandbox.novita.ai
- **GitHub**: https://github.com/gupi9163-lab/semestr
- **WhatsApp Dəstək**: +994559406018

## 📊 Nümunə İstifadə

### Semestr Balı
1. Seminar bal sayını daxil edin (məs: 5)
2. Hər seminar üçün 0-10 arası bal daxil edin
3. Kollekvium bal sayını daxil edin (məs: 3)
4. Hər kollekvium üçün 0-10 arası bal daxil edin
5. Sərbəst iş balını daxil edin (0-10)
6. Dərs saatını seçin (30, 45, 60, 75, 90, 105)
7. Qayıb sayını daxil edin
8. "Hesabla" düyməsinə basın

### Kəsr Pulu
1. İllik ödənişi daxil edin (məs: 3600 AZN)
2. Kredit sayını daxil edin (məs: 3)
3. "Kəsr Pulunu Hesabla" düyməsinə basın

## 📱 Responsive Dizayn
- Desktop, tablet və mobil cihazlar üçün optimallaşdırılıb
- Touch-friendly interfeys
- Responsive grid layout

## 🎯 Xüsusiyyətlər
- ✅ Dinamik input sahələri
- ✅ Real-time doğrulama
- ✅ Animasiyalı nəticələr
- ✅ Kəsr statusu bildirişi
- ✅ Responsive dizayn
- ✅ WhatsApp inteqrasiyası
- ✅ Print-friendly

## 📞 Əlaqə
Sərbəst iş və ya digər suallar üçün:
- WhatsApp: +994559406018

## 📝 Lisenziya
Bu layihə təhsil məqsədləri üçün hazırlanmışdır.

---
**Son Yeniləmə**: 2026-02-23
**Versiya**: 1.0.0
**Status**: ✅ Aktiv və hazırdır
