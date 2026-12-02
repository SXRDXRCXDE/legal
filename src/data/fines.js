export const CURRENT_BHM = 440000

export const BHM_HISTORY = [
  {
    year: '2025',
    date: '01.08.2025 dan',
    amount: 412000,
    doc: 'PF-91-son Farmon (02.06.2025)',
  },
  {
    year: '2026',
    date: 'Joriy miqdor (2026)',
    amount: 440000,
    doc: 'PF-115-son Farmon (23.06.2026)',
  },
]

export const BHM_USES = [
  {
    id: 'use-fines',
    title: 'Ma’muriy va jinoiy jarimalar',
    description:
      'Yo‘l harakati, jamoat tartibi, ekologiya va axborot xavfsizligi buzilganda barcha jarimalar BHMga karra miqdorda hisoblanadi.',
  },
  {
    id: 'use-fees',
    title: 'Davlat bojlari va yig‘imlar',
    description:
      'Pasport/ID-karta rasmiylashtirish, notarial harakatlar, sudga da’vo arizasi berish va apostil to‘lovlari BHM asosida belgilanadi.',
  },
  {
    id: 'use-taxes',
    title: 'Soliqlar va patent to‘lovlari',
    description:
      'Yakka tartibdagi tadbirkorlar soliq stavkalari, litsenziya va ruxsatnoma yig‘imlari BHMga bog‘langan.',
  },
  {
    id: 'use-stipend',
    title: 'Ijtimoiy va rag‘bat to‘lovlari',
    description:
      'Ayrim davlat mukofotlari, jarima chegirmalari hamda kompensatsiya hisob-kitoblari BHM asosida yuritiladi.',
  },
]

