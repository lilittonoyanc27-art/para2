import { 
  SortableNoun, 
  MatchingPair, 
  FillBlankQuestion, 
  SpeedDrillNoun, 
  SentenceBuildQuestion, 
  QuizQuestion,
  VocabularyItem
} from './types';

// The full 18-part Armenian -> Spanish Theory on Definite Articles
export const THEORY_LESSONS = [
  {
    id: "intro",
    title: "Նախաբան — Artículos definidos",
    subtitle: "Իսպաներենի որոշյալ հոդերը",
    description: "Իսպաներենում որոշյալ հոդը օգտագործվում է, երբ խոսում ենք կոնկրետ, հայտնի, արդեն նշված կամ հստակ առարկայի / անձի / հասկացության մասին։ Հայերենում դա հաճախ թարգմանվում է որպես հոդ՝ -ը կամ -ն վերջավորություններով։",
    sections: [
      {
        title: "Համեմատական օրինակներ",
        examples: [
          { spanish: "el libro", armenian: "գիրքը", note: "արական եզակի" },
          { spanish: "la casa", armenian: "տունը", note: "իգական եզակի" },
          { spanish: "los amigos", armenian: "ընկերները", note: "արական հոգնակի" },
          { spanish: "las chicas", armenian: "աղջիկները", note: "իգական հոգնակի" }
        ]
      }
    ]
  },
  {
    id: "forms",
    title: "1. Որոշյալ հոդերի ձևերը",
    subtitle: "4 հիմնական դասական հոդերը",
    description: "Իսպաներենում կա 4 հիմնական որոշյալ հոդ։ Հոդը պետք է համաձայնեցվի գոյականի հետ՝ ըստ սեռի (արական/իգական) և թվի (եզակի/հոգնակի)։",
    sections: [
      {
        title: "Հոդերի աղյուսակը",
        examples: [
          { spanish: "el chico", armenian: "տղան", note: "el — արական եզակի" },
          { spanish: "la chica", armenian: "աղջիկը", note: "la — իգական եզակի" },
          { spanish: "los chicos", armenian: "տղաները", note: "los — արական հոգնակի" },
          { spanish: "las chicas", armenian: "աղջիկները", note: "las — իգական հոգնակի" }
        ]
      }
    ]
  },
  {
    id: "usage",
    title: "2. Երբ ենք օգտագործում որոշյալ հոդը",
    subtitle: "Գործածության հիմնական դեպքերը",
    description: "Որոշյալ հոդն օգտագործվում է հետևյալ իրավիճակներում՝",
    sections: [
      {
        title: "Ա. Երբ խոսքը կոնկրետ բանի մասին է",
        examples: [
          { spanish: "El libro está en la mesa.", armenian: "Գիրքը սեղանի վրա է։", note: "Խոսքը ոչ թե ցանկացած գրքի, այլ կոնկրետ գրքի մասին է։" },
          { spanish: "La casa es grande.", armenian: "Տունը մեծ է։", note: "Որոշակի կոնկրետ տուն։" }
        ]
      },
      {
        title: "Բ. Երբ առարկան արդեն հայտնի է խոսակցության մեջ",
        examples: [
          { spanish: "Tengo un perro. El perro es pequeño.", armenian: "Ես մի շուն ունեմ։ Շունը փոքր է։", note: "Առաջին անգամ ասում ենք անորոշ՝ un perro, երկրորդ անգամ արդեն հայտնի է՝ el perro:" }
        ]
      },
      {
        title: "Գ. Ընդհանուր իմաստով, երբ խոսում ենք ամբողջ տեսակի մասին",
        examples: [
          { spanish: "El chocolate me gusta.", armenian: "Շոկոլադը ինձ դուր է գալիս։", note: "Խոսքը ոչ թե կոնկրետ մեկ շոկոլադի, այլ ընդհանուր շոկոլադի մասին է:" },
          { spanish: "Los perros son animales fieles.", armenian: "Շները հավատարիմ կենդանիներ են։", note: "Շները՝ որպես ամբողջ տեսակ գաղափար:" }
        ]
      }
    ]
  },
  {
    id: "el_masculine",
    title: "3. El — արական եզակի",
    subtitle: "Արական սեռ և բացառիկ վերջավորություններ",
    description: "Օգտագործվում է արական եզակի գոյականների հետ։ Ուշադրություն դարձրեք՝ միշտ չէ, որ -a վերջավորությամբ բառը իգական է։ Դրանցից մի քանիսը հունական ծագմամբ գիտական բառեր են կամ այլ բացառություններ, որոնք արական են:",
    sections: [
      {
        title: "Հիմնական և բացառիկ արական գոյականներ",
        examples: [
          { spanish: "el libro", armenian: "գիրքը" },
          { spanish: "el coche", armenian: "մեքենան" },
          { spanish: "el teléfono", armenian: "հեռախոսը" },
          { spanish: "el problema", armenian: "խնդիրը", note: "-a վերջավորությամբ, բայց արական բառ" },
          { spanish: "el sistema", armenian: "համակարգը", note: "-a վերջավորությամբ, բայց արական բառ" },
          { spanish: "el idioma", armenian: "լեզուն", note: "-a վերջավորությամբ, բայց արական բառ" },
          { spanish: "el mapa", armenian: "քարտեզը", note: "արական բառ" },
          { spanish: "el día", armenian: "օրը", note: "արական բառ" }
        ]
      }
    ]
  },
  {
    id: "la_feminine",
    title: "4. La — իգական եզակի",
    subtitle: "Իգական սեռ և հատուկ բացառություններ",
    description: "Օգտագործվում է իգական եզակի գոյականների հետ։ Ամենահայտնի բացառություններից է la mano բառը, որը վերջանում է -o-ով, բայց իգական է:",
    sections: [
      {
        title: "Իգական բառերի օրինակներ",
        examples: [
          { spanish: "la casa", armenian: "տունը" },
          { spanish: "la mesa", armenian: "սեղանը" },
          { spanish: "la escuela", armenian: "դպրոցը" },
          { spanish: "la ciudad", armenian: "քաղաքը" },
          { spanish: "la mano", armenian: "ձեռքը", note: "Չնայած վերջանում է -o նշանով, բայց իգական է (la mano):" }
        ]
      }
    ]
  },
  {
    id: "los_plural",
    title: "5. Los — արական հոգնակի",
    subtitle: "Արական հոգնակի և խառը խմբերի կանոնը",
    description: "Օգտագործվում է արական հոգնակի գոյականների հետ։ Եթե խումբը խառն է (տղաներ և աղջիկներ միասին), իսպաներենում սովորաբար օգտագործվում է արական հոգնակի ձևը։",
    sections: [
      {
        title: "Օրինակներ և խառը խմբեր",
        examples: [
          { spanish: "los libros", armenian: "գրքերը" },
          { spanish: "los coches", armenian: "մեքենաները" },
          { spanish: "los chicos", armenian: "տղաները" },
          { spanish: "los problemas", armenian: "խնդիրները" },
          { spanish: "los días", armenian: "օրերը" },
          { spanish: "los amigos", armenian: "ընկերները", note: "Կարող է նշանակել միայն տղաներ կամ տղա և աղջիկ ընկերներ միասին" },
          { spanish: "los estudiantes", armenian: "ուսանողները / աշակերտները", note: "Խառը ուսանողական խմբի համար" }
        ]
      }
    ]
  },
  {
    id: "las_plural",
    title: "6. Las — իգական հոգնակի",
    subtitle: "Իգական խմբեր հոգնակիում",
    description: "Օգտագործվում է իգական հոգնակի գոյականների հետ, որոնք նշում են բացառապես իգական առարկաներ, անձեր կամ բացառություններ, ինչպիսիք են las manos-ը։",
    sections: [
      {
        title: "Իգական հոգնակի գոյականներ",
        examples: [
          { spanish: "las casas", armenian: "տները" },
          { spanish: "las mesas", armenian: "սեղանները" },
          { spanish: "las chicas", armenian: "աղջիկները" },
          { spanish: "las ciudades", armenian: "քաղաքները" },
          { spanish: "las manos", armenian: "ձեռքերը", note: "la mano-ի հոգնակին" }
        ]
      }
    ]
  },
  {
    id: "names_countries",
    title: "7 & 8. Հոդերի կիրառումն անունների, երկրների և քաղաքների հետ",
    subtitle: "Սովորական կանոններ և բացառություններ",
    description: "Սովորաբար մարդկանց անունների, ինչպես նաև երկրների ու քաղաքների մեծ մասի առաջ հոդ չենք դնում:",
    sections: [
      {
        title: "Մարդկանց անուններ",
        examples: [
          { spanish: "María vive en Madrid. (Ճիշտ)", armenian: "Մարիան ապրում է Մադրիդում։" },
          { spanish: "La María vive en Madrid. (Սխալ)", armenian: "Որոշ ժողովրդական խոսվածքներում կա, բայց գրականում սխալ է:" }
        ]
      },
      {
        title: "Երկրներ և քաղաքներ (Հիմնականում առանց հոդի)",
        examples: [
          { spanish: "España es bonita.", armenian: "Իսպանիան գեղեցիկ է։" },
          { spanish: "Madrid es grande.", armenian: "Մադրիդը մեծ է։" }
        ]
      },
      {
        title: "Հոդով օգտագործվող որոշ երկրներ",
        examples: [
          { spanish: "el Perú", armenian: "Պերուն" },
          { spanish: "la Argentina", armenian: "Արգենտինան" },
          { spanish: "los Estados Unidos", armenian: "Միացյալ Նահանգները" }
        ]
      }
    ]
  },
  {
    id: "days_hours",
    title: "9 & 10. Շաբաթվա օրերի և ժամի հետ",
    subtitle: "Օրացույց և ժամանակացույց",
    description: "Շաբաթվա օրերի և ժամերի հետ իսպաներենում միշտ գործածական է որոշյալ հոդը։",
    sections: [
      {
        title: "Շաբաթվա օրեր",
        examples: [
          { spanish: "El lunes tengo clase.", armenian: "Երկուշաբթի ես դաս ունեմ։", note: "այս երկուշաբթի" },
          { spanish: "Los sábados descanso.", armenian: "Շաբաթ օրերին ես հանգստանում եմ։", note: "ամեն շաբաթ" },
          { spanish: "El lunes voy al colegio.", armenian: "Երկուշաբթի ես գնում եմ դպրոց։" },
          { spanish: "Los lunes voy al colegio.", armenian: "Երկուշաբթիներին ես գնում եմ դպրոց։", note: "կրկնվող գործողություն" }
        ]
      },
      {
        title: "Ժամն արտահայտելիս",
        examples: [
          { spanish: "Es la una.", armenian: "Ժամը մեկն է։", note: "la una — քանի որ եզակի է" },
          { spanish: "Son las dos.", armenian: "Ժամը երկուսն է։", note: "las dos — քանի որ հոգնակի է (երկուս, երեք...)" },
          { spanish: "La clase empieza a las cinco.", armenian: "Դասը սկսվում է ժամը հինգին։" }
        ]
      }
    ]
  },
  {
    id: "body_parts",
    title: "11. Մարմնի մասերի հետ",
    subtitle: "Չեզոք սեփականատիրություն",
    description: "Իսպաներենում մարմնի մասերի հետ հաճախ օգտագործվում է որոշյալ հոդ, ոչ թե ստացական դերանուն (օրինակ՝ 'իմ' 'քո'):",
    sections: [
      {
        title: "Օրինակներ",
        examples: [
          { spanish: "Me duele la cabeza.", armenian: "Գլուխս ցավում է։", note: "բառացի՝ ինձ ցավում է գլուխը (ոչ թե mi cabeza)" },
          { spanish: "Me lavo las manos.", armenian: "Ես լվանում եմ ձեռքերս։", note: "բառացի՝ ես ինձ լվանում եմ ձեռքերը (ոչ թե mis manos)" }
        ]
      }
    ]
  },
  {
    id: "gustar_verb",
    title: "12 & 13. Gustar բայի հետ և սովորական սխալներ",
    subtitle: "Հավանություն և ընդհանրացումներ",
    description: "Երբ ասում ենք, որ ինչ-որ բան մեզ դուր է գալիս ընդհանուր իմաստով, պարտադիր դնում ենք որոշյալ հոդ։ Սա սովորողների ամենատարածված սխալներից է:",
    sections: [
      {
        title: "Ճիշտ և սխալ ձևերը",
        examples: [
          { spanish: "Me gusta el chocolate. (ՃԻՇՏ)", armenian: "Ինձ դուր է գալիս շոկոլադը։" },
          { spanish: "Me gusta chocolate. (ՍԽԱԼ)", armenian: "Առանց հոդի սխալ է:" },
          { spanish: "Me gustan las flores. (ՃԻՇՏ)", armenian: "Ինձ դուր են գալիս ծաղիկները։" },
          { spanish: "Me gustan flores. (ՍԽԱԼ)", armenian: "Առանց հոդի սխալ է:" },
          { spanish: "Me gusta la música.", armenian: "Ինձ դուր է գալիս երաժշտությունը։" }
        ]
      }
    ]
  },
  {
    id: "preposition_contractions",
    title: "14 & 15. Contraccciones — Նախդիրներ + Հոդեր",
    subtitle: "Al և Del կառույցները",
    description: "Իսպաներենում որոշ նախդիրներ միանում են արական եզակի 'el' հոդի հետ՝ ձևավորելով մեկ բառ: Իգական 'la', 'las' կամ հոգնակի 'los' հոդերի հետ միացում չկա:",
    sections: [
      {
        title: "Ա. A + El = Al (տեղաշարժ դեպի, ուղղություն)",
        examples: [
          { spanish: "Voy al colegio.", armenian: "Ես գնում եմ դպրոց։", note: "a + el colegio = al colegio" },
          { spanish: "Voy al parque.", armenian: "Ես գնում եմ այգի։", note: "a + el parque = al parque" },
          { spanish: "Voy a la escuela.", armenian: "Ես գնում եմ դպրոց։", note: "իգական la-ի դեպքում միացում չկա" }
        ]
      },
      {
        title: "Բ. De + El = Del (պատկանելություն, ծագում)",
        examples: [
          { spanish: "La puerta del coche.", armenian: "Մեքենայի դուռը։", note: "de + el coche = del coche" },
          { spanish: "El libro del profesor.", armenian: "Ուսուցչի գիրքը։", note: "de + el profesor = del profesor" },
          { spanish: "La puerta de la casa.", armenian: "Տան դուռը։", note: "իգական la-ի դեպքում միացում չկա" }
        ]
      }
    ]
  },
  {
    id: "el_agua_special",
    title: "16. Հատուկ դեպք՝ el agua",
    subtitle: "Հնչյունաբանական կանոններ արտասանության համար",
    description: "Որոշ իգական բառեր, որոնք սկսվում են շեշտված a կամ ha հնչյունով, եզակիում վերցնում են 'el', ոչ թե 'la'՝ խուսափելու համար կրկնվող ձայնավորների բախումից (ա-ա): ԲԱՅՑ դրանք դեռ իգական են, ուստի ածականները մնում են իգական: Հոգնակիում վերադառնում է 'las' հոդը:",
    sections: [
      {
        title: "Օրինակներ և ածականի համաձայնեցում",
        examples: [
          { spanish: "el agua (եզակի)", armenian: "ջուրը", note: "վերցնում է el, բայց բառը իգական է" },
          { spanish: "el agua fría", armenian: "սառը ջուրը", note: "ածականը մնում է իգական՝ fría, ոչ թե frío" },
          { spanish: "el alma", armenian: "հոգին", note: "եզակի" },
          { spanish: "el águila", armenian: "արծիվը", note: "եզակի" },
          { spanish: "las aguas (հոգնակի)", armenian: "ջրերը", note: "հոգնակիում արդեն դրվում է սովորական las-ը" },
          { spanish: "las almas", armenian: "հոգիները" },
          { spanish: "las águilas", armenian: "արծիվները" }
        ]
      }
    ]
  },
  {
    id: "comparison",
    title: "17 & 18. Համեմատություն անորոշ հոդերի հետ և Ամփոփում",
    subtitle: "Որոշյալ VS Անորոշ",
    description: "Որոշյալ հոդը՝ el, la, los, las նշանակում է «այդ կոնկրետը / արդեն հայտնի»։ Անորոշ հոդը՝ un, una, unos, unas նշանակում է «մի / ինչ-որ»։",
    sections: [
      {
        title: "Կոնտեքստային տարբերություն",
        examples: [
          { spanish: "Veo un perro.", armenian: "Ես տեսնում եմ մի շուն։", note: "առաջին անգամ՝ անորոշ" },
          { spanish: "El perro es negro.", armenian: "Շունը սև է։", note: "երկրորդ անգամ՝ արդեն կոնկրետ հայտնի շունը" }
        ]
      },
      {
        title: "Ամփոփիչ ամենակարևոր դեպքերը",
        examples: [
          { spanish: "el / la / los / las", armenian: "կոնկրետ բան, արդեն հայտնի բան, ամբողջ տեսակ, շաբաթվա օրեր, ժամ, մարմնի մասեր, gustar բայ:" }
        ]
      }
    ]
  }
];

