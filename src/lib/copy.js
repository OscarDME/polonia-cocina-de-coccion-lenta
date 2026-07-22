// ─────────────────────────────────────────────────────────────────────────────
// Doc §7: TODO el texto visible de la landing sale de este archivo.
// Los componentes solo leen de aquí; nunca tienen texto propio.
// Idioma: polski (pl) — transcreación adaptada al rynek polski.
// Convención "*Rich": array de segmentos {t, b?, hi?} para énfasis inline
// (b = negrita, hi = resaltado verde). Se renderiza con RichText.astro.
// ─────────────────────────────────────────────────────────────────────────────

export const copy = {
  metadata: {
    lang: 'pl',
    title: 'Najlepsza 5⭐ książka kucharska o wolnowarzeniu – 141 fantastycznych przepisów',
    description:
      'Chcesz zjeść bezstresowy obiad punkt 19:00? 141 pysznych, zdrowych przepisów na wolnowar z ogólnodostępnych składników, które zrobisz błyskawicznie. Ponad 16 500 rodzin już z nich gotuje i ocenia je na pełne 5 gwiazdek.',
    canonical: 'https://bavno-gotvene.crearis.online',
    ogImage: '/og-cover.webp',
    ogType: 'website',
    ogLocale: 'pl_PL',
    siteName: 'Książka kucharska: Wolnowar',
  },

  a11y: {
    skipToContent: 'Przejdź do głównej treści',
    reviewsRegion: 'Opinie klientów',
    valuePropsRegion: 'Korzyści w skrócie',
    footerNav: 'Nawigacja w stopce',
    starsLabel: 'gwiazdek',
  },

  hero: {
    title: 'Książka kucharska: Wolnowar',
    subtitle: 'Zasiąść do stołu bez stresu i pośpiechu? Każdy o tym marzy!',
    socialProof: {
      strong: 'Ponad 16 500 rodzin',
      rest: ' już gotuje z moich przepisów, dając im średnią ocenę',
      stars: 5,
    },
    ctaPrimary: { label: 'Zamów jako e-book (PDF)', sub: 'najtaniej i natychmiast na Twoim mailu' },
    ctaSecondary: { label: 'Zamów książkę w twardej oprawie', sub: 'z szybką dostawą w Polsce' },
    ctaTertiary: { label: 'Zamów książkę w twardej oprawie', sub: 'z dostawą za granicę' },
    noteRich: [
      { t: 'Książka w twardej oprawie zawiera te same przepisy co e-booki od części 1 do 4 (' },
      { t: 'łącznie 141 przepisów', b: true },
      { t: '). Przepisy z e-booków część 5 i 6 (' },
      { t: '61 nowych przepisów', b: true },
      { t: ') są dostępne wyłącznie w formie cyfrowej.' },
    ],
    pricePerRecipe: { pre: 'To tylko', amount: '21 groszy', post: 'za przepis' },
    book: {
      title: 'Wolnowar',
      subtitle: 'Prosto i Pysznie',
      author: 'Joanna Wiśniewska',
      badge: '141 przepisów',
      spine: 'WOLNOWAR',
    },
    imageAlt: 'Danie z wolnowaru z kruchą wołowiną i świeżymi warzywami, gotowe do podania',
  },

  valueProps: [
    {
      icon: 'pot',
      title: 'Obiad gotowy punkt 19:00',
      text: 'Z produktów ze zwykłego marketu i dzięki banalnie prostym instrukcjom.',
    },
    {
      icon: 'clock',
      title: 'Minimum przygotowań',
      text: 'W mig rzucasz wszystko do garnka i podajesz obiad na stół.',
    },
    {
      icon: 'chef',
      title: 'Gotuj jak prawdziwy szef kuchni',
      text: 'Smak jak z dobrej restauracji, ale przygotowany w domowym zaciszu!',
    },
  ],

  story: {
    heading: 'Pyszna kolacja bez cienia stresu',
    paragraphs: [
      'Zdarza Ci się patrzeć w otwartą lodówkę z pustką w głowie, nie mając pomysłu na obiad?',
      'A w całym tym pędzie po pracy zwyczajnie brakuje Ci czasu na ugotowanie czegoś pysznego, urozmaiconego i zdrowego?',
      'Doskonale Cię rozumiem!',
    ],
    highlightRich: [
      { t: 'Ale dziś, dzięki wolnowarowi, w mgnieniu oka serwuję ' },
      { t: 'wybitnie smaczne dania', hi: true },
      { t: ' i jednocześnie ' },
      { t: 'oszczędzam mnóstwo czasu', hi: true },
      { t: '!' },
    ],
    question: 'Chcesz w końcu zjeść spokojny obiad bez presji czasu?',
    answer: 'W takim razie moje 141 zdrowych i pysznych przepisów okaże się dla Ciebie prawdziwym wybawieniem!',
    closer: 'Po prostu siadasz do stołu i cieszysz się doskonałym jedzeniem – czy to nie brzmi wspaniale?',
    imageAlt: 'Idealnie ugotowany gulasz z warzywami, dymiący z wolnowaru prosto na stół',
  },

  buyerReviews: {
    heading: 'Co mówią osoby, które już ją kupiły:',
    items: [
      {
        name: 'Maria',
        source: 'Trustpilot',
        rating: 5,
        title: 'Niedawno wzięłam wszystkie trzy e-booki…',
        quote:
          'Kupiłam wszystkie e-booki i jestem wprost zachwycona! Gotowałam z nich w moim crock-pocie już kilka razy. Wszystko wychodzi takie proste i pyszne. Lubię robić jedzenie na kilka dni do przodu i to sprawdza się tu super. Przepisy są mega czytelne, a czas gotowania w punkt! Czekam z niecierpliwością na czwórkę!',
      },
      {
        name: 'Kasia Wójcik',
        source: 'Google',
        rating: 5,
        title: 'Zdecydowanie warto!',
        quote:
          'Kupiłam książkę parę tygodni temu i ucieszyłam się już przy pierwszym otwarciu. Jest pełna świetnych przepisów, kroki są super rozpisane, tak samo jak czas trzymania w wolnowarze. Na początku jest bardzo wygodny spis treści z daniami. Zdecydowanie warta każdej wydanej złotówki!!',
      },
      {
        name: 'Ania Kaczmarek',
        source: 'Trustpilot',
        rating: 5,
        title: 'Trzecia książka Asi…',
        quote:
          'Oczywiście, że kupiłam też trzecią książkę Asi i znowu jestem urzeczona! Jej przepisy są niesamowicie smaczne, przejrzyste, oparte na świeżych produktach i bardzo zaskakujących połączeniach! Mam teraz masę inspiracji i gotuję z jeszcze większą przyjemnością!',
      },
      {
        name: 'Magda',
        source: 'Trustpilot',
        rating: 4,
        title: 'Świetne przepisy',
        quote:
          'Bardzo smaczne rzeczy. Już pierwszy przepis wyszedł mi idealnie, co przy innych książkach nie zawsze zdarza się od razu. Polecam z czystym sumieniem w 100%.',
      },
      {
        name: 'Michał W.',
        source: 'Google',
        rating: 5,
        title: 'Najlepsza książka o wolnowarze',
        quote:
          'Wziąłem ją dla siebie – w środku jest cała masa mega prostych, ale obłędnie smacznych przepisów. Wszystko wytłumaczone krok po kroku z ogólnodostępnych składników. I co ważne: zawsze wychodzi! To absolutnie najlepsza książka do wolnowaru na polskim rynku. Gorąco polecam!',
      },
      {
        name: 'Milena Dąbrowska',
        source: 'Trustpilot',
        rating: 5,
        title: 'Kupiłam część 1 i 2…',
        quote:
          'Skusiłam się na dwie pierwsze części i wow, co tam są za przepisy! Są tak pyszne, każdemu polecam kupić i spróbować, to czysta przyjemność w kuchni!',
      },
    ],
  },

  inspiration: {
    heading: 'Koniec z codziennym myśleniem: "co dziś na obiad?"',
    subheading: 'Brzmi znajomo?',
    paragraphs: [
      'Godzinami przekopujesz internet, żeby znaleźć idealne danie do wolnowaru... myślisz, że w końcu masz super przepis, a na koniec? Wychodzi wodnista breja bez smaku.',
      'Nie jesteś w tym sama!',
      'Ale jest też inne wyjście.',
    ],
    highlight:
      'Dzięki tej książce kucharskiej będziesz jeść to samo danie najwyżej 2 razy w roku – tak potężną różnorodność wprowadzisz do swojego domowego menu.',
    cta: 'Tak, chcę te wszystkie przepisy od zaraz!',
    priceLabel: 'Tylko teraz za',
    price: '30 zł',
  },

  benefits: {
    heading: 'Twoje korzyści w skrócie',
    items: [
      {
        title: '14-dniowa gwarancja',
        text: 'Kupujesz w 100% bez ryzyka. Jeśli coś Ci się nie spodoba, masz 14 dni na zwrot i pełen zwrot kosztów.',
      },
      {
        title: 'Zdrowie i smak w jednym',
        text: 'Dania o maksymalnej głębi smaku, zbudowane na zdrowej bazie z mnóstwem warzyw, bez żadnej chemii i półproduktów.',
      },
      {
        title: 'Ogólnodostępne składniki',
        text: 'Wszystkie produkty potrzebne do moich przepisów bez problemu kupisz w Biedronce, Lidlu czy lokalnym warzywniaku.',
      },
      {
        title: 'Błyskawiczne przygotowanie',
        text: 'Dzięki jasnym instrukcjom krok po kroku, rzucasz składniki do misy i masz wolne, nie stercząc godzinami nad garami.',
      },
    ],
    categories: [
      'Rozpływająca się w ustach, krucha wołowina',
      'Zaskakująco pyszne i esencjonalne zupy',
      'Prawdziwy comfort food taki jak risotto, ale też genialne dania z makaronem, kurczakiem i rybą',
    ],
  },

  socialReviews: {
    heading: 'Co mówią ludzie w mediach społecznościowych',
    items: [
      {
        name: 'Kamila Stępień',
        source: 'WhatsApp',
        quote:
          'Jestem zachwycona, cykoria wyszła obłędnie, jarmuż tak samo, a ten przepis z kiełbaskami to u nas w domu absolutny hit. Uwielbiam domową kuchnię. W poniedziałek nastawiam chili con carne z pieczonymi batatami.',
      },
      {
        name: 'Gosia Szymczak',
        source: 'WhatsApp',
        quote:
          'Dziś znowu zjedliśmy orzo, robi się to genialnie prosto i wychodzi pysznie, z Twoimi przepisami na nowo polubiłam gotowanie!',
      },
      {
        name: 'Alicja B.',
        source: 'Facebook',
        quote:
          'Nieziemsko pyszne!! Dodałam trochę ostrej papryki dla podkręcenia smaku. Mąż stwierdził, że poziom jak w dobrej restauracji!!',
      },
      {
        name: 'Kasia G.',
        source: 'Facebook',
        quote:
          'Wczoraj odebrałam książkę od kuriera, a dziś od razu ugotowałam zupę pomidorową. Moi chłopacy ocenili ją na 10/10, więc na bank wchodzi do stałego repertuaru.',
      },
      {
        name: 'Klara W.',
        source: 'Facebook',
        quote: 'Zrobiłam dziś zupę soto, jest po prostu genialna!!!!!',
      },
      {
        name: 'michal_m',
        source: 'Instagram',
        quote: 'Bardzo fajna książka z super pomysłami na obiady.',
      },
    ],
  },

  showcase: {
    heading: 'Czas zebrać owacje przy rodzinnym stole!',
    items: [
      { title: 'Mięso odchodzące od kości', imageAlt: 'Kruche, soczyste mięso z wolnowaru z marchewką i ziołami' },
      { title: 'Fantastyczne zupy', imageAlt: 'Świeża, kremowa zupa ugotowana w wolnowarze' },
    ],
  },

  finalCta: {
    kicker: 'Zostań mistrzem wolnowaru bez żadnego wysiłku!',
    heading: 'Pozwól wolnowarowi odmienić Twoją kuchnię!',
    lead: 'Wybierz pyszne, zdrowe i banalne w przygotowaniu domowe jedzenie.',
    paragraphs: [
      'Zmień sposób, w jaki gotujesz na co dzień. Odkryj starannie przetestowane dania, sprytne patenty i ciesz się wspaniałymi obiadami bez bałaganu w kuchni.',
      'Zainspiruj się już dziś i oszczędź sobie godzin przekopywania internetu i stania nad rozgrzaną kuchenką!',
    ],
    cta: 'Zamów tę niesamowitą książkę już teraz',
    ctaNote: '14 dni gwarancji zwrotu! Nigdy więcej nie zastanawiaj się, co zrobić na obiad!',
    imageAlt: 'Książka kucharska z przepisami na wolnowar obok świeżo ugotowanego, parującego dania',
  },

  ratings: {
    heading: 'Ocena',
    items: [
      {
        platform: 'Trustpilot',
        score: '4,8',
        max: '5',
        count: '208',
        countLabel: 'opinii',
        note: 'Zweryfikowany profil',
      },
      {
        platform: 'Google',
        score: '4,8',
        max: '5',
        count: '89',
        countLabel: 'opinii',
        note: 'Opinie z wizytówki',
      },
    ],
  },

  testimonials: {
    heading: 'Jeszcze więcej opinii o moich przepisach',
    items: [
      {
        title: 'Talerze zawsze wylizane do czysta!',
        quote:
          'Odkąd gotuję z Twojej książki, nawet moje marudne nastolatki zjadają wszystko z talerzy, smakuje im dosłownie każde danie!',
      },
      {
        title: 'Wystarczy, że sobie wybiorę',
        quote:
          'To jest po prostu rewelacja! Wybór jest tak duży, że wystarczy przekartkować kilka stron i już wiem, co dobrego wrzucę rano do gara, by popołudniu zjeść pyszny obiad.',
      },
      {
        title: 'Po prostu sztos!',
        quote:
          'Nigdy bym nie uwierzyła, że można gotować tak smacznie przy tak minimalnym nakładzie pracy. Po prostu sztos!',
      },
    ],
    cta: 'Zamawiam teraz',
  },

  about: {
    heading: 'Kilka słów o mnie...',
    name: 'Joanna Wiśniewska',
    intro: 'Cześć! Jestem Joanna i jestem absolutną fanką wolnowaru.',
    paragraphs: [
      'Lata temu dostałam wolnowar w prezencie i tak momentalnie "zaraziłam się" magią wolnego gotowania.',
      'Od ponad 14 lat śmiało eksperymentuję i używam tego magicznego garnka przynajmniej 3-4 razy w tygodniu.',
      'Mam męża i dwójkę nastolatków. Niech żyje codzienne domowe szaleństwo – dorastające dzieci, przeróżne plany lekcji, praca i setki treningów. Bez wolnowaru ogarnięcie ciepłego obiadu w naszej rodzinie byłoby nie lada wyzwaniem, okupionym wielkim stresem!',
      'Chcesz dowiedzieć się więcej o mnie, o mojej książce albo o naszej wolnowarowej społeczności? Napisz do mnie maila, z przyjemnością Ci pomogę!'
    ],
    cta: 'TAK, chcę zacząć gotować z Twoją książką',
    imageAlt: 'Świeże i kolorowe danie przygotowane z miłością w domowym wolnowarze',
  },

  closing: {
    heading: 'Przepisy w książce',
    primaryCta: 'Zamów książkę',
    altCta: 'Nie, wolę tylko e-booki',
  },

  footer: {
    brand: 'Książka kucharska: Wolnowar',
    author: 'autorstwa Joanny Wiśniewskiej',
    tagline: 'Gotowanie bez stresu, za to zdrowo i ze smakiem — 141 sprawdzonych przepisów, które zawsze wychodzą.',
    copyright: '© 2026 Mamsatwork · Wszelkie prawa zastrzeżone.',
    links: [
      { label: 'Regulamin', href: '#' },
      { label: 'Polityka prywatności', href: '#' },
      { label: 'Kontakt', href: '#' },
    ],
  },
};