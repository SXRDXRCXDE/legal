export const LIFE_CASES = [
  {
    id: 'case-akademik',
    directionId: 'huquq-majburiyat',
    title: 'Akademik ta’til arizasini dekanat qabul qilmayapti',
    badge: 'Akademik huquq',
    situation:
      '2-kurs talabasi Jasur sog‘lig‘ini tiklash uchun shifokorlar komissiyasi xulosasi bilan dekanatga akademik ta’til so‘rab murojaat qildi. Biroq dekanat xodimi “Hozir semestr o‘rtasi, ta’til olsang o‘qishdan chetlashtirilasan va keyin barcha fanlarni qayta o‘qiysan” deb arizani qabul qilmadi.',
    choices: [
      {
        label: 'Dekanat gapiga ishonib, ariza bermasdan qaytib ketish',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri. VMQ-344 qaroriga ko‘ra, akademik ta’til berilishi talabani OTMdan chetlashtirish hisoblanmaydi va sog‘liqni tiklash ta’til uchun qonuniy asosdir.',
      },
      {
        label: 'Ariza va tibbiy xulosani Registrator ofisi / devonxona orqali rasmiy ro‘yxatdan o‘tkazib topshirish',
        isCorrect: true,
        feedback:
          'To‘g‘ri! Rasmiy ro‘yxatdan o‘tgan murojaat 1 hafta ichida ko‘rib chiqilishi shart, ta’tildan qaytgach esa avval o‘zlashtirilgan fanlar qayta o‘qitilmaydi.',
      },
      {
        label: 'Darslarga sababsiz kirmasdan uyda qolish',
        isCorrect: false,
        feedback:
          'Xato qaror. Rasmiy buyruqsiz dars qoldirish akademik qarzdorlik va chetlashtirishga olib kelishi mumkin.',
      },
    ],
    legalSolution:
      'Vazirlar Mahkamasining 2021-yil 3-iyundagi 344-son qaroriga muvofiq, salomatlikni tiklash akademik ta’til olishning bevosita asosidir. Talaba ariza topshirgach, murojaat bir hafta muddatda ko‘rib chiqilib rektor buyrug‘i bilan rasmiylashtiriladi. Ta’tildan qaytgan talabani ilgari o‘zlashtirgan fanlari bo‘yicha qayta o‘qitish qat’iyan taqiqlanadi.',
    steps: [
      'Tibbiy maslahat komissiyasi (TMK) xulosasi va arizani tayyorlang.',
      'Arizani 2 nusxada OTM devonxonasiga (yoki Registrator ofisiga) topshirib, kirish raqami va sanasini oling.',
      '1 hafta ichida javob berilmasa, OTM rektori va yuridik bo‘limiga VMQ-344 qaroriga asoslanib murojaat qiling.',
    ],
    lawRef: 'VMQ-344-son qaror (03.06.2021)',
    lexuzUrl: 'https://lex.uz/docs/5443293',
    xp: 30,
  },
  {
    id: 'case-stipendiya',
    directionId: 'stipendiya-kontrakt',
    title: 'Bitta fandan “qoniqarli” (3) baho olganda stipendiya kesiladimi?',
    badge: 'Stipendiya',
    situation:
      'Davlat grantida o‘qiyotgan Madina semestrda jami 6 ta fandan imtihon topshirdi. U 5 ta fandan “4” va “5”, faqat 1 ta fandan “qoniqarli” (68 ball) baho oldi. Guruh sardori unga keyingi semestrda umuman stipendiya berilmasligini aytdi.',
    choices: [
      {
        label: 'To‘g‘ri, bitta “3” baho bo‘lsa ham stipendiya to‘xtatiladi',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri! VMQ-59 qaroriga ko‘ra, stipendiya faqat fanlarning 30 foizi va undan ortig‘idan “qoniqarli” baho olinganda to‘xtatiladi.',
      },
      {
        label: '6 ta fandan 1 tasi 16.7% ni tashkil qiladi (< 30%), shuning uchun bazaviy stipendiya saqlanadi',
        isCorrect: true,
        feedback:
          'Ajoyib! 1 / 6 = 16.7%, bu 30% chegaradan kam. Demak, Madina keyingi semestrda ham bazaviy stipendiyasini oladi.',
      },
      {
        label: 'Grantdan kontraktga tushirib yuboriladi',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri. “Qoniqarli” baho olish akademik qarzdorlik emas va talabani grantdan mahrum qilmaydi.',
      },
    ],
    legalSolution:
      'VMQ-59-son qarorga binoan, semestr yakuni bo‘yicha fanlardan o‘zlashtirish ko‘rsatkichlarining 30 foizi va undan ortiq qismi “qoniqarli” (71 balldan past) bo‘lgan talabalarga navbatdagi semestrda stipendiya tayinlanmaydi. 6 ta fandan 1 tasida “3” baho olish 16,7 foizga teng — demak bazaviy stipendiya to‘liq saqlanadi.',
    steps: [
      'Semestrdagi jami fanlar soni va “qoniqarli” baholar foizini hisoblang.',
      'Agar ko‘rsatkich 30% dan kam bo‘lsa-yu stipendiya to‘lanmasa, buxgalteriya va dekanatga VMQ-59 asosida murojaat qiling.',
      'Agar baho adolatsiz qo‘yilgan deb hisoblasangiz, apellyatsiya komissiyasiga ariza bering.',
    ],
    lawRef: 'VMQ-59-son qaror (31.01.2020)',
    lexuzUrl: 'https://lex.uz/docs/4710184',
    xp: 30,
  },
  {
    id: 'case-ijara',
    directionId: 'ijara-yotoqxona',
    title: 'Ijara uy egasi shartnomasiz chiqarib yubormoqchi',
    badge: 'Ijara huquqi',
    situation:
      '3 nafar talaba Toshkentda uy ijaraga olishdi. Uy egasi soliq to‘lamaslik uchun ijara shartnomasi tuzishdan bosh tortdi va 2 oydan keyin “Narxni 2 baravar oshiraman, yoqmasa ertaga chiqib ketinglar” deb talab qo‘ydi.',
    choices: [
      {
        label: 'Shartnomasiz ham hech narsa qilib bo‘lmaydi, darhol ko‘chib ketish kerak',
        isCorrect: false,
        feedback:
          'Qisman xato. Bunday muammoga tushmaslik va ijara kompensatsiyasi olish uchun boshidanoq ijara.soliq.uz orqali shartnoma tuzish kerak edi.',
      },
      {
        label: 'VMQ-605 va Fuqarolik kodeksiga ko‘ra barcha talabalarni ko‘rsatgan holda ijara.soliq.uz shartnomasini rasmiylashtirishni talab qilish',
        isCorrect: true,
        feedback:
          'To‘g‘ri! Rasmiy shartnoma narxni bir tomonlama oshirish va asossiz haydab chiqarishdan himoya qiladi, hamda budjetdan ijara kompensatsiyasini olish huquqini beradi.',
      },
      {
        label: 'Faqat bitta talaba nomiga og‘zaki kelishuv qoldirish',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri. VMQ-605 qaroriga ko‘ra, bitta uyda yashovchi barcha talabalar shartnomada qayd etilishi shart.',
      },
    ],
    legalSolution:
      'Fuqarolik kodeksiga ko‘ra, uy-joy ijarasi shartnomasi yozma tuzilishi va soliq organlarida (ijara.soliq.uz) hisobga qo‘yilishi lozim. Shartnoma muddati davomida uy egasi narxni o‘zboshimchalik bilan oshira olmaydi. Shuningdek, VMQ-605 qarori asosida shartnomada ko‘rsatilgan barcha kunduzgi ta’lim talabalari oylik ijara to‘lovining bir qismini davlat budjetidan qoplab olish huquqiga ega.',
    steps: [
      'Ijaraga kirishda albatta yozma shartnoma tuzing va unda barcha sherik talabalar F.I.Sh. ni kiriting.',
      'Shartnomani ijara.soliq.uz tizimi orqali ro‘yxatdan o‘tkazing.',
      'Shartnoma nusxasi bilan fakultetdagi turar joy bo‘limiga ijara kompensatsiyasi uchun ariza topshiring.',
    ],
    lawRef: 'VMQ-605 (24.09.2021) va Fuqarolik kodeksi',
    lexuzUrl: 'https://lex.uz/docs/5657514',
    xp: 30,
  },
  {
    id: 'case-mehnat',
    directionId: 'mehnat',
    title: 'Kafe ish beruvchisi talabaga oylik bermayapti',
    badge: 'Mehnat huquqi',
    situation:
      'Kunduzgi bo‘limda o‘qiydigan Sardor darsdan keyin kafeda ofitsiant bo‘lib 1 oy ishladi. Ish beruvchi “Talabaga mehnat shartnomasi mumkin emas” deb shartnoma tuzmagan va oy oxirida “Sinov muddatidan o‘tmading” deb maosh bermadi.',
    choices: [
      {
        label: 'Talabaga rostdan ham mehnat shartnomasi tuzilmaydi, iloji yo‘q',
        isCorrect: false,
        feedback:
          'Mutlaqo noto‘g‘ri! Talaba darsdan bo‘sh vaqtida rasmiy mehnat shartnomasi asosida ishlashga to‘liq haqli.',
      },
      {
        label: 'Ishlagan kunlarini tasdiqlovchi dalillar (yozishmalar, smena jadvali, kameralar) bilan Mehnat inspeksiyasiga murojaat qilish',
        isCorrect: true,
        feedback:
          'To‘g‘ri! Yangi Mehnat kodeksiga ko‘ra, xodim ishga qo‘yilgan bo‘lsa, mehnat munosabatlari vujudga kelgan hisoblanadi va sinov davri uchun ham haq to‘lanishi shart.',
      },
      {
        label: 'Kafe jihozlarini olib qo‘yib qarzni undirish',
        isCorrect: false,
        feedback:
          'Xavfli va noqonuniy! O‘zboshimchalik bilan birovning mulkini olish ma’muriy yoki jinoiy javobgarlikka olib keladi.',
      },
    ],
    legalSolution:
      'O‘zbekiston Respublikasining yangi Mehnat kodeksi (O‘RQ-798) talabalarning o‘qishdan bo‘sh vaqtda ishlashini cheklamaydi. Sinov muddatida ham xodim bilan mehnat shartnomasi tuziladi va bajarilgan ish uchun haq to‘lanishi majburiy. Ish beruvchi shartnoma tuzmasdan ishlatgan bo‘lsa, Davlat mehnat inspeksiyasi (1176) va sud orqali ish haqini undirish mumkin.',
    steps: [
      'Ishlaganingizni isbotlovchi dalillar (Telegram yozishmalar, karta o‘tkazmalari, hamkasblar guvohligi)ni saqlang.',
      'Ish beruvchiga yozma talabnoma bering.',
      'Davlat mehnat inspeksiyasiga (1176 qisqa raqami yoki mehnat.uz) shikoyat yuboring.',
    ],
    lawRef: 'Mehnat kodeksi (O‘RQ-798-son)',
    lexuzUrl: 'https://lex.uz/docs/6257288',
    xp: 30,
  },
  {
    id: 'case-kiber',
    directionId: 'kiberxavfsizlik',
    title: 'Telegram kanalda talabaning shaxsiy surati va raqami tarqatildi',
    badge: 'Kiberxavfsizlik',
    situation:
      'Noma’lum shaxs talabaning shaxsiy fotosurati va telefon raqamini ruxsatsiz Telegram guruhga joylab, haqoratli izoh yozdi va postni o‘chirish uchun pul talab qildi.',
    choices: [
      {
        label: 'Talab qilingan pulni o‘tkazib berish',
        isCorrect: false,
        feedback:
          'Hech qachon pul bermang! Bu tovlamachilik jinoyati bo‘lib, pul bersangiz ham shantaj davom etishi mumkin.',
      },
      {
        label: 'Barcha yozishma va post skrinshotlarini saqlab, 102 orqali IIV Kiberxavfsizlik bo‘limiga ariza berish',
        isCorrect: true,
        feedback:
          'To‘g‘ri! Bu holat O‘RQ-547 (shaxsiy ma’lumotlar daxlsizligi) buzilishi hamda Jinoyat kodeksining tovlamachilik va shaxsiy hayot daxlsizligini buzish moddalari bilan jazolanadi.',
      },
      {
        label: 'Telegram akkauntni o‘chirib tashlab jim yurish',
        isCorrect: false,
        feedback:
          'Akkaunt o‘chirilsa dalillar yo‘qolishi mumkin. Avval dalillarni qayd etib, huquq-tartibot organlariga murojaat qilish lozim.',
      },
    ],
    legalSolution:
      '“Shaxsga doir ma’lumotlar to‘g‘risida”gi O‘RQ-547-son Qonunga binoan, fuqaroning shaxsiy ma’lumotlari va tasvirini roziliksiz tarqatish qonunga ziddir. Postni o‘chirish evaziga pul talab qilish esa Jinoyat kodeksiga ko‘ra tovlamachilik sifatida baholanadi va jinoiy javobgarlikka sabab bo‘ladi.',
    steps: [
      'Post havolasi, admin profili IDsi va shantaj yozishmalarini skrinshot va ekran yozuvi (screen record) qiling.',
      '102 raqamiga qo‘ng‘iroq qiling yoki yaqin IIB / Kiberxavfsizlik bo‘linmasiga yozma ariza topshiring.',
      'Telegram support (@notoscam / abuse@telegram.org) orqali ham kanalga shikoyat yuboring.',
    ],
    lawRef: 'O‘RQ-547 (02.07.2019) va Jinoyat kodeksi',
    lexuzUrl: 'https://lex.uz/docs/4407851',
    xp: 30,
  },
  {
    id: 'case-yotoqxona',
    directionId: 'ijara-yotoqxona',
    title: '1-kurs talabasiga yotoqxonada “joy yo‘q” deb rad javob berildi',
    badge: 'Yotoqxona',
    situation:
      'Boshqa viloyatdan kelgan 1-kurs talabasi yotoqxona mudiriga murojaat qilganida, mudir “Joylar 3-4-kurslarga to‘lib bo‘lgan, avval ular joylashadi” deb javob berdi.',
    choices: [
      {
        label: 'Rozi bo‘lib chiqib ketish, chunki yuqori kurslar ustunroq',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri! VMQ-376 qaroriga ko‘ra, aksincha, yotoqxonadagi o‘rinlarning 55–65 foizi aynan 1-kurs talabalari uchun ajratiladi.',
      },
      {
        label: 'VMQ-376 qarori asosida my.gov.uz / Davlat xizmatlari orqali elektron ariza topshirish va kvotani talab qilish',
        isCorrect: true,
        feedback:
          'To‘g‘ri! Joylashtirish mudirning og‘zaki qarori bilan emas, VMQ-376 reglamenti bo‘yicha shaffof elektron navbat asosida amalga oshiriladi.',
      },
      {
        label: 'Mudirga norasmiy to‘lov taklif qilish',
        isCorrect: false,
        feedback:
          'Mutlaqo mumkin emas! Bu korrupsiya va jinoiy javobgarlikka sabab bo‘ladi.',
      },
    ],
    legalSolution:
      'Vazirlar Mahkamasining 2023-yil 14-avgustdagi 376-son qarori bilan tasdiqlangan reglamentga muvofiq, talabalarni turar joyga joylashtirish elektron tizim orqali 1-avgustdan boshlab amalga oshiriladi. Bunda umumiy bo‘sh o‘rinlarning 55–65 foizi 1-kurs talabalariga ajratilishi belgilangan.',
    steps: [
      'my.gov.uz portali yoki Davlat xizmatlari markazi orqali yotoqxona uchun elektron ariza topshiring.',
      'Imtiyozli toifaga kirsangiz (ijtimoiy himoya reyestri, yetimlik, nogironlik), tegishli hujjatlarni biriktiring.',
      'Navbat shaffofligi buzilsa, OTMning Korrupsiyaga qarshi kurashish (Komplayens) bo‘limiga murojaat qiling.',
    ],
    lawRef: 'VMQ-376-son qaror (14.08.2023)',
    lexuzUrl: 'https://lex.uz/docs/6580971',
    xp: 30,
  },
  {
    id: 'case-apellyatsiya',
    directionId: 'talim',
    title: 'Yakuniy imtihon bahosidan norozi talabaning huquqi',
    badge: 'Ta’lim huquqi',
    situation:
      'Talaba yakuniy nazorat yozma ishini to‘liq yozganini biladi, lekin tizimda unga kutilmaganda past ball qo‘yilgan. O‘qituvchi esa “Ishingni ko‘rsatmayman, ball qo‘yib bo‘lingan” dedi.',
    choices: [
      {
        label: 'Bahoni o‘zgartirib bo‘lmaydi deb qo‘l siltab ketish',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri. “Ta’lim to‘g‘risida”gi Qonun va OTM baholash nizomiga ko‘ra, talaba o‘z ishini ko‘rish va apellyatsiya berish huquqiga ega.',
      },
      {
        label: 'Natija e’lon qilingandan so‘ng belgilangan muddatda apellyatsiya komissiyasiga yozma ariza berish',
        isCorrect: true,
        feedback:
          'To‘g‘ri! Apellyatsiya komissiyasi talaba ishtirokida yozma ishni qayta tekshirib, asosli xulosa chiqarishi shart.',
      },
      {
        label: 'Ijtimoiy tarmoqda o‘qituvchini haqorat qilib post yozish',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri. Haqorat qilish Ma’muriy javobgarlik kodeksi bo‘yicha javobgarlikka sabab bo‘ladi, muammoni esa hal qilmaydi.',
      },
    ],
    legalSolution:
      '“Ta’lim to‘g‘risida”gi O‘RQ-637-son Qonun hamda oliy ta’lim muassasalarida baholash tartibi qoidalariga ko‘ra, baholash shaffof bo‘lishi kerak. Talaba imtihon natijasidan norozi bo‘lganda apellyatsiya komissiyasiga ariza berib, o‘z ishining xolis qayta ko‘rib chiqilishini talab qilish huquqiga ega.',
    steps: [
      'Natija chiqqan kundan boshlab (odatda 24–72 soat ichida) dekanat yoki Registrator ofisiga apellyatsiya arizasi topshiring.',
      'Apellyatsiya yig‘ilishida shaxsan qatnashib, yozma ishingiz va baholash mezonini solishtiring.',
      'Natijadan qoniqmasangiz, ta’lim sifatini nazorat qilish bo‘limiga murojaat qiling.',
    ],
    lawRef: '“Ta’lim to‘g‘risida”gi Qonun (O‘RQ-637)',
    lexuzUrl: 'https://lex.uz/docs/5013007',
    xp: 30,
  },
  {
    id: 'case-yosh-mutaxassis',
    directionId: 'yoshlar',
    title: 'Bitiruvchi “yosh mutaxassis” sifatida ishga kirishda sinov muddati',
    badge: 'Yoshlar huquqi',
    situation:
      '23 yoshli bitiruvchi Dilnoza OTMni tamomlaganidan 6 oy o‘tib o‘z ixtisosligi bo‘yicha birinchi marta davlat tashkilotiga ishga kirmoqda. Kadrlar bo‘limi unga “6 oylik dastlabki sinov muddati qo‘yamiz” dedi.',
    choices: [
      {
        label: '6 oylik sinov muddati hamma uchun qonuniy',
        isCorrect: false,
        feedback:
          'Noto‘g‘ri! Mehnat kodeksida dastlabki sinov muddati odatda 3 oydan oshmasligi va bitirib birinchi marta ixtisosligi bo‘yicha ishga kiruvchilarga sinov muddati belgilanmasligi ko‘rsatilgan.',
      },
      {
        label: 'O‘RQ-406 (“yosh mutaxassis”) va Mehnat kodeksi bo‘yicha dastlabki sinov muddati qo‘llanmasligini bildirish',
        isCorrect: true,
        feedback:
          'To‘g‘ri! Bitirganidan keyin 3 yil ichida ixtisosligi bo‘yicha birinchi marta ishga kirayotgan yosh mutaxassis uchun dastlabki sinov muddati belgilanmaydi.',
      },
      {
        label: 'Diplom ko‘rsatmasdan oddiy ishchi sifatida kirish',
        isCorrect: false,
        feedback:
          'Bu sizni yosh mutaxassis maqomi va qonuniy imtiyozlardan mahrum qiladi.',
      },
    ],
    legalSolution:
      '“Yoshlarga oid davlat siyosati to‘g‘risida”gi O‘RQ-406-son Qonunga muvofiq, oliy ta’lim muassasasini bitirib, 3 yil ichida ixtisosligi bo‘yicha ishga kirgan 30 yoshgacha bo‘lgan shaxs “yosh mutaxassis” hisoblanadi. Mehnat kodeksi (O‘RQ-798) esa OTMni tamomlab birinchi marta mutaxassisligi bo‘yicha ishga kirayotgan bitiruvchilarga dastlabki sinov muddati belgilanmasligini kafolatlaydi.',
    steps: [
      'Diplom va mehnat daftarchasi (YMMT ma’lumoti) orqali birinchi marta mutaxassislik bo‘yicha ishga kirayotganingizni ko‘rsating.',
      'Kadrlar bo‘limiga Mehnat kodeksidagi tegishli kafolatni eslating.',
      'Shartnoma imzolanishidan avval sinov muddati bandini olib tashlashni so‘rang.',
    ],
    lawRef: 'O‘RQ-406 va Mehnat kodeksi (O‘RQ-798)',
    lexuzUrl: 'https://lex.uz/docs/-3028393',
    xp: 30,
  },
]
