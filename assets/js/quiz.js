/* =========================================================
   Smile of Istanbul — 15 savollik ONLAYN TEST
   Bemor qabulga nima bilan kelayotganini oldindan aniqlaydi.
   Savollar 4 tilda; ballar tildan qat'i nazar bir xil.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- ball jadvali (savol -> variant -> kategoriya ballari) ----------
     urgent = shoshilinch, endo = kanal, hyg = gigiyena/milk,
     aes = estetika, imp = implant, ortho = tekislash            */
  var SCORE = [
    [{ urgent: 2, endo: 2 }, { aes: 3 }, { imp: 3 }, { hyg: 3 }],
    [{}, { endo: 1 }, { urgent: 2, endo: 2 }, { urgent: 4, endo: 3 }],
    [{ urgent: 1 }, { endo: 1 }, { endo: 1, hyg: 1 }, { hyg: 1 }],
    [{ aes: 1 }, { endo: 1 }, { urgent: 1 }, {}],
    [{ endo: 2 }, { endo: 1, hyg: 1 }, {}],
    [{ hyg: 3 }, { hyg: 2 }, {}],
    [{}, { imp: 2 }, { imp: 3 }, { imp: 4 }],
    [{}, { aes: 2, hyg: 1 }, { aes: 2 }],
    [{}, { ortho: 2, aes: 1 }, { ortho: 3 }],
    [{}, { hyg: 1 }, { hyg: 2 }, { hyg: 3 }],
    [{ endo: 1 }, { endo: 1 }, { imp: 1 }, { hyg: 1 }],
    [{}, {}, {}, {}],
    [{}, { hyg: 1, aes: 1 }, { hyg: 2, aes: 2 }],
    [{}, {}, {}, {}],
    [{ urgent: 3 }, { urgent: 1 }, {}, {}]
  ];

  var T = {
    ru: {
      label: 'ОНЛАЙН-ТЕСТ',
      title1: 'Узнайте, с чем вы', title2: 'придёте на приём',
      sub: '15 коротких вопросов — примерно 1 минута. Ответы помогут врачу подготовиться заранее.',
      start: 'Начать тест', of: 'из', back: 'Назад', again: 'Пройти заново',
      resLabel: 'Предварительный вывод',
      also: 'Дополнительно стоит обсудить',
      need: 'Вероятно понадобится', price: 'Ориентировочно', send: 'Отправить ответы в WhatsApp',
      note: 'Это не диагноз. Точный план врач составит на осмотре.',
      waIntro: 'Здравствуйте! Я прошёл онлайн-тест на сайте. Мои ответы:',
      waRes: 'Предварительный вывод',
      q: [
        ['Что беспокоит больше всего?', 'Боль', 'Внешний вид', 'Нет зуба', 'Профилактика'],
        ['Болит ли сейчас?', 'Нет', 'Иногда', 'Постоянно', 'Очень сильно'],
        ['Как давно беспокоит?', 'Несколько дней', 'Около месяца', 'Более полугода', 'Давно'],
        ['Какой зуб?', 'Передний', 'Жевательный', 'Зуб мудрости', 'Не знаю'],
        ['Реакция на холодное/горячее?', 'Сильная', 'Слабая', 'Нет'],
        ['Дёсны кровоточат?', 'Часто', 'Иногда', 'Нет'],
        ['Сколько зубов отсутствует?', 'Ни одного', '1–2', '3–5', 'Больше 5'],
        ['Устраивает цвет зубов?', 'Да', 'Нет, желтоватые', 'Есть пятна'],
        ['Зубы ровные?', 'Да', 'Немного кривые', 'Заметно кривые'],
        ['Когда были у стоматолога?', 'Менее 6 месяцев', 'Около года', '2+ года', 'Никогда'],
        ['Что уже делали?', 'Пломбы', 'Лечение каналов', 'Коронки/импланты', 'Ничего'],
        ['Хронические болезни?', 'Нет', 'Аллергия', 'Диабет', 'Давление/сердце'],
        ['Курите?', 'Нет', 'Иногда', 'Да'],
        ['Сколько дней в Стамбуле?', '1 день', '2–3 дня', 'Около недели', 'Живу здесь'],
        ['Когда хотите прийти?', 'Срочно, сегодня', 'На этой неделе', 'В этом месяце', 'Пока планирую']
      ],
      r: {
        urgent: ['Нужен срочный осмотр', 'Ваши ответы указывают на острую боль. Не ждите — такие случаи мы принимаем в день обращения.', 'Осмотр, снимок, снятие боли', 'Осмотр — бесплатно'],
        endo: ['Скорее всего — лечение канала', 'Боль и реакция на температуру чаще всего означают воспаление нерва. Лечение проходит под микроскопом.', 'Эндодонтия, 1–5 каналов', 'от 2700 ₺ (55$)'],
        hyg: ['Начнём с гигиены и дёсен', 'Кровоточивость и давний перерыв в осмотрах — повод начать с чистки и лечения дёсен.', 'Ультразвук, Air Flow, фторирование', '3200 ₺ (65$)'],
        aes: ['Вам подойдёт эстетика', 'Цвет и вид зубов можно изменить за 1–3 визита — отбеливанием или винирами E-max.', 'Отбеливание или виниры', '6900 ₺ (140$) / 11400 ₺ (230$)'],
        imp: ['Рассмотрим имплантацию', 'При отсутствии зубов имплант — самое долговечное решение. Системы Bego, Straumann, Osstem.', 'Имплант + коронка', 'от 450$ (имплант)'],
        ortho: ['Нужно выравнивание', 'Неровные зубы можно исправить винирами или коронками — быстрее, чем брекетами.', 'Виниры E-max / цирконий', 'от 11400 ₺ (230$)']
      }
    },

    tr: {
      label: 'ONLİNE TEST',
      title1: 'Randevuya ne ile', title2: 'geleceğinizi öğrenin',
      sub: '15 kısa soru — yaklaşık 1 dakika. Cevaplarınız hekimin önceden hazırlanmasını sağlar.',
      start: 'Teste başla', of: '/', back: 'Geri', again: 'Yeniden başla',
      resLabel: 'Ön değerlendirme',
      also: 'Ayrıca konuşulmalı',
      need: 'Muhtemelen gerekli', price: 'Yaklaşık', send: 'Cevapları WhatsApp’a gönder',
      note: 'Bu bir teşhis değildir. Kesin planı hekim muayenede belirler.',
      waIntro: 'Merhaba! Sitedeki online testi doldurdum. Cevaplarım:',
      waRes: 'Ön değerlendirme',
      q: [
        ['Sizi en çok ne rahatsız ediyor?', 'Ağrı', 'Görünüm', 'Eksik diş', 'Kontrol'],
        ['Şu anda ağrı var mı?', 'Yok', 'Ara sıra', 'Sürekli', 'Çok şiddetli'],
        ['Ne zamandır şikâyetiniz var?', 'Birkaç gün', 'Yaklaşık bir ay', 'Altı aydan fazla', 'Uzun zamandır'],
        ['Hangi diş?', 'Ön diş', 'Azı dişi', 'Yirmilik diş', 'Bilmiyorum'],
        ['Sıcak/soğuğa hassasiyet?', 'Çok', 'Az', 'Yok'],
        ['Diş etleri kanıyor mu?', 'Sık sık', 'Bazen', 'Hayır'],
        ['Kaç dişiniz eksik?', 'Hiç', '1–2', '3–5', '5’ten fazla'],
        ['Diş renginden memnun musunuz?', 'Evet', 'Hayır, sarımsı', 'Lekeler var'],
        ['Dişleriniz düzgün mü?', 'Evet', 'Biraz çarpık', 'Belirgin çarpık'],
        ['En son ne zaman hekime gittiniz?', '6 aydan az', 'Yaklaşık 1 yıl', '2+ yıl', 'Hiç'],
        ['Daha önce ne yaptırdınız?', 'Dolgu', 'Kanal tedavisi', 'Kaplama/implant', 'Hiçbiri'],
        ['Kronik hastalık var mı?', 'Yok', 'Alerji', 'Diyabet', 'Tansiyon/kalp'],
        ['Sigara içiyor musunuz?', 'Hayır', 'Bazen', 'Evet'],
        ['İstanbul’da kaç gün kalacaksınız?', '1 gün', '2–3 gün', 'Yaklaşık bir hafta', 'Burada yaşıyorum'],
        ['Ne zaman gelmek istersiniz?', 'Acil, bugün', 'Bu hafta', 'Bu ay', 'Henüz planlıyorum']
      ],
      r: {
        urgent: ['Acil muayene gerekiyor', 'Cevaplarınız akut ağrıya işaret ediyor. Beklemeyin — bu durumları aynı gün kabul ediyoruz.', 'Muayene, röntgen, ağrı kesme', 'Muayene — ücretsiz'],
        endo: ['Büyük olasılıkla kanal tedavisi', 'Ağrı ve ısı hassasiyeti genellikle sinir iltihabı demektir. Tedavi mikroskop altında yapılır.', 'Endodonti, 1–5 kanal', '2700 ₺ (55$) ’den'],
        hyg: ['Önce diş eti ve temizlik', 'Kanama ve uzun süre kontrole gitmemek, temizlik ile başlamayı gerektirir.', 'Ultrason, Air Flow, florür', '3200 ₺ (65$)'],
        aes: ['Size estetik uygun', 'Dişlerin rengi ve biçimi 1–3 seansta değişir — beyazlatma veya E-max lamina ile.', 'Beyazlatma veya lamina', '6900 ₺ (140$) / 11400 ₺ (230$)'],
        imp: ['İmplantı değerlendirelim', 'Eksik dişte implant en kalıcı çözümdür. Bego, Straumann, Osstem sistemleri.', 'İmplant + kaplama', '450$ ’den (implant)'],
        ortho: ['Düzeltme gerekiyor', 'Çarpık dişler lamina veya kaplama ile düzeltilebilir — telden çok daha hızlı.', 'E-max lamina / zirkonyum', '11400 ₺ (230$) ’den']
      }
    },

    ar: {
      label: 'اختبار إلكتروني',
      title1: 'اعرف مسبقاً سبب', title2: 'زيارتك للعيادة',
      sub: '١٥ سؤالاً قصيراً — حوالي دقيقة واحدة. إجاباتك تساعد الطبيب على الاستعداد مسبقاً.',
      start: 'ابدأ الاختبار', of: 'من', back: 'رجوع', again: 'إعادة الاختبار',
      resLabel: 'تقييم أولي',
      also: 'يُنصح بمناقشته أيضاً',
      need: 'الأرجح أنك تحتاج', price: 'التكلفة التقريبية', send: 'إرسال الإجابات عبر واتساب',
      note: 'هذا ليس تشخيصاً. الخطة الدقيقة يحددها الطبيب عند الفحص.',
      waIntro: 'مرحباً! أكملت الاختبار الإلكتروني في الموقع. إجاباتي:',
      waRes: 'التقييم الأولي',
      q: [
        ['ما الذي يزعجك أكثر؟', 'ألم', 'المظهر', 'سن مفقود', 'فحص وقائي'],
        ['هل تشعر بألم الآن؟', 'لا', 'أحياناً', 'باستمرار', 'ألم شديد جداً'],
        ['منذ متى تشعر بذلك؟', 'بضعة أيام', 'حوالي شهر', 'أكثر من ستة أشهر', 'منذ زمن طويل'],
        ['أي سن؟', 'سن أمامي', 'ضرس', 'ضرس العقل', 'لا أعرف'],
        ['حساسية من البارد والساخن؟', 'شديدة', 'خفيفة', 'لا توجد'],
        ['هل تنزف اللثة؟', 'كثيراً', 'أحياناً', 'لا'],
        ['كم سناً مفقوداً لديك؟', 'لا يوجد', '١–٢', '٣–٥', 'أكثر من ٥'],
        ['هل أنت راضٍ عن لون أسنانك؟', 'نعم', 'لا، مائلة للاصفرار', 'توجد بقع'],
        ['هل أسنانك مستقيمة؟', 'نعم', 'معوجّة قليلاً', 'معوجّة بوضوح'],
        ['متى زرت طبيب الأسنان آخر مرة؟', 'أقل من ٦ أشهر', 'حوالي سنة', 'أكثر من سنتين', 'لم أزره أبداً'],
        ['ماذا عالجت سابقاً؟', 'حشوات', 'علاج عصب', 'تيجان أو زرعات', 'لا شيء'],
        ['هل لديك أمراض مزمنة؟', 'لا', 'حساسية', 'سكري', 'ضغط أو قلب'],
        ['هل تدخّن؟', 'لا', 'أحياناً', 'نعم'],
        ['كم يوماً ستبقى في إسطنبول؟', 'يوم واحد', '٢–٣ أيام', 'حوالي أسبوع', 'أقيم هنا'],
        ['متى تريد الحضور؟', 'عاجل، اليوم', 'هذا الأسبوع', 'هذا الشهر', 'ما زلت أخطّط']
      ],
      r: {
        urgent: ['تحتاج فحصاً عاجلاً', 'إجاباتك تشير إلى ألم حاد. لا تنتظر — نستقبل هذه الحالات في نفس اليوم.', 'فحص، أشعة، تسكين الألم', 'الفحص — مجاناً'],
        endo: ['الأرجح علاج عصب', 'الألم والحساسية للحرارة غالباً يعنيان التهاب العصب. العلاج يتم تحت المجهر.', 'علاج عصب، ١–٥ قنوات', 'من ٢٧٠٠ ₺ (55$)'],
        hyg: ['نبدأ بالتنظيف واللثة', 'النزيف وانقطاع طويل عن الفحص يستدعيان البدء بالتنظيف وعلاج اللثة.', 'موجات فوق صوتية، Air Flow، فلورايد', '٣٢٠٠ ₺ (65$)'],
        aes: ['التجميل هو الأنسب لك', 'لون الأسنان وشكلها يتغيران خلال ١–٣ زيارات — بالتبييض أو عدسات E-max.', 'تبييض أو عدسات', '٦٩٠٠ ₺ (140$) / ١١٤٠٠ ₺ (230$)'],
        imp: ['لننظر في الزراعة', 'عند فقدان الأسنان تبقى الزراعة الحل الأطول عمراً. أنظمة Bego وStraumann وOsstem.', 'زرعة + تاج', 'من 450$ (الزرعة)'],
        ortho: ['تحتاج إلى تقويم المظهر', 'الأسنان المعوجّة تُصحَّح بالعدسات أو التيجان — أسرع بكثير من التقويم المعدني.', 'عدسات E-max / زيركون', 'من ١١٤٠٠ ₺ (230$)']
      }
    },

    uz: {
      label: 'ONLAYN TEST',
      title1: 'Qabulga nima bilan', title2: 'kelayotganingizni biling',
      sub: '15 ta qisqa savol — taxminan 1 daqiqa. Javoblaringiz shifokorga oldindan tayyorlanishga yordam beradi.',
      start: 'Testni boshlash', of: '/', back: 'Orqaga', again: 'Qaytadan boshlash',
      resLabel: 'Dastlabki xulosa',
      also: 'Qo‘shimcha muhokama',
      need: 'Ehtimol kerak bo‘ladi', price: 'Taxminiy narx', send: 'Javoblarni WhatsApp’ga yuborish',
      note: 'Bu tashxis emas. Aniq rejani shifokor ko‘rikda tuzadi.',
      waIntro: 'Assalomu alaykum! Saytdagi onlayn testni to‘ldirdim. Javoblarim:',
      waRes: 'Dastlabki xulosa',
      q: [
        ['Sizni nima ko‘proq bezovta qilmoqda?', 'Og‘riq', 'Tashqi ko‘rinish', 'Tish yo‘q', 'Profilaktika'],
        ['Hozir og‘riyaptimi?', 'Yo‘q', 'Goh-goh', 'Doimiy', 'Juda kuchli'],
        ['Qachondan beri bezovta qilmoqda?', 'Bir necha kun', 'Taxminan bir oy', 'Olti oydan ko‘p', 'Ancha vaqtdan beri'],
        ['Qaysi tish?', 'Old tish', 'Oziq tish', 'Aql tishi', 'Bilmayman'],
        ['Sovuq/issiqqa ta’sirchanlik?', 'Kuchli', 'Kuchsiz', 'Yo‘q'],
        ['Milk qonaydimi?', 'Tez-tez', 'Ba’zan', 'Yo‘q'],
        ['Nechta tish yo‘q?', 'Bittasi ham', '1–2 ta', '3–5 ta', '5 tadan ko‘p'],
        ['Tish rangi sizni qoniqtiradimi?', 'Ha', 'Yo‘q, sarg‘ish', 'Dog‘lar bor'],
        ['Tishlaringiz tekismi?', 'Ha', 'Biroz qiyshiq', 'Sezilarli qiyshiq'],
        ['Oxirgi marta shifokorda qachon bo‘lgansiz?', '6 oydan kam', 'Taxminan 1 yil', '2 yildan ko‘p', 'Hech qachon'],
        ['Avval nima qildirgansiz?', 'Plomba', 'Kanal davolash', 'Koronka/implant', 'Hech narsa'],
        ['Surunkali kasallik bormi?', 'Yo‘q', 'Allergiya', 'Qandli diabet', 'Bosim/yurak'],
        ['Chekasizmi?', 'Yo‘q', 'Ba’zan', 'Ha'],
        ['Istanbulda necha kun bo‘lasiz?', '1 kun', '2–3 kun', 'Taxminan bir hafta', 'Shu yerda yashayman'],
        ['Qachon kelmoqchisiz?', 'Shoshilinch, bugun', 'Shu hafta', 'Shu oy', 'Hozircha rejalashtiryapman']
      ],
      r: {
        urgent: ['Shoshilinch ko‘rik kerak', 'Javoblaringiz o‘tkir og‘riqqa ishora qilmoqda. Kutmang — bunday holatlarni o‘sha kuni qabul qilamiz.', 'Ko‘rik, rentgen, og‘riqni qoldirish', 'Ko‘rik — bepul'],
        endo: ['Ehtimol — kanal davolash', 'Og‘riq va haroratga ta’sirchanlik ko‘pincha nerv yallig‘lanishini bildiradi. Davolash mikroskop ostida.', 'Endodontiya, 1–5 kanal', '2700 ₺ (55$) dan'],
        hyg: ['Gigiyena va milkdan boshlaymiz', 'Qonash va uzoq vaqt ko‘rikka bormaslik — tozalashdan boshlash kerakligini bildiradi.', 'Ultratovush, Air Flow, ftorlash', '3200 ₺ (65$)'],
        aes: ['Sizga estetika mos keladi', 'Tish rangi va shakli 1–3 tashrifda o‘zgaradi — oqartirish yoki E-max vinir bilan.', 'Oqartirish yoki vinir', '6900 ₺ (140$) / 11400 ₺ (230$)'],
        imp: ['Implantatsiyani ko‘rib chiqamiz', 'Tish yo‘q bo‘lsa, implant eng uzoq muddatli yechim. Bego, Straumann, Osstem tizimlari.', 'Implant + koronka', '450$ dan (implant)'],
        ortho: ['Tekislash kerak', 'Qiyshiq tishlarni vinir yoki koronka bilan to‘g‘rilash mumkin — breketdan ancha tez.', 'E-max vinir / sirkoniy', '11400 ₺ (230$) dan']
      }
    }
  };

  var ICON = {
    urgent: 'ic-bolt', endo: 'ic-canal', hyg: 'ic-brush',
    aes: 'ic-shine', imp: 'ic-implant', ortho: 'ic-crown'
  };

  var WA = 'https://wa.me/4917628514554';

  var root, lang = 'ru', step = 0, answers = [];

  function t() { return T[lang] || T.ru; }

  function reset() { step = 0; answers = []; }

  function tally() {
    var sum = { urgent: 0, endo: 0, hyg: 0, aes: 0, imp: 0, ortho: 0 };
    answers.forEach(function (pick, i) {
      var w = SCORE[i] && SCORE[i][pick];
      if (!w) return;
      for (var k in w) sum[k] += w[k];
    });
    var order = Object.keys(sum).sort(function (a, b) { return sum[b] - sum[a]; });
    if (sum[order[0]] === 0) order[0] = 'hyg';
    return order;
  }

  function waLink() {
    var d = t();
    var top = tally()[0];
    var lines = answers.map(function (pick, i) {
      return (i + 1) + ') ' + d.q[i][0] + ' — ' + d.q[i][pick + 1];
    });
    var msg = d.waIntro + '\n\n' + lines.join('\n') +
      '\n\n' + d.waRes + ': ' + d.r[top][0];
    return WA + '?text=' + encodeURIComponent(msg);
  }

  /* ---------- views ---------- */

  function viewIntro() {
    var d = t();
    return '' +
      '<div class="q-intro">' +
        '<span class="q-badge"><svg viewBox="0 0 24 24"><use href="#ic-tap"/></svg>15 ' + (lang === 'ar' ? 'سؤال' : lang === 'ru' ? 'вопросов' : lang === 'tr' ? 'soru' : 'savol') + '</span>' +
        '<p class="q-introtext">' + d.sub + '</p>' +
        '<button class="btn btn-primary q-start" type="button">' + d.start +
          '<svg class="arr" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
        '</button>' +
      '</div>';
  }

  function viewQuestion() {
    var d = t(), q = d.q[step], pct = Math.round((step / d.q.length) * 100);
    var opts = '';
    for (var i = 1; i < q.length; i++) {
      opts += '<button class="q-opt' + (answers[step] === i - 1 ? ' on' : '') +
              '" type="button" data-pick="' + (i - 1) + '">' +
                '<span class="q-dot"></span><span>' + q[i] + '</span>' +
              '</button>';
    }
    return '' +
      '<div class="q-top">' +
        '<span class="q-count"><b dir="ltr">' + (step + 1) + '</b> ' + d.of + ' <span dir="ltr">' + d.q.length + '</span></span>' +
        '<div class="q-bar"><i style="width:' + pct + '%"></i></div>' +
      '</div>' +
      '<p class="q-text">' + q[0] + '</p>' +
      '<div class="q-opts">' + opts + '</div>' +
      (step > 0 ? '<button class="q-back" type="button">&#8592; ' + d.back + '</button>' : '');
  }

  function viewResult() {
    var d = t(), order = tally(), top = order[0], second = order[1];
    var r = d.r[top];
    return '' +
      '<div class="q-result">' +
        '<span class="r-label">' + d.resLabel + '</span>' +
        '<div class="r-head">' +
          '<span class="r-ico ico-tile"><svg viewBox="0 0 24 24"><use href="#' + ICON[top] + '"/></svg></span>' +
          '<div><h3 class="r-title">' + r[0] + '</h3><p class="r-text">' + r[1] + '</p></div>' +
        '</div>' +
        '<div class="r-rows">' +
          '<div class="r-row"><span>' + d.need + '</span><b>' + r[2] + '</b></div>' +
          '<div class="r-row"><span>' + d.price + '</span><b dir="ltr">' + r[3] + '</b></div>' +
          '<div class="r-row"><span>' + d.also + '</span><b>' + d.r[second][2] + '</b></div>' +
        '</div>' +
        '<div class="r-actions">' +
          '<a class="btn btn-primary" href="' + waLink() + '" target="_blank" rel="noopener">' +
            '<svg class="ico-wa" viewBox="0 0 24 24"><use href="#ic-wa"/></svg>' + d.send +
          '</a>' +
          '<button class="q-again btn btn-ghost" type="button">' + d.again + '</button>' +
        '</div>' +
        '<p class="r-note">' + d.note + '</p>' +
      '</div>';
  }

  function render() {
    if (!root) return;
    var d = t();
    var head = root.parentNode.querySelector('.quiz-head');
    if (head) {
      head.querySelector('.sec-label').textContent = d.label;
      head.querySelector('.q-t1').textContent = d.title1;
      head.querySelector('.q-t2').textContent = d.title2;
    }
    root.innerHTML = step < 0 ? viewIntro() : (step >= d.q.length ? viewResult() : viewQuestion());
  }

  /* ---------- events ---------- */
  function onClick(e) {
    var pick = e.target.closest('.q-opt');
    if (pick) {
      answers[step] = +pick.getAttribute('data-pick');
      step++;
      render();
      return;
    }
    if (e.target.closest('.q-start')) { step = 0; render(); return; }
    if (e.target.closest('.q-back')) { step = Math.max(0, step - 1); render(); return; }
    if (e.target.closest('.q-again')) { reset(); step = -1; render(); }
  }

  window.SOI_QUIZ = function (l) {
    root = document.getElementById('quizBody');
    if (!root) return;
    if (l && T[l]) lang = l;
    if (!root.dataset.bound) {
      root.addEventListener('click', onClick);
      root.dataset.bound = '1';
      step = -1;
    }
    render();
  };
})();