export const COMMON_FINES = [
  {
    id: 'fine-183',
    title: 'Mayda bezorilik',
    article: 'MJtK 183-modda',
    category: 'Jamoat tartibi',
    minBhm: 3,
    maxBhm: 5,
    bhmLabel: '3–5 BHM',
    description:
      'Jamoat joylarida uyatli so‘zlar bilan so‘kinish, fuqarolarga haqoratomuz shilqimlik qilish va jamoat tartibini buzish.',
    extraNote: 'Og‘ir holatlarda 15 sutkagacha ma’muriy qamoq qo‘llanishi mumkin (sud qaroriga chegirma yo‘q).',
    discountEligible: false,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-41',
    title: 'Haqorat qilish',
    article: 'MJtK 41-modda',
    category: 'Internet va sha’n',
    minBhm: 20,
    maxBhm: 40,
    bhmLabel: '20–40 BHM',
    description:
      'Shaxsning sha’ni va qadr-qimmatini qasddan kamsitish — ko‘chada, o‘qishda yoki ijtimoiy tarmoqlardagi izoh/chatlarda.',
    extraNote: 'Odatda sud tomonidan ko‘rib chiqiladi. Takrorlansa Jinoyat kodeksiga o‘tishi mumkin.',
    discountEligible: false,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-40',
    title: 'Tuhmat qilish',
    article: 'MJtK 40-modda',
    category: 'Internet va sha’n',
    minBhm: 20,
    maxBhm: 60,
    bhmLabel: '20–60 BHM',
    description:
      'Bila turib yolg‘on, boshqa shaxsni sharmanda qiluvchi uydirmalarni tarqatish.',
    extraNote: 'Internet yoki OAV orqali qasddan tuhmat qilish Jinoyat kodeksi bo‘yicha og‘irroq jazolanadi.',
    discountEligible: false,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-46-2',
    title: 'Shaxsiy ma’lumotlarni qonunga xilof tarqatish',
    article: 'MJtK 46²-modda',
    category: 'Internet va sha’n',
    minBhm: 7,
    maxBhm: 7,
    bhmLabel: '7 BHM (fuqaro)',
    description:
      'Shaxsga doir ma’lumotlarni (surat, pasport, telefon raqami) egasining roziligisiz yig‘ish, saqlash yoki tarqatish.',
    extraNote: 'Mansabdor shaxslar uchun jarima 50 BHM (22 000 000 so‘m) miqdorida belgilangan.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-56-1',
    title: 'Jamoat joylarida chekish (sigaret, veyp, chilim)',
    article: 'MJtK 56¹-modda',
    category: 'Jamoat tartibi',
    minBhm: 1 / 3,
    maxBhm: 1 / 3,
    bhmLabel: '1/3 BHM',
    description:
      'OTM binosi, yotoqxona, bekat, bog‘ va boshqa jamoat joylarida (maxsus joylardan tashqari) tamaki va elektron sigaret chekish.',
    extraNote: '15 kun ichida ixtiyoriy to‘lansa 50% chegirma amal qiladi.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-91-1',
    title: 'Belgilanmagan joyga chiqindi tashlash',
    article: 'MJtK 91¹-modda',
    category: 'Ekologiya va tinchlik',
    minBhm: 3,
    maxBhm: 5,
    bhmLabel: '3–5 BHM',
    description:
      'Ko‘cha, xiyobon, suv havzasi yoki belgilanmagan joylarga maishiy va qurilish chiqindilarini tashlash.',
    extraNote: 'Mansabdor shaxslarga 50–100 BHMgacha jarima solinadi.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-192',
    title: 'Tungi vaqtda shovqin qilish (23:00–06:00)',
    article: 'MJtK 192-modda',
    category: 'Ekologiya va tinchlik',
    minBhm: 1 / 3,
    maxBhm: 0.5,
    bhmLabel: '1/3 BHM (takror 0.5)',
    description:
      'Soat 23:00 dan 06:00 gacha baland musiqa qo‘yish, baqirish, avtomobil signali berish yoki shovqinli ishlar qilish.',
    extraNote: 'Yotoqxona va ko‘p qavatli ijara uylarda yashovchi talabalar uchun juda muhim qoida.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-138',
    title: 'Piyodaning belgilanmagan joydan o‘tishi',
    article: 'MJtK 138-modda',
    category: 'Yo‘l harakati',
    minBhm: 1 / 3,
    maxBhm: 1 / 3,
    bhmLabel: '1/3 BHM',
    description:
      'Piyodalar o‘tish joyi (“zebra”) yoki yerosti yo‘li bo‘la turib, yo‘lning belgilanmagan qismidan kesib o‘tish.',
    extraNote: '15 kunda to‘lansa 50% chegirma bilan yarmini to‘lash mumkin.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-128',
    title: 'Piyodalarga yo‘l bermaslik / yo‘l belgisini buzish',
    article: 'MJtK 128-modda',
    category: 'Yo‘l harakati',
    minBhm: 0.5,
    maxBhm: 0.5,
    bhmLabel: '0.5 BHM',
    description:
      'Haydovchilarning piyodalar o‘tish joyida piyodalarga yo‘l bermasligi yoki yo‘l belgilari va chiziqlari talabini buzishi.',
    extraNote: '15 kun ichida to‘lansa 50% chegirma qo‘llanadi.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-128-1',
    title: 'Avtomobil boshqarishda telefondan foydalanish',
    article: 'MJtK 128¹-modda',
    category: 'Yo‘l harakati',
    minBhm: 3,
    maxBhm: 3,
    bhmLabel: '3 BHM',
    description:
      'Transport vositasini boshqarish chog‘ida qo‘lda telefon ushlab gaplashish yoki xabar yozish (garniturasiz).',
    extraNote: '15 kun ichida to‘lansa 1.5 BHM (660 000 so‘m) to‘lanadi.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-135-1',
    title: 'Hujjatlari yonda bo‘lmay mashina boshqarish',
    article: 'MJtK 135-modda 1-qism',
    category: 'Yo‘l harakati',
    minBhm: 1,
    maxBhm: 1,
    bhmLabel: '1 BHM',
    description:
      'Haydovchilik guvohnomasi, texnik pasport yoki sug‘urta polisi yonda bo‘lmagan holda boshqarish.',
    extraNote: 'Agar yoningizda O‘zbekiston ID-kartasi yoki pasportingiz bo‘lsa, boshqa hujjatlarni olib yurish shart emas.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
  {
    id: 'fine-135-2',
    title: 'Guvohnomasiz (huquqsiz) avtomobil boshqarish',
    article: 'MJtK 135-modda 2-qism',
    category: 'Yo‘l harakati',
    minBhm: 5,
    maxBhm: 5,
    bhmLabel: '5 BHM',
    description:
      'Transport vositasini boshqarish huquqiga (prava) ega bo‘lmagan shaxsning rulga o‘tirishi.',
    extraNote: 'Boshqarish huquqidan mahrum qilingan shaxs boshqarsa — jarima 50 BHMni tashkil etadi.',
    discountEligible: true,
    lexuzUrl: 'https://lex.uz/docs/97664',
  },
]

export const FINE_GAME_SCENARIOS = [
  {
    id: 'fg-1',
    scenario:
      'Talaba universitet hovlisi kirishida (maxsus ajratilmagan joyda) elektron sigaret (veyp) chekmoqda.',
    article: 'MJtK 56¹-modda',
    options: ['1/3 BHM', '1 BHM', '3 BHM', '10 BHM'],
    correctIndex: 0,
    minBhm: 1 / 3,
    maxBhm: 1 / 3,
    explanation:
      'Jamoat joylarida sigaret, elektron sigaret yoki chilim chekish uchun MJtK 56¹-moddasiga ko‘ra 1/3 BHM (~146 667 so‘m) jarima belgilangan.',
    xp: 15,
  },
  {
    id: 'fg-2',
    scenario:
      'Ijara xonadonda yashovchi talabalar tungi soat 01:30 da baland ovozda musiqa qo‘yib qo‘shnilarning tinchini buzishdi.',
    article: 'MJtK 192-modda',
    options: ['Jarima yo‘q', '1/3 BHM (takrorlansa 0.5 BHM)', '5 BHM', '20 BHM'],
    correctIndex: 1,
    minBhm: 1 / 3,
    maxBhm: 0.5,
    explanation:
      '23:00 dan 06:00 gacha tungi shovqin uchun birinchi marta 1/3 BHM, bir yil ichida takrorlansa 0.5 BHM jarima qo‘llanadi.',
    xp: 15,
  },
  {
    id: 'fg-3',
    scenario:
      'Talaba mashina haydab ketayotib svetoforda qo‘lida telefon ushlab Telegramda xabar yozdi.',
    article: 'MJtK 128¹-modda',
    options: ['0.5 BHM', '1 BHM', '3 BHM', '7 BHM'],
    correctIndex: 2,
    minBhm: 3,
    maxBhm: 3,
    explanation:
      'Rulda telefondan foydalanish MJtK 128¹-moddasiga asosan 3 BHM (1 320 000 so‘m) jarimaga sabab bo‘ladi. 15 kunda to‘lansa 50% chegirma mavjud.',
    xp: 15,
  },
  {
    id: 'fg-4',
    scenario:
      'Bir talaba guruhdoshining shaxsiy rasm va telefon raqamini uning roziligisiz ommaviy Telegram kanalga tarqatib yubordi.',
    article: 'MJtK 46²-modda',
    options: ['1/3 BHM', '1 BHM', '7 BHM', '50 BHM'],
    correctIndex: 2,
    minBhm: 7,
    maxBhm: 7,
    explanation:
      'Shaxsga doir ma’lumotlar to‘g‘risidagi qonunchilikni buzish fuqarolarga 7 BHM (3 080 000 so‘m), mansabdorlarga esa 50 BHM jarima keltirib chiqaradi.',
    xp: 15,
  },
  {
    id: 'fg-5',
    scenario:
      'Fuqaro ijtimoiy tarmoq izohlarida boshqa bir talabani qasddan haqoratli so‘zlar bilan kamsitdi.',
    article: 'MJtK 41-modda',
    options: ['1–3 BHM', '5 BHM', '20–40 BHM', '0.5 BHM'],
    correctIndex: 2,
    minBhm: 20,
    maxBhm: 40,
    explanation:
      'Shaxsning sha’ni va qadr-qimmatini qasddan kamsitish (haqorat qilish) MJtK 41-moddasiga ko‘ra 20 BHmdan 40 BHmgacha jarima solishga sabab bo‘ladi.',
    xp: 15,
  },
  {
    id: 'fg-6',
    scenario:
      'Talaba yo‘lning “zebra” chizig‘idan 20 metr narida belgilanmagan joydan yugurib o‘tdi.',
    article: 'MJtK 138-modda',
    options: ['1/3 BHM', '2 BHM', '5 BHM', 'Jarima faqat haydovchilarga'],
    correctIndex: 0,
    minBhm: 1 / 3,
    maxBhm: 1 / 3,
    explanation:
      'Piyodalar yo‘lning belgilanmagan joyidan kesib o‘tgani uchun MJtK 138-moddasiga binoan 1/3 BHM jarima belgilanadi.',
    xp: 15,
  },
  {
    id: 'fg-7',
    scenario:
      'Ko‘chada maishiy chiqindi paketini chiqindi qutisiga emas, ariq bo‘yiga tashlab ketishdi.',
    article: 'MJtK 91¹-modda',
    options: ['0.5 BHM', '3–5 BHM', '10–15 BHM', '30 BHM'],
    correctIndex: 1,
    minBhm: 3,
    maxBhm: 5,
    explanation:
      'Belgilanmagan joyga chiqindi tashlash fuqarolarga MJtK 91¹-moddasi bo‘yicha 3 BHmdan 5 BHmgacha jarima solinishiga olib keladi.',
    xp: 15,
  },
  {
    id: 'fg-8',
    scenario:
      'Haydovchilik guvohnomasi (“prava”) bo‘lmagan talaba do‘stining mashinasini boshqardi.',
    article: 'MJtK 135-modda 2-qism',
    options: ['1 BHM', '3 BHM', '5 BHM', '20 BHM'],
    correctIndex: 2,
    minBhm: 5,
    maxBhm: 5,
    explanation:
      'Boshqarish huquqisiz avtomobil boshqarish MJtK 135-moddasi 2-qismiga ko‘ra 5 BHM (2 200 000 so‘m) jarimaga sabab bo‘ladi.',
    xp: 15,
  },
]

export function formatSum(amount) {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`
}