// Vocabulary helper
export const VOCABULARY_DATABASE: VocabularyItem[] = [
  { id: "v1", spanish: "libro", armenian: "գիրք", article: "el" },
  { id: "v2", spanish: "casa", armenian: "տուն", article: "la" },
  { id: "v3", spanish: "coche", armenian: "մեքենա", article: "el" },
  { id: "v4", spanish: "mesa", armenian: "սեղան", article: "la" },
  { id: "v5", spanish: "teléfono", armenian: "հեռախոս", article: "el" },
  { id: "v6", spanish: "escuela", armenian: "դպրոց", article: "la" },
  { id: "v7", spanish: "ciudad", armenian: "քաղաք", article: "la" },
  { id: "v8", spanish: "mano", armenian: "ձեռք", article: "la", isException: true, explanation: "Չնայած վերջանում է -o, բայց իգական է (la mano)" },
  { id: "v9", spanish: "problema", armenian: "խնդիր", article: "el", isException: true, explanation: "Հունական ծագմամբ -ma-ով վերջացող բառերը արական են (el problema)" },
  { id: "v10", spanish: "sistema", armenian: "համակարգ", article: "el", isException: true, explanation: "Հունական ծագման արական բառ է (el sistema)" },
  { id: "v11", spanish: "idioma", armenian: "լեզու", article: "el", isException: true, explanation: "-ma-ով վերջացող արական բառ է (el idioma)" },
  { id: "v12", spanish: "mapa", armenian: "քարտեզ", article: "el", isException: true, explanation: "-a-ով վերջացող բացառիկ արական բառ է (el mapa)" },
  { id: "v13", spanish: "día", armenian: "օր", article: "el", isException: true, explanation: "-a-ով վերջացող բացառիկ արական բառ է (el día)" },
  { id: "v14", spanish: "agua", armenian: "ջուր", article: "el", isException: true, explanation: "Իգական է, բայց սկսվում է շեշտված a-ով, ուստի եզակիում ստանում է el հոդը (el agua fría)" },
  { id: "v15", spanish: "alma", armenian: "հոգի", article: "el", isException: true, explanation: "Իգական է, բայց եզակիում ստանում է el հոդը (el alma)" },
  { id: "v16", spanish: "águila", armenian: "արծիվ", article: "el", isException: true, explanation: "Իգական է, բայց եզակիում ստանում է el հոդը (el águila)" }
];

