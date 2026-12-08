# Smile of Istanbul — Landing Page

Premium stomatologiya klinikasi uchun bir sahifali (landing) sayt.
To'q ko'k (navy) + oltin rang sxemasi, glassmorphism elementlar, hero'da realistik 3D tish rasmi (animatsiyasiz), 4 tilli interfeys.

## Fayllar

```
index.html              — sahifaning butun strukturasi
assets/css/style.css    — barcha dizayn (glass, animatsiyalar, responsive, RTL)
assets/js/i18n.js       — 4 tilga tarjimalar (ru / tr / ar / uz)
assets/js/app.js        — til almashtirish, accordion, menyu, scroll animatsiya
assets/js/quiz.js       — 15 savolli onlayn test (4 tilda, savollar + ball tizimi)
assets/js/cases.js      — “Oldin va keyin” karuseli (snap scroll, strelka, nuqtalar)
assets/img/             — logo tishi (logo-tooth.png), hero tish + 4 ta jarayon rasmi
server.js               — lokal test serveri (ixtiyoriy)
.claude/launch.json     — preview sozlamasi
```

## Ishga tushirish

Oddiy ochish: `index.html` faylini brauzerda oching.

Lokal server bilan (tavsiya etiladi):

```powershell
node server.js
```

Keyin brauzerda: http://localhost:5173

## Bo'limlar

1. **Til tanlash oynasi** — sayt har ochilganda chiqadi (RU / TR / AR / UZ, bayroqlari bilan).
   Oxirgi tanlov `localStorage`da saqlanadi va oynada oltin ramka bilan belgilab
   turiladi — bir bosishda davom etiladi.
   Istalgan vaqtda header'dagi til tugmasidan ham almashtirish mumkin.
2. **Hero** — namuna maketning aynan o'zi: butun banner rasm sifatida fonda
   (`hero-bg.jpg`), ustida esa haqiqiy HTML matn (kicker, sarlavha, slogan,
   oltin tugma, 4 ta ustunlik). Animatsiya yo'q.
   Tor ekranlarda banner kesilib ketmasligi uchun fon CSS gradient bilan
   qayta chiziladi va tish alohida shaffof PNG (`hero-tooth.png`) sifatida
   sarlavha tepasida ko'rsatiladi.
3. **Oldin va keyin** — yonga suriladigan karusel: oqartirish, plomba,
   implantatsiya, vinir/koronka. Markazdagi karta kattalashadi, yon kartalar
   xiralashadi. Batafsil: pastdagi “Oldin va keyin” bo'limi.
4. **Onlayn test** — 15 ta savol, karuseldan keyin.
   Bemor qabulga nima bilan kelayotganini oldindan aniqlaydi va natijani
   WhatsApp orqali yuboradi. Batafsil: pastdagi “Onlayn test” bo'limi.
5. **Klinika haqida**
6. **Xizmatlar** — 6 ta asosiy yo'nalish
7. **Texnologiya** — 4 bosqichli raqamli jarayon, haqiqiy fotosuratlar bilan
8. **Narxlar** — 6 kategoriyali accordion (bosilganda ochiladi/yopiladi)
9. **Nega biz**
10. **Manzillar** — 2 ta filial, Google Maps havolalari
11. **Qabulga yozilish** — WhatsApp va telefon
12. **Footer** + suzuvchi WhatsApp tugmasi

## ⚠️ Rasmlar haqida — MUHIM

`assets/img/step1.jpg … step4.jpg` fayllari siz yuborgan namuna rasmdan kesib
olingan (DENTAX reklama maketi).

