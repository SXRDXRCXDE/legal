export const QUIZ_QUESTIONS = [
  // 1. Konstitutsiya (3)
  {
    id: 'q-konst-1',
    directionId: 'konstitutsiya',
    question: '2023-yil 30-aprelda qabul qilingan yangi tahrirdagi O‘zbekiston Respublikasi Konstitutsiyasi nechta moddadan iborat?',
    options: ['128 modda', '155 modda', '142 modda', '160 modda'],
    correctIndex: 1,
    explanation:
      'Yangi tahrirdagi O‘zbekiston Respublikasi Konstitutsiyasi muqaddima, 6 ta bo‘lim, 27 bob va 155 moddadan iborat.',
    lawRef: 'Konstitutsiya (30.04.2023)',
    lexuzUrl: 'https://lex.uz/docs/6445145',
  },
  {
    id: 'q-konst-2',
    directionId: 'konstitutsiya',
    question: 'Yangi Konstitutsiyaning qaysi moddasida oliy ta’lim tashkilotlarining akademik erkinlik huquqi mustahkamlangan?',
    options: ['25-modda', '42-modda', '51-modda', '88-modda'],
    correctIndex: 2,
    explanation:
      'Konstitutsiyaning 51-moddasida fuqarolarning tanlov asosida davlat granti hisobidan oliy ta’lim olishi hamda oliy ta’lim tashkilotlarining akademik erkinlik huquqi belgilangan.',
    lawRef: 'Konstitutsiya, 51-modda',
    lexuzUrl: 'https://lex.uz/docs/6445145',
  },
  {
    id: 'q-konst-3',
    directionId: 'konstitutsiya',
    question: 'Konstitutsiyaning 79-moddasi asosan kimlarning huquq va manfaatlarini himoya qilishga bag‘ishlangan?',
    options: ['Yoshlarning', 'Tadbirkorlarning', 'Xorijiy investorlarning', 'Nafaqaxo‘rlarning'],
    correctIndex: 0,
    explanation:
      'Konstitutsiyaning 79-moddasiga ko‘ra, davlat yoshlarning shaxsiy, siyosiy, iqtisodiy, ijtimoiy, madaniy va ekologik huquqlari himoya qilinishini ta’minlaydi.',
    lawRef: 'Konstitutsiya, 79-modda',
    lexuzUrl: 'https://lex.uz/docs/6445145',
  },

  // 2. Ta'lim to'g'risidagi qonun (3)
  {
    id: 'q-talim-1',
    directionId: 'talim',
    question: 'Amaldagi “Ta’lim to‘g‘risida”gi O‘RQ-637-son Qonun qachon qabul qilingan?',
    options: ['2018-yil 10-may', '2020-yil 23-sentabr', '2022-yil 1-mart', '2023-yil 30-aprel'],
    correctIndex: 1,
    explanation:
      'Yangi tahrirdagi “Ta’lim to‘g‘risida”gi O‘RQ-637-son Qonun 2020-yil 23-sentabrda qabul qilingan.',
    lawRef: 'O‘RQ-637-son Qonun',
    lexuzUrl: 'https://lex.uz/docs/5013007',
  },
  {
    id: 'q-talim-2',
    directionId: 'talim',
    question: '“Ta’lim to‘g‘risida”gi Qonunga ko‘ra, qaysi ta’lim shakli ishlab chiqarishdan ajralmagan holda o‘qishga kiradi?',
    options: ['Faqat kunduzgi', 'Sirtqi, kechki va masofaviy', 'Faqat doktorantura', 'Boshlang‘ich ta’lim'],
    correctIndex: 1,
    explanation:
      'Qonunning 15-moddasiga muvofiq, sirtqi, kechki va masofaviy ta’lim ishlab chiqarishdan ajralmagan holda ta’lim olish shakllariga kiradi.',
    lawRef: 'O‘RQ-637-son, 15-modda',
    lexuzUrl: 'https://lex.uz/docs/5013007',
  },
  {
    id: 'q-talim-3',
    directionId: 'talim',
    question: 'O‘RQ-637-son Qonun bo‘yicha ta’lim oluvchilarning majburiyatiga qaysi biri kiradi?',
    options: [
      'O‘qituvchining shaxsiy ishlarini bajarish',
      'OTM ustavi, ichki tartib-qoidalari va o‘quv rejasini bajarish',
      'Majburiy hasharga chiqish',
      'Faqat davlat grantida o‘qish',
    ],
    correctIndex: 1,
    explanation:
      'Qonunning 48-moddasiga ko‘ra, talabalar o‘quv rejasini bajarishi, OTM ustavi va ichki tartib-qoidalariga rioya qilishi shart.',
    lawRef: 'O‘RQ-637-son, 48-modda',
    lexuzUrl: 'https://lex.uz/docs/5013007',
  },

  // 3. Talabalar huquq va majburiyatlari / Akademik ta'til (3)
  {
    id: 'q-hm-1',
    directionId: 'huquq-majburiyat',
    question: 'VMQ-344 qaroriga ko‘ra, talabaning akademik ta’til olish haqidagi murojaati necha kun ichida ko‘rib chiqiladi?',
    options: ['1 oy muddatda', '1 hafta muddatda', '3 oy muddatda', 'Faqat semestr oxirida'],
    correctIndex: 1,
    explanation:
      'VMQ-344-son qaror bilan tasdiqlangan nizomga ko‘ra, talabaning akademik ta’til olish bo‘yicha murojaati 1 hafta muddatda ko‘rib chiqiladi.',
    lawRef: 'VMQ-344-son qaror',
    lexuzUrl: 'https://lex.uz/docs/5443293',
  },
  {
    id: 'q-hm-2',
    directionId: 'huquq-majburiyat',
    question: 'Akademik ta’tildan qaytgan talabani ilgari o‘zlashtirgan fanlari bo‘yicha qaytadan o‘qitish mumkinmi?',
    options: [
      'Ha, barcha fanlarni qayta o‘qiydi',
      'Yo‘q, qayta o‘qitish amaliyoti bekor qilingan',
      'Faqat kontrakt talabalari qayta o‘qiydi',
      'Faqat dekan ruxsati bilan',
    ],
    correctIndex: 1,
    explanation:
      'VMQ-344 qaroriga muvofiq, akademik ta’tildan qaytgan talabalarni ilgari o‘zlashtirgan fanlari bo‘yicha qaytadan o‘qitish amaliyoti bekor qilingan.',
    lawRef: 'VMQ-344-son qaror',
    lexuzUrl: 'https://lex.uz/docs/5443293',
  },
  {
    id: 'q-hm-3',
    directionId: 'huquq-majburiyat',
    question: 'Akademik ta’til davrida talabaga stipendiya to‘lanadimi?',
    options: [
      'Ha, 100% to‘lanadi',
      'Ha, 50% to‘lanadi',
      'Yo‘q, akademik ta’til davrida stipendiya to‘lanmaydi',
      'Faqat 1-kurslarga to‘lanadi',
    ],
    correctIndex: 2,
    explanation:
      'Nizomga ko‘ra, akademik ta’til davrida talabalarga stipendiya to‘lanmaydi, biroq u OTMdan chetlashtirilgan hisoblanmaydi.',
    lawRef: 'VMQ-344-son qaror',
    lexuzUrl: 'https://lex.uz/docs/5443293',
  },

  // 4. Mehnat huquqi (3)
  {
    id: 'q-mehnat-1',
    directionId: 'mehnat',
    question: 'O‘zbekiston Respublikasining yangi Mehnat kodeksi (O‘RQ-798) qachon kuchga kirgan?',
    options: ['2020-yil 1-yanvar', '2022-yil 28-oktabr', '2023-yil 30-aprel', '2024-yil 1-sentabr'],
    correctIndex: 2,
    explanation:
      'O‘RQ-798-sonli Qonun 2022-yil 28-oktabrda tasdiqlangan va rasmiy e’lon qilinganidan 6 oy o‘tib, 2023-yil 30-apreldan kuchga kirgan.',
    lawRef: 'Mehnat kodeksi (O‘RQ-798)',
    lexuzUrl: 'https://lex.uz/docs/6257288',
  },
  {
    id: 'q-mehnat-2',
    directionId: 'mehnat',
    question: 'Kunduzgi ta’limda o‘qiydigan talaba darsdan bo‘sh vaqtida rasmiy mehnat shartnomasi asosida ishlay oladimi?',
    options: [
      'Yo‘q, kunduzgi talaba ishlashi taqiqlangan',
      'Ha, qonunchilik bunga to‘liq ruxsat beradi',
      'Faqat magistraturada mumkin',
      'Faqat yozgi ta’tilda mumkin',
    ],
    correctIndex: 1,
    explanation:
      'Mehnat kodeksi talabalarga o‘qishdan bo‘sh vaqtda rasmiy mehnat shartnomasi asosida ishlashga ruxsat beradi.',
    lawRef: 'Mehnat kodeksi (O‘RQ-798)',
    lexuzUrl: 'https://lex.uz/docs/6257288',
  },
  {
    id: 'q-mehnat-3',
    directionId: 'mehnat',
    question: 'Sirtqi yoki kechki bo‘limda o‘qib ishlayotgan xodimga imtihon sessiyasi davrida qanday ta’til beriladi?',
    options: [
      'Ish haqi saqlanmaydigan ta’til majburiy beriladi',
      'Qo‘shimcha o‘quv ta’tili beriladi',
      'Umuman ta’til berilmaydi',
      'Faqat ishdan bo‘shash orqali',
    ],
    correctIndex: 1,
    explanation:
      'Mehnat kodeksiga binoan, ishlab chiqarishdan ajralmagan holda ta’lim olayotgan talabalarga sessiya davrida o‘quv ta’tillari kafolatlanadi.',
    lawRef: 'Mehnat kodeksi (O‘RQ-798)',
    lexuzUrl: 'https://lex.uz/docs/6257288',
  },

  // 5. Stipendiya va kontrakt (3)
  {
    id: 'q-stip-1',
    directionId: 'stipendiya-kontrakt',
    question: 'VMQ-59 qaroriga ko‘ra, semestrda fanlarning necha foizi “qoniqarli” (3) bo‘lsa keyingi semestrda stipendiya berilmaydi?',
    options: ['10% va undan ortiq', '20% va undan ortiq', '30% va undan ortiq', '50% va undan ortiq'],
    correctIndex: 2,
    explanation:
      'O‘zlashtirish ko‘rsatkichlarining 30 foizi va undan ortiq qismi “qoniqarli” (71 balldan past) bo‘lsa, navbatdagi semestrda stipendiya tayinlanmaydi.',
    lawRef: 'VMQ-59-son qaror',
    lexuzUrl: 'https://lex.uz/docs/4710184',
  },
  {
    id: 'q-stip-2',
    directionId: 'stipendiya-kontrakt',
    question: 'I va II guruh nogironligi bo‘lgan talabalarga stipendiya qanday miqdorda to‘lanadi?',
    options: [
      'Faqat “a’lo” baholarga to‘lanadi',
      'Baholaridan qat’i nazar bazaviy stipendiyadan 50% yuqori',
      'Bazaviy stipendiyaning 50% miqdorida',
      'Stipendiya tayinlanmaydi',
    ],
    correctIndex: 1,
    explanation:
      'VMQ-59 qaroriga ko‘ra, I va II guruh nogironligi bo‘lgan talabalarga o‘zlashtirish ko‘rsatkichlaridan qat’i nazar bazaviy stipendiyadan 50% yuqori stipendiya beriladi.',
    lawRef: 'VMQ-59-son qaror',
    lexuzUrl: 'https://lex.uz/docs/4710184',
  },
  {
    id: 'q-stip-3',
    directionId: 'stipendiya-kontrakt',
    question: 'To‘lov-kontrakt asosida o‘qiydigan talaba kontraktni qanday shakllarda to‘lashni tanlay oladi?',
    options: [
      'Faqat stipendiyali',
      'Stipendiyali yoki stipendiyasiz shaklda (o‘z xohishiga ko‘ra)',
      'Faqat stipendiyasiz',
      'Faqat naqd pulda',
    ],
    correctIndex: 1,
    explanation:
      'VMQ-59 qarori talabalarga o‘z xohishlariga ko‘ra to‘lov-kontrakt qiymatini stipendiyali yoki stipendiyasiz shaklda to‘lash huquqini beradi.',
    lawRef: 'VMQ-59-son qaror',
    lexuzUrl: 'https://lex.uz/docs/4710184',
  },

  // 6. Ijara va yotoqxona (3)
  {
    id: 'q-ijara-1',
    directionId: 'ijara-yotoqxona',
    question: 'VMQ-605 qaroriga muvofiq, talaba ijara to‘lovining bir qismini budjetdan qoplab olishi uchun shartnoma qayerda ro‘yxatdan o‘tishi kerak?',
    options: [
      'Telegram botda',
      'Soliq organlarining ijara.soliq.uz tizimida',
      'Mahalla raisi daftarida',
      'Ro‘yxatdan o‘tkazish shart emas',
    ],
    correctIndex: 1,
    explanation:
      'Ko‘chmas mulk ijarasi shartnomasi soliq organlarining ijara.soliq.uz axborot tizimi orqali ro‘yxatdan o‘tkazilgan bo‘lishi shart.',
    lawRef: 'VMQ-605-son qaror',
    lexuzUrl: 'https://lex.uz/docs/5657514',
  },
  {
    id: 'q-ijara-2',
    directionId: 'ijara-yotoqxona',
    question: 'VMQ-376 qaroriga ko‘ra, yotoqxonadagi umumiy o‘rinlarning necha foizi 1-kurs talabalariga ajratiladi?',
    options: ['10–15%', '25–30%', '55–65%', '100%'],
    correctIndex: 2,
    explanation:
      'VMQ-376 qaroriga muvofiq, umumiy ro‘yxatdagi bo‘sh o‘rinlarning 55–65 foizi 1-kurs talabalariga ajratiladi.',
    lawRef: 'VMQ-376-son qaror',
    lexuzUrl: 'https://lex.uz/docs/6580971',
  },
  {
    id: 'q-ijara-3',
    directionId: 'ijara-yotoqxona',
    question: 'Bitta ijara xonadonda 3 nafar talaba yashasa, ijara shartnomasida kimlar ko‘rsatilishi lozim?',
    options: [
      'Faqat eng katta talaba',
      'Uchala talabaning barchasi qayd etilishi shart',
      'Hech biri yozilmaydi',
      'Faqat uy egasi',
    ],
    correctIndex: 1,
    explanation:
      'VMQ-605 qaroriga ko‘ra, bitta turar joyda ikki va undan ortiq talaba yashasa, ularning barchasi ijara shartnomasida ko‘rsatilishi shart.',
    lawRef: 'VMQ-605-son qaror',
    lexuzUrl: 'https://lex.uz/docs/5657514',
  },

  // 7. Kiberxavfsizlik va shaxsiy ma'lumotlar (3)
  {
    id: 'q-kiber-1',
    directionId: 'kiberxavfsizlik',
    question: '“Shaxsga doir ma’lumotlar to‘g‘risida”gi O‘RQ-547-son Qonunga ko‘ra, fuqaroning shaxsiy ma’lumotlarini qayta ishlash uchun nima talab etiladi?',
    options: [
      'Hech narsa kerak emas',
      'Subyektning (fuqaroning) roziligi',
      'Faqat qo‘shnilar ruxsati',
      'Faqat Telegram guruh admini ruxsati',
    ],
    correctIndex: 1,
    explanation:
      'O‘RQ-547-son Qonunga muvofiq, shaxsga doir ma’lumotlarga ishlov berish va ularni tarqatish uchun subyektning roziligi bo‘lishi shart.',
    lawRef: 'O‘RQ-547-son Qonun',
    lexuzUrl: 'https://lex.uz/docs/4407851',
  },
  {
    id: 'q-kiber-2',
    directionId: 'kiberxavfsizlik',
    question: 'O‘zbekiston Respublikasining “Kiberxavfsizlik to‘g‘risida”gi O‘RQ-764-son Qonuni qachon qabul qilingan?',
    options: ['2016-yil 14-sentabr', '2019-yil 2-iyul', '2022-yil 15-aprel', '2023-yil 14-avgust'],
    correctIndex: 2,
    explanation:
      '“Kiberxavfsizlik to‘g‘risida”gi O‘RQ-764-son Qonun 2022-yil 15-aprelda qabul qilingan va 2022-yil 17-iyuldan kuchga kirgan.',
    lawRef: 'O‘RQ-764-son Qonun',
    lexuzUrl: 'https://lex.uz/docs/5954132',
  },
  {
    id: 'q-kiber-3',
    directionId: 'kiberxavfsizlik',
    question: 'Shaxsiy suratni internetda tarqatish bilan qo‘rqitib pul talab qilish qanday jinoyat hisoblanadi?',
    options: ['Oddiy hazil', 'Tovlamachilik', 'Ma’muriy jarima emas, ruxsat etilgan', 'Mehnat nizosi'],
    correctIndex: 1,
    explanation:
      'Shaxsni sharmanda qiluvchi ma’lumotlar yoki tasvirlarni oshkor qilish bilan qo‘rqitib pul talab qilish Jinoyat kodeksiga ko‘ra tovlamachilik jinoyatidir.',
    lawRef: 'Jinoyat kodeksi',
    lexuzUrl: 'https://lex.uz/docs/111453',
  },

  // 8. Yoshlar huquqiy himoyasi (3)
  {
    id: 'q-yoshlar-1',
    directionId: 'yoshlar',
    question: 'O‘RQ-406-son Qonunga ko‘ra, qaysi yosh oralig‘idagi shaxslar “yoshlar” (yosh fuqarolar) hisoblanadi?',
    options: ['16 dan 25 yoshgacha', '14 yoshga to‘lgan va 30 yoshdan oshmaganlar', '18 dan 35 yoshgacha', '12 dan 21 yoshgacha'],
    correctIndex: 1,
    explanation:
      '“Yoshlarga oid davlat siyosati to‘g‘risida”gi Qonunning 3-moddasiga ko‘ra, 14 yoshga to‘lgan va 30 yoshdan oshmagan shaxslar yoshlar hisoblanadi.',
    lawRef: 'O‘RQ-406-son, 3-modda',
    lexuzUrl: 'https://lex.uz/docs/-3028393',
  },
  {
    id: 'q-yoshlar-2',
    directionId: 'yoshlar',
    question: 'OTMni bitirgan talaba mutaxassisligi bo‘yicha necha yil ichida ishga kirsa “yosh mutaxassis” maqomiga ega bo‘ladi?',
    options: ['1 yil ichida', '3 yil ichida (30 yoshdan oshmagan)', '5 yil ichida', '10 yil ichida'],
    correctIndex: 1,
    explanation:
      'O‘RQ-406-son Qonun 3-moddasiga ko‘ra, ta’lim muassasasini bitirgan, ixtisosligi bo‘yicha 3 yil ichida ishga kirgan 30 yoshgacha bo‘lgan xodim yosh mutaxassisdir.',
    lawRef: 'O‘RQ-406-son, 3-modda',
    lexuzUrl: 'https://lex.uz/docs/-3028393',
  },
  {
    id: 'q-yoshlar-3',
    directionId: 'yoshlar',
    question: '“Yoshlarga oid davlat siyosati to‘g‘risida”gi O‘RQ-406-son Qonun qachon qabul qilingan?',
    options: ['2016-yil 14-sentabr', '2019-yil 5-avgust', '2021-yil 24-sentabr', '2023-yil 1-may'],
    correctIndex: 0,
    explanation:
      'O‘RQ-406-sonli Qonun 2016-yil 14-sentabrda qabul qilingan.',
    lawRef: 'O‘RQ-406-son Qonun',
    lexuzUrl: 'https://lex.uz/docs/-3028393',
  },

  // 9. Jarimalar va BHM (MJtK) (6)
  {
    id: 'q-bhm-1',
    directionId: 'jarimalar-bhm',
    question: '2026-yilda O‘zbekistonda amaldagi 1 BHM (Bazaviy hisoblash miqdori) qancha so‘mni tashkil etadi?',
    options: ['340 000 so‘m', '375 000 so‘m', '412 000 so‘m', '440 000 so‘m'],
    correctIndex: 3,
    explanation:
      'O‘zbekiston Respublikasi Prezidentining PF-115-son Farmoniga asosan 2026-yilda 1 BHM miqdori 440 000 so‘m etib belgilangan (2025-yil 1-avgustdan 412 000 so‘m edi).',
    lawRef: 'PF-115-son Farmon (23.06.2026)',
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'q-bhm-2',
    directionId: 'jarimalar-bhm',
    question: 'MJtK 332¹-moddasiga ko‘ra, jarima qarori topshirilganidan keyin 15 kun ichida ixtiyoriy to‘lansa necha foiz chegirma beriladi?',
    options: ['10% chegirma', '30% chegirma', '50% chegirma', 'Chegirma berilmaydi'],
    correctIndex: 2,
    explanation:
      'MJtK 332¹-moddasiga binoan, qaror topshirilgan kundan boshlab 15 kun ichida jarimaning 50% i to‘lansa qolgan 50% idan ozod qilinadi (30 kun ichida to‘lansa 30% chegirma beriladi).',
    lawRef: 'MJtK, 332¹-modda',
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'q-bhm-3',
    directionId: 'jarimalar-bhm',
    question: 'Jamoat joylarida uyatsiz so‘kinish va fuqarolarga haqoratli tegishish (Mayda bezorilik, MJtK 183-modda) uchun qancha jarima belgilangan?',
    options: ['1/3 BHM', '1 BHM', '3 BHmdan 5 BHmgacha (yoki 15 sutkagacha qamoq)', '50 BHM'],
    correctIndex: 2,
    explanation:
      'MJtK 183-moddasiga muvofiq mayda bezorilik uchun BHMning 3 baravaridan 5 baravarigacha jarima yoki 15 sutkagacha ma’muriy qamoq qo‘llanadi.',
    lawRef: 'MJtK, 183-modda',
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'q-bhm-4',
    directionId: 'jarimalar-bhm',
    question: 'Shaxsning sha’ni va qadr-qimmatini qasddan kamsitish — haqorat qilish (MJtK 41-modda) uchun qancha jarima solinadi?',
    options: ['1–3 BHM', '5–10 BHM', '20–40 BHM', '1/3 BHM'],
    correctIndex: 2,
    explanation:
      'MJtK 41-moddasiga ko‘ra haqorat qilish uchun BHMning 20 baravaridan 40 baravarigacha miqdorda jarima belgilanadi.',
    lawRef: 'MJtK, 41-modda',
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'q-bhm-5',
    directionId: 'jarimalar-bhm',
    question: 'OTM hududi yoki jamoat joylarida (maxsus joydan tashqari) tamaki yoki elektron sigaret chekish uchun qancha jarima bor?',
    options: ['1/3 BHM', '2 BHM', '5 BHM', '10 BHM'],
    correctIndex: 0,
    explanation:
      'MJtK 56¹-moddasiga binoan jamoat joylarida tamaki va elektron sigaret iste’mol qilish BHMning uchdan bir qismi (1/3 BHM) miqdorida jarimaga sabab bo‘ladi.',
    lawRef: 'MJtK, 56¹-modda',
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'q-bhm-6',
    directionId: 'jarimalar-bhm',
    question: 'MJtK 192-moddasiga ko‘ra, qaysi soatlar oralig‘i “tungi vaqt” hisoblanib, shovqin qilish man etiladi?',
    options: ['21:00 dan 08:00 gacha', '22:00 dan 07:00 gacha', '23:00 dan 06:00 gacha', '00:00 dan 05:00 gacha'],
    correctIndex: 2,
    explanation:
      'MJtK 192-moddasiga ko‘ra soat 23:00 dan 06:00 gacha fuqarolarning osoyishtaligini buzish (baland musiqa, shovqin) uchun birinchi marta 1/3 BHM, takrorlansa 0.5 BHM jarima solinadi.',
    lawRef: 'MJtK, 192-modda',
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
]