// ==========================================
// GAME 1: CATEGORY SORT DATA
// Sort single words into "el", "la", "los", "las" (Armenian meanings shown)
// ==========================================
export const GAME1_NOUNS: SortableNoun[] = [
  { id: "g1_1", spanishNounOnly: "libro", correctArticle: "el", armenian: "գիրքը" },
  { id: "g1_2", spanishNounOnly: "casa", correctArticle: "la", armenian: "տունը" },
  { id: "g1_3", spanishNounOnly: "libros", correctArticle: "los", armenian: "գրքերը" },
  { id: "g1_4", spanishNounOnly: "casas", correctArticle: "las", armenian: "տները" },
  { id: "g1_5", spanishNounOnly: "mano", correctArticle: "la", armenian: "ձեռքը", isException: true },
  { id: "g1_6", spanishNounOnly: "problema", correctArticle: "el", armenian: "խնդիրը", isException: true },
  { id: "g1_7", spanishNounOnly: "chicas", correctArticle: "las", armenian: "աղջիկները" },
  { id: "g1_8", spanishNounOnly: "chicos", correctArticle: "los", armenian: "տղաները" },
  { id: "g1_9", spanishNounOnly: "día", correctArticle: "el", armenian: "օրը", isException: true },
  { id: "g1_10", spanishNounOnly: "manos", correctArticle: "las", armenian: "ձեռքերը", isException: true },
  { id: "g1_11", spanishNounOnly: "sistema", correctArticle: "el", armenian: "համակարգը", isException: true },
  { id: "g1_12", spanishNounOnly: "ciudades", correctArticle: "las", armenian: "քաղաքները" }
];