`assets/img/hero-bg.jpg` — siz yuborgan hero namunasining o'zi. Undagi menyu,
sarlavha, tugma va matnlar avtomatik o'chirilib, faqat fon + tish qoldirilgan
(shuning uchun ularning o'rnini haqiqiy, tarjima qilinadigan HTML matn egallaydi).

`assets/img/hero-tooth.png` — o'sha rasmdan kesib olingan tish. Fon avtomatik
olib tashlangan (luminance key), shuning uchun u istalgan fonda shaffof turadi.
Faqat tor ekranlarda ishlatiladi.

Ularning hammasi **vaqtinchalik o'rnini bosuvchi** rasmlar.

Saytni ishga tushirishdan oldin ularni almashtiring:
- o'z klinikangizda olingan fotosuratlarga, **yoki**
- litsenziyasi sotib olingan stok fotosuratlarga.

Boshqa brendning reklama rasmlarini o'z saytingizda ishlatish mualliflik huquqi
muammosiga olib kelishi mumkin. Fayl nomini saqlab almashtirsangiz, kodga tegish
shart emas. Tavsiya etilgan o'lcham: step rasmlar uchun 640×480 yoki kattaroq JPG;
hero banner uchun 1280×720 (16:9) JPG; hero tish uchun 680×700 atrofida, fonsiz
(shaffof) PNG.

## Muhim ma'lumotlar

- **WhatsApp / telefon:** +49 176 28514554 → `https://wa.me/4917628514554`
- **Ish vaqti:** har kuni 10:00 — 20:00
- **Lokatsiya 1:** https://maps.app.goo.gl/t6eL57LWZRaMr3Qu5
- **Lokatsiya 2:** https://maps.app.goo.gl/Kepda4P1WdYSMVVi9

## Narxlar haqida

**Narxlar (TL / $ / €) hech qachon tarjima qilinmaydi va o'zgartirilmaydi** —
ular faqat `index.html` ichida, `.p-row` qatorining `<b>` qismida turadi.

**Xizmat nomlari** esa 4 tilga tarjima qilingan: `assets/js/i18n.js` ichidagi
`pr.*` kalitlari. Ruscha to'plam — klinika bergan asl nomlar.

```html
<div class="p-row"><span data-i18n="pr.ultra">Чистка ультразвук</span><b>3200 <small>(65$)</small></b></div>
```

Qator qo'shsangiz: `<span>` ga yangi `data-i18n="pr.xxx"` kalit bering va uni
4 tilning hammasiga `i18n.js` ga yozing, `<b>` ichidagi narxga tegmang.
Kategoriya sarlavhalari — `pr.t1` … `pr.t6`, izohlari — `price.c1` … `price.c6`.
Implant brend nomlari (Bego, Shtrauman, Osstem, Hiosem) ataylab tarjimasiz.

## Sozlash mumkin bo'lgan joylar

| Nima | Qayerda |
|---|---|
| Ranglar | `style.css` yuqorisidagi `:root` o'zgaruvchilari |
| Shriftlar | `style.css` dagi `--font` (Montserrat) va `--font-d` (Playfair Display) |
| Hero banner rasmi | `assets/img/hero-bg.jpg` (almashtirsangiz kodga tegmaysiz) |
| Hero matnining kengligi / o'rni | `style.css` dagi `.hero-copy` va `.hero::after` |
| Mobil hero tishi | `assets/img/hero-tooth.png`, `.tooth-stage` / `.tooth-photo` |
| Logotip tish shakli | `index.html` dagi `#tooth-outline` va `#tooth-path` |
| Ikonkalar | `index.html` oxiridagi `<symbol id="ic-…">` to'plami |
| Ikonka ramkasi (o'lcham, rang) | `style.css` dagi `.ico-tile` |
| Tarjimalar | `assets/js/i18n.js` |
| Telefon raqam | `index.html` ichida `wa.me/4917628514554` va `tel:` havolalari |
| Filial nomlari | `i18n.js` dagi `loc.b1` / `loc.b2` kalitlari |
| Statistika (12K+, 15+, 4.9★) | `index.html`, `.stats-bar` bloki |

## Ikonkalar

Sayt bo'ylab emoji ishlatilmaydi — hammasi bitta SVG sprite'dagi chiziqli
ikonkalar (`index.html` oxiridagi `<defs>` ichida, `#ic-brush`, `#ic-shine`,
`#ic-canal`, `#ic-crown`, `#ic-implant`, `#ic-kid`, `#ic-bolt`, `#ic-diamond`,
`#ic-shield`, `#ic-scan`, `#ic-heart`, `#ic-doctor`, `#ic-price`, `#ic-globe`,
`#ic-sparkle-shield`, `#ic-pin`, `#ic-clock`, `#ic-phone`, `#ic-tap`).

Yangi ikonka qo'shish: `<symbol id="ic-xxx" viewBox="0 0 24 24">` yarating
(faqat `path`/`rect`, rang va qalinlik CSS'dan keladi), so'ng ishlatish:

```html
<span class="ico-tile"><svg viewBox="0 0 24 24"><use href="#ic-xxx"/></svg></span>
```

## Mobil barqarorlik

980px va undan tor ekranlarda sahifa **butunlay qimirlamaydi**:

- `.reveal` slayd-animatsiyasi o'chiriladi — bloklar birinchi chizilishdayoq joyida turadi;
- barmoq ikonkasi, xarita nishoni, pulsatsiyalovchi halqalar — hammasi statik
  (halqalar **ko‘rinib turadi**, faqat harakat to’xtatilgan, shuning uchun
  bosiladigan joy baribir bilinadi);
- header scroll paytida balandligini o‘zgartirmaydi — logo sakramaydi;
- `html` va `body` da `overflow-x: clip` — yon tomonga suring bo‘lmaydi;
- fon qatlami `100lvh` — telefon manzil paneli yashirilganda gradient
  qayta o‘lchamlanmaydi.

## Scroll silliqligi

Fon faqat gradientlardan iborat (bitta `position:fixed` qatlam), `filter:blur()`
ishlatilmaydi va kartalardan `backdrop-filter` olib tashlangan — ular har bir
scroll kadrida qayta chizilib, sayt qotishiga sabab bo'lardi. `app.js` dagi
scroll handler `requestAnimationFrame` bilan cheklangan, bo'lim koordinatalari
esa bir marta o'lchanadi. O'lchangan natija: ~60 FPS, uzun kadr yo'q.

> **Eslatma:** Arab tili uchun BAA (🇦🇪) bayrog'i ishlatilgan. Agar Saudiya
> bayrog'i kerak bo'lsa, `index.html` ichidagi `#fl-ar` symbol'ini almashtiring.

## Oldin va keyin (karusel)

Fayllar: `assets/js/cases.js` + `assets/img/case-*.jpg`.
Joyi: hero va statistikadan keyin, **onlayn testdan oldin**.

4 ta karta, har biri 1000×750 (4:3) JPG:

| Karta | Rasm | Yorliq |
|---|---|---|
| Tishni oqartirish | `case-whitening.jpg` | **Oldin + Keyin** (faqat shu kartada) |
| Plomba | `case-filling.jpg` | Davolash |
| Implantatsiya | `case-implant.jpg` | Implant |
| Diagnostika | `case-xray.jpg` | Diagnostika |

- Scroll **snap** bilan: barmoq bilan surganda karta aniq markazga tushadi.
- Markazdagi karta to‘liq ko‘rinadi, yon kartalar kichrayib xiralashadi.
- Strelkalar va nuqtalar — pastdagi tugmalar qatorida; nomi avtomatik yangilanadi.
- Rasm ustida pastdan yuqoriga qorayuvchi `::after` qatlam bor — oltin yorliq
  istalgan fotosurat ustida o‘qiladi.
- Faol karta **geometriya bo‘yicha** aniqlanadi (`scrollLeft` emas), shuning uchun
  arabcha RTL rejimida ham alohida kod kerak emas.
- RTL da **faqat** oqartirish rasmi ko‘zgu qilinadi (`img.flip-rtl`), chunki
  unda “oldin” va “keyin” tomonlari bor va ular yorliqlar bilan birga
  almashishi kerak. Qolgan klinik fotosuratlar hech qachon ko‘zgu qilinmaydi.

### ⚠️ Rasmlarni almashtirish

Hozirgi 4 ta rasm siz yuborgan fayllardan tayyorlangan: bir xil 4:3 nisbatga
kesilgan, 1000×750 ga keltirilgan va unsharp mask bilan tiniqlashtirilgan
(skript: WIC decode + System.Drawing). Ular **namuna/stok** suratlar, shu
klinikaning bemorlari emas — karusel ostida shu haqda qisqa eslatma bor
(`case.note`). Litsenziyasini tekshiring yoki o‘z suratlaringizga almashtiring.

Haqiqiy bemor suratlarini qo‘yishdan oldin:

1. Bemordan **yozma rozilik** oling (Turkiya va Yevropada bu majburiy).
2. Yuzni to‘liq ko‘rsatmang — faqat tish sohasi.
3. Turkiyada tibbiy reklamada “before/after” ko‘rsatishga cheklov bor —
   avval huquqshunos bilan maslahatlashing.

Almashtirish oson: `assets/img/case-*.jpg` faylini bir xil nom bilan ustiga
yozing. Karta **4:3** nisbatini kutadi (tavsiya: 1000×750 yoki kattaroq).

## Onlayn test (15 savol)

Fayl: `assets/js/quiz.js`. Sahifadagi joyi: hero + statistikadan keyin,
`<section id="quiz">` ichida. Hammasi bitta kichik kartada — bir vaqtning
o'zida faqat bitta savol ko'rsatiladi, shuning uchun ko'p joy egallamaydi.

Qanday ishlaydi:

1. Kirish ekrani → “15 savol” belgisi va “Testni boshlash” tugmasi.
2. Har bir savol: tepada progress chizig'i va “3 / 15” hisoblagich,
   pastda 3–4 ta javob varianti va “Orqaga” tugmasi
   (oldingi javob saqlanib qoladi).
3. Natija: dastlabki xulosa, taxminiy xizmat va narx, qo'shimcha tavsiya,
   “Javoblarni WhatsApp'ga yuborish” tugmasi (15 ta savol va javob
   matn sifatida tayyor holda ketadi) va “Qaytadan boshlash”.

### Ball tizimi

`SCORE` — 15 ta massiv, har bir javob variantiga ball beradi. Kategoriyalar:

| Kod | Ma'nosi |
|---|---|
| `urgent` | shoshilinch ko'rik / og'riq |
| `endo` | kanal davolash |
| `hyg` | gigiyena, milk |
| `aes` | estetika, qoplama |
| `imp` | implantatsiya, protez |
| `ortho` | tishlar qatori, koronka |

Masalan `[{urgent:2,endo:2},{aes:3},{imp:3},{hyg:3}]` — 1-savolning 4 ta
javobi. Eng ko'p ball to'plagan kategoriya asosiy xulosa, ikkinchisi
“qo'shimcha tavsiya” qatorida chiqadi.

### Matnlarni o'zgartirish

`T` obyekti ichida har bir til uchun (`ru`, `tr`, `ar`, `uz`):

- `q` — 15 ta massiv, birinchi element savol, qolganlari javoblar.
  **Javoblar soni va tartibi `SCORE` bilan bir xil bo'lishi shart.**
- `r` — 6 ta natija: `[sarlavha, izoh, xizmat, narx]`.
- Qolgan kalitlar — tugma va yorliq matnlari.

Savol qo'shish yoki olib tashlash uchun `SCORE` va 4 ta tildagi `q` ni
birga tahrirlang, aks holda ballar noto'g'ri hisoblanadi.

> Test tashxis emas — kartada bu haqda ogohlantiruvchi qator bor.

## Xavfsizlik

Sayt to'liq statik: backend yo'q, ma'lumotlar bazasi yo'q, forma yuborilmaydi,
cookie va analitika qo'yilmagan. Bemor javoblari hech qayerga saqlanmaydi —
test natijasi faqat foydalanuvchi o'zi tugmani bosganda WhatsApp'ga matn
sifatida ochiladi.

Qilingan himoya choralari:

- **CSP** (`index.html` ichidagi `Content-Security-Policy` meta): skript faqat
  o'z domenidan, shrift faqat `fonts.gstatic.com` dan, `object-src 'none'`,
  `form-action 'none'`. Begona skript ishga tushmaydi.
- **`referrer` siyosati** — `strict-origin-when-cross-origin`.
- Barcha tashqi havolalarda `rel="noopener"` (tab-nabbing himoyasi).
- Inline `<script>`, `onclick=`, `eval()` — yo'q.
- Repozitoriyda hech qanday kalit, parol yoki token yo'q; `.gitignore` `.env`
  va kalit fayllarni bloklaydi.
- `server.js` faqat `127.0.0.1` ga bog'lanadi (bir Wi-Fi'dagi boshqa qurilmalar
  papkani ko'ra olmaydi) va yo'l `path.relative` bilan tekshiriladi.

### Hosting'da qo'shimcha sozlanadigan narsalar

Meta orqali berib bo'lmaydigan sarlavhalarni server (Netlify / Vercel / Nginx)
tomonida qo'shing:

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### Hal qilinmagan masala — Google Fonts

Shriftlar hozir `fonts.googleapis.com` dan yuklanadi. Bu har bir tashrifchining
IP manzilini Google'ga yuboradi; Germaniya sudi (LG München, 2022) buni GDPR
buzilishi deb topgan. Klinikaning nemis raqami borligini hisobga olib,
shriftlarni **o'z serveringizga ko'chirish** tavsiya etiladi.

## Brauzer qo'llab-quvvatlashi

Chrome, Edge, Safari, Firefox (so'nggi versiyalar). `backdrop-filter` ishlatilgan —
juda eski brauzerlarda shaffoflik oddiy fonga tushadi, lekin sayt ishlaydi.