// ==========================================
// GAME 2: MATCHING CARD PAIRS
// Match the Armenian word/phrase to its correct Spanish equivalent
// ==========================================
export const GAME2_PAIRS: MatchingPair[] = [
  { id: "g2_1", spanish: "el libro", armenian: "գիրքը" },
  { id: "g2_2", spanish: "la casa", armenian: "տունը" },
  { id: "g2_3", spanish: "los problemas", armenian: "խնդիրները" },
  { id: "g2_4", spanish: "las manos", armenian: "ձեռքերը" },
  { id: "g2_5", spanish: "el idioma", armenian: "լեզուն" },
  { id: "g2_6", spanish: "el agua fría", armenian: "սառը ջուրը" },
  { id: "g2_7", spanish: "el mapa", armenian: "քարտեզը" },
  { id: "g2_8", spanish: "los sábados", armenian: "շաբաթ օրերին" }
];

// ==========================================
// GAME 3: FILL IN THE BLANKS
// Multi-choice cloze sentence test focusing on articles and contractions (al, del)
// ==========================================
export const GAME3_QUESTIONS: FillBlankQuestion[] = [
  {
    id: "g3_1",
    sentenceBefore: "Voy ",
    sentenceAfter: " colegio todos los días.",
    correctAnswer: "al",
    options: ["a la", "el", "al", "del"],
    armenianTranslation: "Ես ամեն օր գնում եմ դպրոց։ (a + el = al)",
    explanation: "'Colegio'-ն արական եզակի է։ 'A' (դեպի) նախդիրը միանում է 'el' հոդի հետ և դառնում է 'al'։"
  },
  {
    id: "g3_2",
    sentenceBefore: "La puerta ",
    sentenceAfter: " coche es roja.",
    correctAnswer: "del",
    options: ["de la", "del", "el", "de el"],
    armenianTranslation: "Մեքենայի դուռը կարմիր է։ (de + el = del)",
    explanation: "'De' (պատկանելություն) նախդիրը միանում է արական եզակի 'el coche' հոդի հետ՝ դառնալով 'del'։"
  },
  {
    id: "g3_3",
    sentenceBefore: "Me duele ",
    sentenceAfter: " cabeza.",
    correctAnswer: "la",
    options: ["la", "mi", "el", "las"],
    armenianTranslation: "Գլուխս ցավում է։",
    explanation: "Իսպաներենում մարմնի մասերի հետ օգտագործվում է որոշյալ հոդ (la cabeza)՝ ստացական (mi) դերանվան փոխարեն։"
  },
  {
    id: "g3_4",
    sentenceBefore: "Me gusta mucho ",
    sentenceAfter: " chocolate.",
    correctAnswer: "el",
    options: ["un", "el", "la", "los"],
    armenianTranslation: "Ինձ շատ դուր է գալիս շոկոլադը։",
    explanation: "Gustar բայի հետ ընդհանուր իմաստով միշտ օգտագործվում է որոշյալ հոդ։ 'Chocolate'-ը արական եզակի է, ուստի՝ 'el'"
  },
  {
    id: "g3_5",
    sentenceBefore: "Voy ",
    sentenceAfter: " escuela por la mañana.",
    correctAnswer: "a la",
    options: ["al", "del", "a la", "en la"],
    armenianTranslation: "Առավոտյան ես դպրոց եմ գնում։",
    explanation: "'Escuela'-ն իգական է, ուստի 'a la escuela': Այստեղ կրճատում չկա (չի դառնում al)։"
  },
  {
    id: "g3_6",
    sentenceBefore: "El agua ",
    sentenceAfter: " está muy fría.",
    correctAnswer: "del vaso",
    options: ["del vaso", "de vaso", "de el vaso", "el vaso"],
    armenianTranslation: "Բաժակի ջուրը շատ սառն է։",
    explanation: "'De' + 'el vaso' միավորվում է և դառնում 'del vaso' (բաժակի)։"
  },
  {
    id: "g3_7",
    sentenceBefore: "Es ",
    sentenceAfter: " una de la tarde.",
    correctAnswer: "la",
    options: ["el", "la", "las", "un"],
    armenianTranslation: "Ցերեկվա ժամը մեկն է։",
    explanation: "Ժամն ասելիս օգտագործում ենք իգական հոդ։ Քանի որ մեկը (una) եզակի է, դնում ենք 'la'։"
  },
  {
    id: "g3_8",
    sentenceBefore: "Son ",
    sentenceAfter: " tres de la tarde.",
    correctAnswer: "las",
    options: ["la", "las", "los", "el"],
    armenianTranslation: "Ցերեկվա ժամը երեքն է։",
    explanation: "Քանի որ երեքը (tres) հոգնակի է, ժամի հետ օգտագործում ենք իգական հոգնակի 'las' հոդը։"
  }
];

// ==========================================
// GAME 4: SPEED ARTICLE DRILL
// Noun with Armenian popup, user fast-clicks article. (A1 nouns)
// ==========================================
export const GAME4_NOUNS: SpeedDrillNoun[] = [
  { id: "g4_1", spanish: "el coche", nounOnly: "coche", article: "el", armenian: "մեքենան" },
  { id: "g4_2", spanish: "la ciudad", nounOnly: "ciudad", article: "la", armenian: "քաղաքը" },
  { id: "g4_3", spanish: "el idioma", nounOnly: "idioma", article: "el", armenian: "լեզուն (բացառություն՝ -ma)" },
  { id: "g4_4", spanish: "la mano", nounOnly: "mano", article: "la", armenian: "ձեռքը (բացառություն՝ -o)" },
  { id: "g4_5", spanish: "el águila", nounOnly: "águila", article: "el", armenian: "արծիվը (իգական, բայց եզակիում el)" },
  { id: "g4_6", spanish: "las manos", nounOnly: "manos", article: "las", armenian: "ձեռքերը" },
  { id: "g4_7", spanish: "los problemas", nounOnly: "problemas", article: "los", armenian: "խնդիրները" },
  { id: "g4_8", spanish: "el mapa", nounOnly: "mapa", article: "el", armenian: "քարտեզը (բացառություն՝ -a)" },
  { id: "g4_9", spanish: "los días", nounOnly: "días", article: "los", armenian: "օրերը" },
  { id: "g4_10", spanish: "la escuela", nounOnly: "escuela", article: "la", armenian: "դպրոցը" },
  { id: "g4_11", spanish: "el agua", nounOnly: "agua", article: "el", armenian: "ջուրը (իգական՝ el agua fría)" },
  { id: "g4_12", spanish: "las flores", nounOnly: "flores", article: "las", armenian: "ծաղիկները" }
];

// ==========================================
// GAME 5: SENTENCE BUILDER GAME
// Build a Spanish sentence from word blocks to match Armenian model
// ==========================================
export const GAME5_QUESTIONS: SentenceBuildQuestion[] = [
  {
    id: "g5_1",
    armenian: "Ինձ դուր է գալիս շոկոլադը։",
    correctSentence: "Me gusta el chocolate",
    wordsPool: ["gusta", "el", "Me", "chocolate", "la", "un"]
  },
  {
    id: "g5_2",
    armenian: "Ես լվանում եմ ձեռքերս։",
    correctSentence: "Me lavo las manos",
    wordsPool: ["manos", "Me", "las", "lavo", "los", "mis"]
  },
  {
    id: "g5_3",
    armenian: "Ես երկուշաբթի օրը գնում եմ դպրոց։",
    correctSentence: "El lunes voy al colegio",
    wordsPool: ["voy", "al", "colegio", "lunes", "El", "a", "la"]
  },
  {
    id: "g5_4",
    armenian: "Գլուխս ցավում է։",
    correctSentence: "Me duele la cabeza",
    wordsPool: ["duele", "la", "Me", "cabeza", "el", "mi"]
  },
  {
    id: "g5_5",
    armenian: "Դասը սկսվում է ժամը հինգին։",
    correctSentence: "La clase empieza a las cinco",
    wordsPool: ["empieza", "La", "clase", "las", "cinco", "a", "los"]
  },
  {
    id: "g5_6",
    armenian: "Ես գնում եմ այգի։",
    correctSentence: "Voy al parque",
    wordsPool: ["parque", "al", "Voy", "el", "a", "del"]
  }
];

// ==========================================
// GAME 6: EXCEPTIONS & MASTERY MULTIPLE CHOICE QUIZ
// 10 tricky questions based on the full study sheet
// ==========================================
export const GAME6_QUESTIONS: QuizQuestion[] = [
  {
    id: "g6_1",
    question: "Ո՞րն է 'ջուրը' (agua) բառը ճիշտ որոշյալ հոդով եզակի թվով.",
    options: ["la agua", "el agua", "un agua", "lo agua"],
    correctIndex: 1,
    explanation: "Չնայած 'agua'-ն իգական բառ է, այն եզակիում ստանում է 'el' հոդը՝ հնչյունական բախումից խուսափելու համար (այն սկսվում է շեշտված a-ով:)",
    category: "Հատուկ դեպքեր"
  },
  {
    id: "g6_2",
    question: "Ինչպե՞ս կլինի 'սառը ջուրը' արտահայտությունը.",
    options: ["el agua frío", "la agua fría", "el agua fría", "del agua frío"],
    correctIndex: 2,
    explanation: "Քանի որ 'agua'-ն իգական սեռի բառ է, նրան հաջորդող ածականը պետք է լինի իգական սեռով՝ 'fría' (սառը), թեև հոդը եզակիում դառնում է 'el':",
    category: "Հատուկ դեպքեր"
  },
  {
    id: "g6_3",
    question: "Ինչպե՞ս կլինի 'լեզուն' (idioma) բառը որոշյալ հոդով.",
    options: ["la idioma", "el idioma", "los idiomas", "un idioma"],
    correctIndex: 1,
    explanation: "Չնայած վերջանում է -a-ով, հունական ծագմամբ -ma վերջավորության բառերը (idioma, problema, sistema) արական են, ուստի՝ 'el idioma':",
    category: "Բացառություններ"
  },
  {
    id: "g6_4",
    question: "Ինչպե՞ս կլինի 'ձեռքը' (mano) բառը որոշյալ հոդով.",
    options: ["el mano", "la mano", "un mano", "los manos"],
    correctIndex: 1,
    explanation: "'Mano' բառը իգական սեռի բացառություն է։ Թեև ավարտվում է -o-ով, ճիշտ տարբերակն է 'la mano' (իսկ հոգնակին՝ las manos):",
    category: "Բացառություններ"
  },
  {
    id: "g6_5",
    question: "Ինչպե՞ս է կրճատվում 'de + el' (օրինակ՝ 'մեքենայի դուռը' — la puerta _ coche).",
    options: ["del", "al", "de el", "de la"],
    correctIndex: 0,
    explanation: "'De' նախդիրը և 'el' հոդը միանում են և դառնում 'del'։ Իգականի դեպքում (de + la) կրճատում չկա։",
    category: "Կրճատումներ"
  },
  {
    id: "g6_6",
    question: "Ինչպե՞ս է կրճատվում 'a + el' (օրինակ՝ 'գնում եմ այգի' — voy _ parque).",
    options: ["a el", "al", "del", "a la"],
    correctIndex: 1,
    explanation: "'A' նախդիրը և 'el' հոդը միշտ միանում են և դառնում 'al'։",
    category: "Կրճատումներ"
  },
  {
    id: "g6_7",
    question: "Ի՞նչ տարբերություն կա 'el lunes' և 'los lunes' արտահայտությունների միջև.",
    options: [
      "el lunes — այս երկուշաբթի, los lunes — ամեն երկուշաբթի",
      "Տարբերություն չկա, երկուսն էլ նույնն են",
      "el lunes — նախորդ երկուշաբթի, los lunes — հաջորդ երկուշաբթի",
      "el lunes — առավոտյան, los lunes — երեկոյան"
    ],
    correctIndex: 0,
    explanation: "Եզակի հոդը (el) ցույց է տալիս կոնկրետ մեկ օր, իսկ հոգնակի հոդը (los) ցույց է տալիս կանոնավոր կերպով կրկնվող գործողություն (ամեն երկուշաբթի)։",
    category: "Շաբաթվա օրեր"
  },
  {
    id: "g6_8",
    question: "Ինչպե՞ս կթարգմանեք 'Ինձ դուր են գալիս ծաղիկները' արտահայտությունը.",
    options: [
      "Me gustan flores.",
      "Me gusta la flores.",
      "Me gustan las flores.",
      "Me gustan unos flores."
    ],
    correctIndex: 2,
    explanation: "Gustar բայի հետ ընդհանուր իմաստով միշտ օգտագործվում է որոշյալ հոդ։ 'Flores'-ը իգական հոգնակի է, ուստի՝ 'las flores', իսկ բայը հոգնակի՝ 'gustan'։",
    category: "Gustar բայ"
  },
  {
    id: "g6_9",
    question: "Ինչպե՞ս կթարգմանեք 'Մարիան ապրում է Մադրիդում' (ընտրեք գրական ճիշտ տարբերակը).",
    options: [
      "La María vive en el Madrid.",
      "María vive en Madrid.",
      "La María vive en Madrid.",
      "María vive en la Madrid."
    ],
    correctIndex: 1,
    explanation: "Ստանդարտ իսպաներենում մարդկանց անունների, ինչպես նաև քաղաքների մեծ մասի առաջ որոշյալ հոդ չի դրվում:",
    category: "Անուններ և քաղաքներ"
  },
  {
    id: "g6_10",
    question: "Ինչպե՞ս կասեք պատասխանը. 'Ժամը երկուսն է':",
    options: [
      "Es la una.",
      "Es las dos.",
      "Son la dos.",
      "Son las dos."
    ],
    correctIndex: 3,
    explanation: "Ժամն ասելիս օգտագործում ենք իգական հոդ։ 2-ի դեպքում այն հոգնակի է, ուստի բայը դառնում է 'son', իսկ հոդը՝ 'las' (Son las dos)։",
    category: "Ժամանակ"
  }
];
