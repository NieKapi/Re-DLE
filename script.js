/* ==========================================================================
   Re:DLE — Gra w zgadywanie postaci z Re:Zero po cechach (48 postaci, S1–S4)
   Losowanie bez limitu dziennego · Ochrona przed spoilerami · Eksport PNG
   ========================================================================== */

(() => {
  "use strict";

  // =========================================================================
  // KONFIGURACJA LINKÓW I PAMIĘCI
  // =========================================================================
  const SITE_LINKS = {
    main: "https://niekapi.github.io/Re-Counter/",
    rankings: "https://niekapi.github.io/Re-list/",
    quiz: "https://niekapi.github.io/Re-Quiz/",
    cut: "https://niekapi.github.io/Re-Cut/",
    if: "https://niekapi.github.io/Re-IF/",
    dle: "https://niekapi.github.io/Re-DLE/"
  };

  const STORAGE_KEYS = {
    stats: "redle_stats_v1",
    scope: "redle_scope_v1",
    audioVol: "recounter_audio_vol_v1",
    audioPaused: "recounter_audio_paused_v1",
    audioTrack: "recounter_audio_track_v1",
    audioTime: "recounter_audio_time_v1",
    audioTs: "recounter_audio_ts_v1"
  };

  const PLAYLIST = [
    { file: "assets/audio/Memento.mp3", title: "Memento", subtitle: "nonoc · Re:Zero S2 ED1" },
    { file: "assets/audio/Greatest_Battle.mp3", title: "Takt of Heroes", subtitle: "Re:Zero Battle OST" },
    { file: "assets/audio/Reweave.mp3", title: "Reweave", subtitle: "Konomi Suzuki · Re:Zero S3 OP" },
    { file: "assets/audio/NOX_LUX.mp3", title: "NOX LUX", subtitle: "MYTH & ROID · Re:Zero S3 ED" },
    { file: "assets/audio/Rondo_of_Love_and_Darkness.mp3", title: "Rondo of Love & Darkness", subtitle: "Kenichiro Suehiro · Re:Zero S1 OST" }
  ];

  const ALL_SIX_ELEMENTS = ["Ogień", "Woda", "Wiatr", "Ziemia", "Yin", "Yang"];

  // =========================================================================
  // BAZA 48 POSTACI RE:ZERO (z portretami w assets/img/chars/<id>.jpg)
  // =========================================================================
  const CHARACTERS = [
    // --- OBÓZ EMILII (13) ---
    {
      id: "subaru",
      name: "Natsuki Subaru",
      aliases: ["Subaru", "Barusu", "Rycerz Emilii"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Emilii",
      hair: "Czarne",
      powers: ["Authority", "Magia"],
      elements: ["Yin"],
      debut: 1,
      role: "Rycerz Emilii · Główny bohater",
      clue: "Trafił z Japonii w czarno-pomarańczowym dresie i korzysta z Powrotu przez Śmierć.",
      bio: "Zwykły nastolatek przeniesiony z Japonii do Luguniki — bez nadludzkiej siły, lecz obdarzony Powrotem przez Śmierć i niezłomną determinacją."
    },
    {
      id: "emilia",
      name: "Emilia",
      aliases: ["Lia", "EMT", "Kandydatka"],
      gender: "Kobieta",
      race: "Półelf",
      faction: "Obóz Emilii",
      hair: "Srebrne",
      powers: ["Magia", "Duchy"],
      elements: ["Ogień"],
      debut: 1,
      role: "Kandydatka na Królową · Półelfka z Lasu Elior",
      clue: "Walczy potężną magią lodu (należącą w Re:Zero do żywiołu ognia) i ma ametystowe oczy.",
      bio: "Srebrnowłosa półelfka o wielkim sercu, walcząca o równość w Królestwie Luguniki i uwolnienie zamrożonego Lasu Elior."
    },
    {
      id: "rem",
      name: "Rem",
      aliases: ["Bliźniaczka", "Pokojówka"],
      gender: "Kobieta",
      race: "Oni",
      faction: "Obóz Emilii",
      hair: "Niebieskie",
      powers: ["Magia", "Walka / Broń"],
      elements: ["Woda"],
      debut: 1,
      role: "Pokojówka w posiadłości Roswaala",
      clue: "Walczy ciężkim morgensternem na łańcuchu i wygłosiła kultową mowę „Od zera”.",
      bio: "Młodsza z bliźniaczek oni, bezbłędna pokojówka i niezłomne oparcie Subaru w najciemniejszych momentach 1. sezonu."
    },
    {
      id: "ram",
      name: "Ram",
      aliases: ["Nee-sama", "Bliźniaczka"],
      gender: "Kobieta",
      race: "Oni",
      faction: "Obóz Emilii",
      hair: "Różowe",
      powers: ["Magia"],
      elements: ["Wiatr"],
      debut: 1,
      role: "Starsza pokojówka · Asystentka Roswaala",
      clue: "Zwraca się do Subaru per „Barusu” i w dzieciństwie straciła swój róg oni.",
      bio: "Starsza siostra Rem o ostrym języku, głębokim oddaniu Roswaalowi i ogromnym, uśpionym potencjale bojowym."
    },
    {
      id: "beatrice",
      name: "Beatrice",
      aliases: ["Beako", "Betty", "Bibliotekarka"],
      gender: "Kobieta",
      race: "Duch",
      faction: "Obóz Emilii",
      hair: "Blond",
      powers: ["Magia", "Duchy"],
      elements: ["Yin"],
      debut: 1,
      role: "Wielki Sztuczny Duch · Strażniczka Biblioteki",
      clue: "Kończy niemal każde zdanie zwrotem „jak przypuszczam” i czekała 400 lat na „Tę Osobę”.",
      bio: "Stworzona przez Echidnę strażniczka Zakazanej Biblioteki, mistrzyni magii przestrzeni Yin i partnerka kontraktowa Subaru."
    },
    {
      id: "otto",
      name: "Otto Suwen",
      aliases: ["Otto", "Kupiec"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Emilii",
      hair: "Szare",
      powers: ["Błogosławieństwo", "Magia"],
      elements: ["Ziemia"],
      debut: 1,
      role: "Urzędnik do spraw wewnętrznych · Kupiec",
      clue: "Potrafi rozmawiać ze zwierzętami i jako „zmienna spoza księgi” pokrzyżował plan Roswaala.",
      bio: "Niegdyś pechowy wędrowny kupiec z Błogosławieństwem Języka Dusz, który okazał się jednym z najwierniejszych przyjaciół Subaru."
    },
    {
      id: "garfiel",
      name: "Garfiel Tinsel",
      aliases: ["Garf", "Tygrys", "Gorgeous Tiger"],
      gender: "Mężczyzna",
      race: "Zwierzoczłek",
      faction: "Obóz Emilii",
      hair: "Blond",
      powers: ["Błogosławieństwo", "Magia", "Walka / Broń"],
      elements: ["Ziemia", "Woda"],
      debut: 2,
      role: "Tarcza Sanktuarium · Obrońca obozu Emilii",
      clue: "Cytuje dziwne przysłowia o kamieniu Quaina i potrafi zmienić się w złotego tygrysa.",
      bio: "Porywczy, ale niezwykle lojalny wojownik o wielkim sercu, obdarzony Błogosławieństwem Duchów Ziemi i niezwykłą siłą fizyczną."
    },
    {
      id: "roswaal",
      name: "Roswaal L. Mathers",
      aliases: ["Roswaal", "Klaun", "Margrabia"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Emilii",
      hair: "Niebieskie",
      powers: ["Magia"],
      elements: ALL_SIX_ELEMENTS,
      debut: 1,
      role: "Margrabia Mathers · Najpotężniejszy mag królestwa",
      clue: "Nosi makijaż klauna, ma różnokolorowe oczy i przeciąga samogłoski podczas mówienia.",
      bio: "Sponsor Emilii w Wyborze Królewskim i genialny mag władający wszystkimi sześcioma żywiołami, od 400 lat ścigający swoją obsesję."
    },
    {
      id: "puck",
      name: "Puck",
      aliases: ["Pack", "Bestia Końca"],
      gender: "Mężczyzna",
      race: "Duch",
      faction: "Obóz Emilii",
      hair: "Szare",
      powers: ["Magia", "Duchy"],
      elements: ["Ogień"],
      debut: 1,
      role: "Wielki Duch Ognia · Opiekun Emilii",
      clue: "Zazwyczaj pojawia się w godzinach 9:00–17:00 w postaci latającego kota i nazywa Emilię córką.",
      bio: "Słodki, żartobliwy duch opiekujący się Emilią, lecz w obliczu jej śmierci zmieniający się w niszczycielską Bestię Końca."
    },
    {
      id: "frederica",
      name: "Frederica Baumann",
      aliases: ["Frederica", "Pokojówka"],
      gender: "Kobieta",
      race: "Zwierzoczłek",
      faction: "Obóz Emilii",
      hair: "Blond",
      powers: ["Walka / Broń"],
      elements: ["Brak"],
      debut: 2,
      role: "Główna pokojówka rezydencji Mathersów",
      clue: "Jest starszą siostrą Garfiela, ma ostre kły i potrafi częściowo przemienić się w bestię.",
      bio: "Opanowana i zaradna główna pokojówka, która przed laty opuściła Sanktuarium i wyszkoliła zarówno Ram, jak i Rem."
    },
    {
      id: "petra",
      name: "Petra Leyte",
      aliases: ["Petra", "Pokojówka z Arlam"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Obóz Emilii",
      hair: "Rude",
      powers: ["Brak"],
      elements: ["Brak"],
      debut: 1,
      role: "Młoda pokojówka z wioski Arlam",
      clue: "Podarowała Subaru własnoręcznie uszytą chusteczkę i podkochiwała się w nim od 1. sezonu.",
      bio: "Rezolutna i pracowita dziewczynka z wioski Arlam, która w 2. sezonie z dumą dołączyła do służby w posiadłości Roswaala."
    },
    {
      id: "ryuzu",
      name: "Ryuzu Meyer",
      aliases: ["Ryuzu", "Lewes", "Shima", "Bilma"],
      gender: "Kobieta",
      race: "Półelf",
      faction: "Obóz Emilii",
      hair: "Różowe",
      powers: ["Magia"],
      elements: ["Brak"],
      debut: 2,
      role: "Reprezentantka Sanktuarium",
      clue: "Jej oryginał spoczywa w krysztale zasilającym barierę, a cztery świadome kopie zarządzały wioską.",
      bio: "Dawna mieszkanka Sanktuarium sprzed 400 lat, której poświęcenie pozwoliło utworzyć barierę chroniącą półludzi."
    },
    {
      id: "meili",
      name: "Meili Portroute",
      aliases: ["Meili", "Władczyni Mabeastów"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Obóz Emilii",
      hair: "Niebieskie",
      powers: ["Błogosławieństwo"],
      elements: ["Brak"],
      debut: 2,
      role: "Była zabójczyni · Władczyni Mabeastów",
      clue: "Dzięki rzadkiemu Błogosławieństwu wydawała rozkazy Ulgarmom i Guiltylowe; nosi warkocze.",
      bio: "Młoda zabójczyni działająca dawniej u boku Elsy, pojmana pod koniec 2. sezonu i później wspierająca ekspedycję obozu Emilii."
    },

    // --- OBÓZ FELT (3) ---
    {
      id: "felt",
      name: "Felt",
      aliases: ["Złodziejka", "Kandydatka"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Obóz Felt",
      hair: "Blond",
      powers: ["Błogosławieństwo"],
      elements: ["Brak"],
      debut: 1,
      role: "Kandydatka na Królową ze slumsów",
      clue: "Ukradła insygnium Emilii w 1. odcinku i zapowiedziała zburzenie całego ustroju Luguniki.",
      bio: "Buntownicza i niezwykle zwinna dziewczyna ze slumsów stolicy, obdarzona Błogosławieństwem Wiatru i wspierana przez Reinharda."
    },
    {
      id: "reinhard",
      name: "Reinhard van Astrea",
      aliases: ["Reinhard", "Święty Miecza"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Felt",
      hair: "Czerwone",
      powers: ["Błogosławieństwo", "Walka / Broń"],
      elements: ["Brak"],
      debut: 1,
      role: "Święty Miecza · Rycerz Felt",
      clue: "Posiada dziesiątki Boskich Błogosławieństw i nosi Smoczy Miecz Reid.",
      bio: "Najsilniejszy człowiek w całym świecie Re:Zero, wnuk Wilhelma i Theresii, zdolny nawet zeskoczyć z powrotem z Księżyca."
    },
    {
      id: "rom",
      name: "Stary Rom",
      aliases: ["Old Man Rom", "Rom", "Kromwell"],
      gender: "Mężczyzna",
      race: "Olbrzym",
      faction: "Obóz Felt",
      hair: "Łysy",
      powers: ["Walka / Broń"],
      elements: ["Brak"],
      debut: 1,
      role: "Opiekun Felt · Były właściciel magazynu łupów",
      clue: "Prowadził paserski magazyn łupów w slumsach i walczył ciężką maczugą w obronie Felt.",
      bio: "Potężny olbrzym z mroczną przeszłością z czasów Wojny Półludzi, traktujący Felt jak własną ukochaną wnuczkę."
    },

    // --- OBÓZ CRUSCH (3) ---
    {
      id: "crusch",
      name: "Crusch Karsten",
      aliases: ["Crusch", "Księżna"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Obóz Crusch",
      hair: "Zielone",
      powers: ["Błogosławieństwo", "Walka / Broń"],
      elements: ["Wiatr"],
      debut: 1,
      role: "Kandydatka na Królową · Księżna Karsten",
      clue: "Dzięki Błogosławieństwu Wskazania Wiatru natychmiast wyczuwa każde kłamstwo rozmówcy.",
      bio: "Charyzmatyczna i stanowcza przywódczyni, która zawarła z Subaru sojusz przeciwko Białemu Wielorybowi."
    },
    {
      id: "felix",
      name: "Felix Argyle",
      aliases: ["Felix", "Ferris", "Błękitny"],
      gender: "Mężczyzna",
      race: "Zwierzoczłek",
      faction: "Obóz Crusch",
      hair: "Brązowe",
      powers: ["Magia"],
      elements: ["Woda"],
      debut: 1,
      role: "Rycerz Crusch · Najlepszy uzdrowiciel Luguniki",
      clue: "Ma kocie uszy, nosi kokardki i szczyci się tytułem „Błękitnego” wśród magów wody.",
      bio: "Arcymistrz magii uzdrawiającej i bezgranicznie oddany rycerz Crusch Karsten, potrafiący cofać skutki niemal śmiertelnych ran."
    },
    {
      id: "wilhelm",
      name: "Wilhelm van Astrea",
      aliases: ["Wilhelm", "Demon Miecza", "Trias"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Crusch",
      hair: "Białe",
      powers: ["Walka / Broń"],
      elements: ["Brak"],
      debut: 1,
      role: "Demon Miecza · Kamerdyner Crusch",
      clue: "Przez 14 lat żył pragnieniem pomszczenia żony Theresii na Białym Wielorybie.",
      bio: "Sędziwy mistrz miecza, który bez żadnych Boskich Błogosławieństw zasłużył na przerażający przydomek Demona Miecza."
    },

    // --- OBÓZ ANASTAZJI (4) ---
    {
      id: "anastasia",
      name: "Anastasia Hoshin",
      aliases: ["Anastasia", "Ana", "Kupczyni"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Obóz Anastazji",
      hair: "Fioletowe",
      powers: ["Duchy"],
      elements: ["Brak"],
      debut: 1,
      role: "Kandydatka na Królową · Szefowa Kompanii Hoshin",
      clue: "Pochodzi z Kararagi, nosi charakterystyczny biały lisi szalik i kieruje się chłodnym zmysłem interesów.",
      bio: "Ambitna magnatka handlowa, która własnym sprytem zbudowała fortunę i wynajęła najemników Żelaznego Kła."
    },
    {
      id: "julius",
      name: "Julius Juukulius",
      aliases: ["Julius", "Rycerz Duchów", "Najdoskonalszy Rycerz"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Anastazji",
      hair: "Fioletowe",
      powers: ["Duchy", "Walka / Broń"],
      elements: ALL_SIX_ELEMENTS,
      debut: 1,
      role: "Najdoskonalszy Rycerz · Rycerz Duchów",
      clue: "Walczy u boku sześciu żywiołowych quasi-duchów i stoczył głośny pojedynek z Subaru w 1. sezonie.",
      bio: "Wzór rycerskiej etykiety w służbie Anastazji Hoshin, potrafiący łączyć szermierkę z magią wszystkich sześciu żywiołów."
    },
    {
      id: "ricardo",
      name: "Ricardo Welkin",
      aliases: ["Ricardo", "Żelazny Kieł"],
      gender: "Mężczyzna",
      race: "Zwierzoczłek",
      faction: "Obóz Anastazji",
      hair: "Brązowe",
      powers: ["Walka / Broń"],
      elements: ["Brak"],
      debut: 1,
      role: "Dowódca najemników Żelaznego Kła",
      clue: "Potężny wilkołak walczący ogromnym tasakiem, zawsze wspierający trojaczki Pearlbaton.",
      bio: "Głośny, jowialny, lecz śmiertelnie skuteczny kapitan elitarnej kompanii najemników z Kararagi."
    },
    {
      id: "mimi",
      name: "Mimi Pearlbaton",
      aliases: ["Mimi", "Pearlbaton", "Żelazny Kieł"],
      gender: "Kobieta",
      race: "Zwierzoczłek",
      faction: "Obóz Anastazji",
      hair: "Rude",
      powers: ["Błogosławieństwo", "Magia"],
      elements: ["Ziemia"],
      debut: 1,
      role: "Wicedowódczyni Żelaznego Kła",
      clue: "Najstarsza z kocich trojaczków Pearlbaton; atakuje potężną falą dźwiękową i kocha jedzenie.",
      bio: "Pełna niespożytej energii najemniczka dzieląca z braćmi Hetaro i Tiveyem Błogosławieństwo Trojaczków."
    },

    // --- OBÓZ PRISCILLI (3) ---
    {
      id: "priscilla",
      name: "Priscilla Barielle",
      aliases: ["Priscilla", "Krwawa Narzeczona"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Obóz Priscilli",
      hair: "Rude",
      powers: ["Błogosławieństwo", "Walka / Broń"],
      elements: ["Yang"],
      debut: 1,
      role: "Kandydatka na Królową · Dama słońca",
      clue: "Wierzy, że świat kręci się wyłącznie dla jej wygody i potrafi przyzwać płonący Miecz Yang.",
      bio: "Dumna i przerażająco pewna siebie arystokratka, której niesamowite szczęście i potęga idą w parze z jej arogancją."
    },
    {
      id: "aldebaran",
      name: "Aldebaran (Al)",
      aliases: ["Al", "Aldebaran", "Rycerz w hełmie"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Priscilli",
      hair: "Ukryte",
      powers: ["■■■■■■■■■", "Magia", "Walka / Broń"],
      elements: ["Ziemia"],
      debut: 1,
      role: "Jednoręki rycerz Priscilli Barielle",
      clue: "Nigdy nie zdejmuje czarnego żelaznego hełmu, brakuje mu lewej ręki i nazywa Subaru „bratem”.",
      bio: "Tajemniczy, cyniczny rycerz w żelaznym hełmie z niejasną przeszłością i zaskakująco skutecznym stylem walki, ukrywanym pod żartobliwym tonem."
    },
    {
      id: "heinkel",
      name: "Heinkel Astrea",
      aliases: ["Heinkel", "Ojciec Reinharda"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Obóz Priscilli",
      hair: "Czerwone",
      powers: ["Walka / Broń"],
      elements: ["Brak"],
      debut: 3,
      role: "Zastępca Dowódcy Rycerzy · Syn Wilhelma",
      clue: "Jest ojcem Reinharda i synem Wilhelma; desperacko szuka ratunku dla swojej uśpionej żony.",
      bio: "Rozgoryczony i zdesperowany rycerz z rodu Astrea, uwikłany w bolesny rodzinny konflikt między ojcem a synem."
    },

    // --- WIEDŹMY GRZECHU (7) ---
    {
      id: "satella",
      name: "Satella",
      aliases: ["Wiedźma Zazdrości", "Wiedźma"],
      gender: "Kobieta",
      race: "Półelf",
      faction: "Wiedźmy Grzechu",
      hair: "Srebrne",
      powers: ["Authority", "Magia"],
      elements: ["Yin"],
      debut: 2,
      role: "Wiedźma Zazdrości",
      clue: "400 lat temu pochłonęła połowę świata, a na Herbaciarni prosiła Subaru, by pokochał samego siebie.",
      bio: "Najbardziej przerażająca postać w historii świata Re:Zero, związana z Subaru tajemniczym, obsesyjnym uczuciem."
    },
    {
      id: "echidna",
      name: "Echidna",
      aliases: ["Dona", "Wiedźma Chciwości"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Wiedźmy Grzechu",
      hair: "Białe",
      powers: ["Authority", "Magia"],
      elements: ALL_SIX_ELEMENTS,
      debut: 2,
      role: "Wiedźma Chciwości · Twórczyni Zamku Snów",
      clue: "Częstowała Subaru herbatą ze swoich płynów ustrojowych i stworzyła Beatrice oraz Księgę Mądrości.",
      bio: "Kierowana bezgranicznym głodem wiedzy Wiedźma w czarnej sukni, która zapraszała Subaru na Herbaciarnię w Zamku Snów."
    },
    {
      id: "minerva",
      name: "Minerva",
      aliases: ["Wiedźma Gniewu"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Wiedźmy Grzechu",
      hair: "Blond",
      powers: ["Authority", "Walka / Broń"],
      elements: ["Brak"],
      debut: 2,
      role: "Wiedźma Gniewu",
      clue: "Leczy cudze rany potężnymi ciosami pięści, ale wywołuje tym katastrofy w innych miejscach świata.",
      bio: "Impulsywna, lecz pełna współczucia Wiedźma, która nie mogła znieść widoku niczyjego bólu i cierpienia."
    },
    {
      id: "carmilla",
      name: "Carmilla",
      aliases: ["Wiedźma Pożądania", "Beztwarzowa Panna Młoda"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Wiedźmy Grzechu",
      hair: "Różowe",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 2,
      role: "Wiedźma Pożądania",
      clue: "Jej moc sprawia, że obserwator widzi ukochaną osobę i w zachwycie zapomina nawet o oddychaniu.",
      bio: "Nieśmiała i jąkająca się Wiedźma o przerażającej aurze „Beztwarzowej Panny Młodej”, która przybrała przed Subaru postać Rem."
    },
    {
      id: "daphne",
      name: "Daphne",
      aliases: ["Wiedźma Obżarstwa"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Wiedźmy Grzechu",
      hair: "Szare",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 2,
      role: "Wiedźma Obżarstwa · Twórczyni Mabeastów",
      clue: "Pojawia się przykuta do trumny z zasłoniętymi oczami i stworzyła Trzy Wielkie Mabeasty.",
      bio: "Wiedźma opętana pokrętną ideą walki z głodem — autorka Białego Wieloryba, Wielkiego Królika oraz Czarnego Węża."
    },
    {
      id: "typhon",
      name: "Typhon",
      aliases: ["Wiedźma Pychy"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Wiedźmy Grzechu",
      hair: "Zielone",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 2,
      role: "Wiedźma Pychy",
      clue: "Wygląda jak niewinne dziecko, a jednym dotykiem kruszy ciało każdego, kto czuje w sobie winę.",
      bio: "Dziecięco okrutna sędzia grzeszników, która przed wiekami utonęła w wodnej pułapce, a jej dusza przetrwała w Zamku Snów."
    },
    {
      id: "sekhmet",
      name: "Sekhmet",
      aliases: ["Wiedźma Lenistwa"],
      gender: "Kobieta",
      race: "Olbrzym",
      faction: "Wiedźmy Grzechu",
      hair: "Fioletowe",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 2,
      role: "Wiedźma Lenistwa",
      clue: "Jest zbyt zmęczona nawet na oddychanie, a mimo to w walce zmiażdżyłaby pozostałe pięć Wiedźm naraz.",
      bio: "Pochodząca z rodu olbrzymów najpotężniejsza bojowo Wiedźma poza Satellą, władająca przytłaczającymi Niewidzialnymi Rękami."
    },

    // --- KULT WIEDŹMY (7) ---
    {
      id: "pandora",
      name: "Pandora",
      aliases: ["Wiedźma Próżności"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Kult Wiedźmy",
      hair: "Białe",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 2,
      role: "Wiedźma Próżności",
      clue: "Chodzi boso w białej sukni i potrafi dosłownie przepisywać rzeczywistość jednym zdaniem.",
      bio: "Zimna, uprzejma i przerażająca manipulatorka, która przed stu laty doprowadziła do tragedii w Lesie Elior i obłędu Geuse’a."
    },
    {
      id: "petelgeuse",
      name: "Petelgeuse Romanee-Conti",
      aliases: ["Petelgeuse", "Betelgeuse", "Geuse", "Lenistwo"],
      gender: "Mężczyzna",
      race: "Duch",
      faction: "Kult Wiedźmy",
      hair: "Zielone",
      powers: ["Authority", "Magia"],
      elements: ["Ziemia"],
      debut: 1,
      role: "Arcybiskup Lenistwa",
      clue: "Wykrzykuje „Mój mózg drży!”, gryzie własne palce i walczy Niewidzialną Ręką.",
      bio: "Niegdyś szlachetny duch broniący Lasu Elior, który po przyjęciu Czynnika Lenistwa popadł w maniakalne szaleństwo."
    },
    {
      id: "regulus",
      name: "Regulus Corneas",
      aliases: ["Regulus", "Chciwość", "Mały Król"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Kult Wiedźmy",
      hair: "Białe",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 2,
      role: "Arcybiskup Chciwości",
      clue: "Nieustannie peroruje o naruszaniu „swoich praw” i utrzymuje harem uwięzionych żon.",
      bio: "Obłudny tyran władający Sercem Lwa — mocą zatrzymującą czas jego ciała i czyniącą go pozornie niezniszczalnym."
    },
    {
      id: "sirius",
      name: "Sirius Romanee-Conti",
      aliases: ["Sirius", "Gniew"],
      gender: "Kobieta",
      race: "Nieznana",
      faction: "Kult Wiedźmy",
      hair: "Srebrne",
      powers: ["Authority", "Magia"],
      elements: ["Ogień"],
      debut: 3,
      role: "Arcybiskupka Gniewu",
      clue: "Jest owinięta bandażami, walczy płonącymi łańcuchami i dzieli ból oraz emocje z całym tłumem.",
      bio: "Fanatyczna Arcybiskupka podająca się za żonę Petelgeuse, której Authority Gniewu zamieniła plac Priestelli w koszmar."
    },
    {
      id: "capella",
      name: "Capella Emerada Lugunica",
      aliases: ["Capella", "Pożądanie"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Kult Wiedźmy",
      hair: "Blond",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 3,
      role: "Arcybiskupka Pożądania",
      clue: "Zmienia własny kształt nawet w czarnego smoka, a ofiary mutuje w muchy i potwory.",
      bio: "Okrutna i sadystyczna Arcybiskupka zakażająca wrogów przeklętą smoczą krwią i kpiąca z ludzkich wyobrażeń o miłości."
    },
    {
      id: "ley",
      name: "Ley Batenkaitos",
      aliases: ["Ley", "Lye", "Obżarstwo", "Smakosz"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Kult Wiedźmy",
      hair: "Brązowe",
      powers: ["Authority", "Walka / Broń"],
      elements: ["Brak"],
      debut: 2,
      role: "Arcybiskup Obżarstwa · Smakosz",
      clue: "Pożarł imię i wspomnienia Rem oraz wspomnienia Crusch, traktując ludzkie życia jak wykwintne dania.",
      bio: "Jeden z rodzeństwa Obżarstwa, zwinny wojownik przejmujący techniki i wspomnienia swoich ofiar."
    },
    {
      id: "louis",
      name: "Louis Arneb",
      aliases: ["Louis", "Rui", "Obżarstwo"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Kult Wiedźmy",
      hair: "Blond",
      powers: ["Authority"],
      elements: ["Brak"],
      debut: 4,
      role: "Arcybiskupka Obżarstwa · Mieszkanka Korytarza",
      clue: "Rezyduje w białym Korytarzu Wspomnień i załamała się po osobistym doświadczeniu RBD.",
      bio: "Najmłodsza z rodzeństwa Obżarstwa, pozbawiona własnego ciała i zafascynowana życiem Natsuki Subaru."
    },

    // --- INNI (8) ---
    {
      id: "elsa",
      name: "Elsa Granhiert",
      aliases: ["Elsa", "Łowczyni Wnętrzności", "Bowel Hunter"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Inni",
      hair: "Czarne",
      powers: ["Walka / Broń"],
      elements: ["Brak"],
      debut: 1,
      role: "Łowczyni Wnętrzności · Zabójczyni z Gusteko",
      clue: "Pierwsza zabójczyni, z którą starł się Subaru; walczy zakrzywionymi nożami kukri.",
      bio: "Zabójczyni o nadludzkiej regeneracji i makabrycznej obsesji na punkcie wnętrzności, powracająca również w 2. sezonie."
    },
    {
      id: "fortuna",
      name: "Fortuna",
      aliases: ["Ciotka Emilii", "Matka"],
      gender: "Kobieta",
      race: "Elf",
      faction: "Inni",
      hair: "Srebrne",
      powers: ["Magia"],
      elements: ["Ogień"],
      debut: 2,
      role: "Opiekunka Emilii w Lesie Elior",
      clue: "Była siostrą ojca Emilii i oddała życie, broniąc jej przed Pandorą w Lesie Elior.",
      bio: "Kochająca ciotka Emilii i ukochana dawnego Geuse’a, której tragiczna śmierć doprowadziła do zamrożenia całego Lasu Elior."
    },
    {
      id: "theresia",
      name: "Theresia van Astrea",
      aliases: ["Theresia", "Poprzednia Święta Miecza"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Inni",
      hair: "Czerwone",
      powers: ["Błogosławieństwo", "Walka / Broń"],
      elements: ["Brak"],
      debut: 1,
      role: "Poprzednia Święta Miecza · Żona Wilhelma",
      clue: "Kochała kwiaty, nienawidziła zabijania i zginęła podczas wyprawy na Białego Wieloryba.",
      bio: "Babcia Reinharda i ukochana żona Wilhelma — dzierżyła Błogosławieństwo Świętego Miecza oraz Boga Śmierci."
    },
    {
      id: "liliana",
      name: "Liliana Masquerade",
      aliases: ["Liliana", "Pieśniarka", "Bardka"],
      gender: "Kobieta",
      race: "Człowiek",
      faction: "Inni",
      hair: "Blond",
      powers: ["Błogosławieństwo"],
      elements: ["Brak"],
      debut: 3,
      role: "Słynna pieśniarka z Priestelli",
      clue: "Gra na ryulirze, a jej Błogosławieństwo Telepatii rozbiło mentalną kontrolę Sirius nad tłumem.",
      bio: "Ekscentryczna, gadułowata bardka pod opieką Kiritaki Muse, której śpiew ocalił mieszkańców Priestelli przed Gniewem."
    },
    {
      id: "shaula",
      name: "Shaula",
      aliases: ["Strażniczka Wieży", "Skorpion"],
      gender: "Kobieta",
      race: "Mabeast",
      faction: "Inni",
      hair: "Brązowe",
      powers: ["Magia", "Walka / Broń"],
      elements: ["Yang"],
      debut: 4,
      role: "Strażniczka Wieży Obserwacyjnej Plejad",
      clue: "Nazywa Subaru „Mistrzem”, strzela ze szczytu Wieży i zmienia się w Karmazynowego Skorpiona.",
      bio: "Stworzona 400 lat temu przez Mędrca Flügela wierna strażniczka Wieży Plejad, czekająca stulecia na powrót swojego pana."
    },
    {
      id: "reid",
      name: "Reid Astrea",
      aliases: ["Reid", "Pierwszy Święty Miecza"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Inni",
      hair: "Czerwone",
      powers: ["Walka / Broń"],
      elements: ["Brak"],
      debut: 4,
      role: "Pierwszy Święty Miecza · Strażnik Drugiej Próby",
      clue: "Nosi przepaskę na oku, jest wulgarnie arogancki i potrafi ciąć zaklęcia drewnianymi pałeczkami.",
      bio: "Legendarny założyciel rodu Astrea sprzed 400 lat, który wraz z Flügelem i Volcanicą zapieczętował Satellę."
    },
    {
      id: "patrasche",
      name: "Patrasche",
      aliases: ["Patrasche", "Smok Ziemny", "Diana"],
      gender: "Kobieta",
      race: "Smok Ziemny",
      faction: "Obóz Emilii",
      hair: "Czarne",
      powers: ["Błogosławieństwo"],
      elements: ["Brak"],
      debut: 1,
      role: "Wierna smoczyca ziemna Subaru",
      clue: "Należy do dumnej rasy Diana, została podarowana Subaru przez Crusch i wielokrotnie ratowała mu życie.",
      bio: "Niezwykle inteligentna i bezgranicznie oddana czarna smoczyca ziemna nazwana na cześć bohatera „Psa z Flandrii”."
    },
    {
      id: "kenichi",
      name: "Kenichi Natsuki",
      aliases: ["Kenichi", "Ojciec Subaru", "Tata Subaru"],
      gender: "Mężczyzna",
      race: "Człowiek",
      faction: "Inni",
      hair: "Czarne",
      powers: ["Brak"],
      elements: ["Brak"],
      debut: 2,
      role: "Ojciec Subaru z Japonii",
      clue: "Uwielbia głośne wygłupy, zapasy z synem i pożegnał się z nim w odcinku „Parent and Child”.",
      bio: "Ciepły, charyzmatyczny ojciec Subaru ze świata realnego, którego szczera rozmowa pomogła synowi zdać Pierwszą Próbę."
    }
  ];

  // =========================================================================
  // STAN GRY I STATYSTYKI
  // =========================================================================
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // ignoruj
    }
  }

  let stats = loadJson(STORAGE_KEYS.stats, {
    wins: 0,
    totalWinTries: 0,
    streak: 0,
    bestStreak: 0,
    bestTries: 0
  });

  let selectedScope = 2;
  try {
    const savedScope = parseInt(localStorage.getItem(STORAGE_KEYS.scope), 10);
    if (savedScope >= 1 && savedScope <= 4) selectedScope = savedScope;
  } catch (_) {
    // domyślnie S1–S2
  }

  let recentTargetIds = [];
  let round = null;
  let dropdownItems = [];
  let activeDropdownIdx = -1;
  let isRosterOpen = false;
  let isExportingPng = false;
  let toastTimeout = null;

  // =========================================================================
  // CACHE ELEMENTÓW DOM
  // =========================================================================
  const el = {
    statWins: document.getElementById("stat-wins"),
    statAvgTries: document.getElementById("stat-avg-tries"),
    statStreak: document.getElementById("stat-streak"),
    statBestStreak: document.getElementById("stat-best-streak"),
    statBestTries: document.getElementById("stat-best-tries"),
    statPoolBadge: document.getElementById("stat-pool-badge"),

    scopeGroup: document.getElementById("scope-group"),
    btnToggleRoster: document.getElementById("btn-toggle-roster"),
    btnGiveUp: document.getElementById("btn-give-up"),
    btnNewRound: document.getElementById("btn-new-round"),

    searchWrap: document.getElementById("dle-search-wrap"),
    searchInput: document.getElementById("dle-search-input"),
    btnSubmitGuess: document.getElementById("btn-submit-guess"),
    suggestions: document.getElementById("dle-suggestions"),
    tryCounter: document.getElementById("dle-try-counter"),
    remainingMeta: document.getElementById("dle-remaining-meta"),

    rosterDrawer: document.getElementById("dle-roster-drawer"),
    rosterCount: document.getElementById("dle-roster-count"),
    rosterGrid: document.getElementById("dle-roster-grid"),

    outcome: document.getElementById("dle-outcome"),
    outcomeAvatar: document.getElementById("outcome-avatar"),
    outcomeVerdict: document.getElementById("outcome-verdict"),
    outcomeTries: document.getElementById("outcome-tries"),
    outcomeRecord: document.getElementById("outcome-record"),
    outcomeName: document.getElementById("outcome-name"),
    outcomeRole: document.getElementById("outcome-role"),
    outcomeBio: document.getElementById("outcome-bio"),
    btnOutcomeNext: document.getElementById("btn-outcome-next"),
    btnCopyGrid: document.getElementById("btn-copy-grid"),
    btnExportPng: document.getElementById("btn-export-dle-png"),

    boardStatus: document.getElementById("dle-board-status"),
    rowsContainer: document.getElementById("dle-rows"),
    emptyState: document.getElementById("dle-empty-state"),

    audioBar: document.getElementById("audio-bar"),
    audioToggle: document.getElementById("audio-toggle"),
    audioTrackBtn: document.getElementById("audio-track-btn"),
    audioTrackName: document.getElementById("audio-track-name"),
    audioTrackIdx: document.getElementById("audio-track-idx"),
    audioNext: document.getElementById("audio-next"),
    audioVolume: document.getElementById("audio-volume"),
    audioProgressTrack: document.getElementById("audio-progress-track"),
    audioProgressFill: document.getElementById("audio-progress-fill"),
    audioProgressThumb: document.getElementById("audio-progress-thumb"),
    audioProgressTooltip: document.getElementById("audio-progress-tooltip"),
    bgAudio: document.getElementById("bg-audio"),
    toast: document.getElementById("toast")
  };

  function setText(node, text) {
    if (node) node.textContent = text;
  }

  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add("is-visible");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.toast.classList.remove("is-visible"), 2800);
  }

  function encodeAssetPath(path) {
    return path.split("/").map(encodeURIComponent).join("/");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ł/g, "l")
      .trim();
  }

  function charImgSrc(id) {
    return `assets/img/chars/${encodeURIComponent(id)}.jpg`;
  }

  function getScopeLabel(scope) {
    if (scope === 1) return "Tylko S1";
    if (scope === 2) return "S1–S2";
    if (scope === 3) return "S1–S3";
    return "Całość S1–S4";
  }

  function getActivePool() {
    return CHARACTERS.filter((c) => c.debut <= selectedScope);
  }

  function formatTriesLabel(n) {
    if (n === 1) return "1 próba";
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} próby`;
    return `${n} prób`;
  }

  function formatElementsDisplay(arr) {
    if (arr.length >= 6) return "Wszystkie (6)";
    return arr.join(", ");
  }

  function formatPowersDisplay(arr) {
    return arr.join(", ");
  }

  // =========================================================================
  // LOGIKA PORÓWNAŃ CECH (GREEN / YELLOW / RED / ARROWS)
  // =========================================================================
  function compareScalar(guessVal, targetVal) {
    return guessVal === targetVal ? "exact" : "wrong";
  }

  function compareMultiSet(guessArr, targetArr) {
    const gSet = new Set(guessArr);
    const tSet = new Set(targetArr);
    let matches = 0;
    gSet.forEach((v) => {
      if (tSet.has(v)) matches += 1;
    });
    if (matches === gSet.size && matches === tSet.size) return "exact";
    if (matches > 0) return "partial";
    return "wrong";
  }

  function compareDebut(guessSeason, targetSeason) {
    if (guessSeason === targetSeason) return { state: "exact", dir: "equal" };
    return {
      state: "wrong",
      dir: targetSeason > guessSeason ? "up" : "down"
    };
  }

  function evaluateGuess(guessChar, targetChar) {
    const debutCmp = compareDebut(guessChar.debut, targetChar.debut);
    return {
      char: guessChar,
      isWinner: guessChar.id === targetChar.id,
      cells: [
        { key: "gender", text: guessChar.gender, state: compareScalar(guessChar.gender, targetChar.gender) },
        { key: "race", text: guessChar.race, state: compareScalar(guessChar.race, targetChar.race) },
        { key: "faction", text: guessChar.faction, state: compareScalar(guessChar.faction, targetChar.faction) },
        { key: "hair", text: guessChar.hair, state: compareScalar(guessChar.hair, targetChar.hair) },
        { key: "powers", text: formatPowersDisplay(guessChar.powers), state: compareMultiSet(guessChar.powers, targetChar.powers) },
        { key: "elements", text: formatElementsDisplay(guessChar.elements), state: compareMultiSet(guessChar.elements, targetChar.elements) },
        { key: "debut", text: `S${guessChar.debut}`, state: debutCmp.state, dir: debutCmp.dir }
      ]
    };
  }

  // =========================================================================
  // STATYSTYKI I RUNDY (LOSOWANIE BEZ LIMITU)
  // =========================================================================
  function renderStats() {
    setText(el.statWins, String(stats.wins));
    if (stats.wins > 0) {
      const avg = (stats.totalWinTries / stats.wins).toFixed(1).replace(".", ",");
      setText(el.statAvgTries, `Średnia prób: ${avg}`);
    } else {
      setText(el.statAvgTries, "Średnia prób: —");
    }
    setText(el.statStreak, String(stats.streak));
    setText(el.statBestStreak, String(stats.bestStreak));
    setText(el.statBestTries, stats.bestTries > 0 ? formatTriesLabel(stats.bestTries) : "—");
    setText(el.statPoolBadge, `Pula: ${getActivePool().length} postaci (${getScopeLabel(selectedScope)})`);
  }

  function pickRandomTarget(pool) {
    const maxRecent = Math.min(6, Math.max(1, pool.length - 1));
    let candidates = pool.filter((c) => !recentTargetIds.includes(c.id));
    if (candidates.length === 0) candidates = pool;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    recentTargetIds.push(picked.id);
    if (recentTargetIds.length > maxRecent) {
      recentTargetIds = recentTargetIds.slice(-maxRecent);
    }
    return picked;
  }

  function startNewRound(announceToast) {
    const pool = getActivePool();
    const target = pickRandomTarget(pool);

    round = {
      scope: selectedScope,
      pool,
      target,
      guesses: [],
      guessedIds: new Set(),
      finished: false,
      won: false,
      surrendered: false,
      isNewRecord: false
    };

    el.outcome.hidden = true;
    el.outcome.classList.remove("is-surrender");
    el.rowsContainer.innerHTML = "";
    el.emptyState.hidden = false;

    el.searchInput.value = "";
    el.searchInput.disabled = false;
    el.btnSubmitGuess.disabled = false;
    el.btnGiveUp.disabled = false;
    hideSuggestions();

    updateRoundMeta();
    renderRosterGrid();
    renderStats();
    setText(el.boardStatus, `Wylosowano nową postać (${getScopeLabel(selectedScope)}) — wpisz pierwszy strzał!`);

    if (announceToast) {
      showToast(`Wylosowano nową postać z puli ${getScopeLabel(selectedScope)} (${pool.length} postaci)!`);
    }
  }

  function updateRoundMeta() {
    if (!round) return;
    const tries = round.guesses.length;
    const left = Math.max(0, round.pool.length - round.guessedIds.size);
    setText(el.tryCounter, round.finished ? (round.won ? `TRAFIONO · ${tries}` : `KONIEC · ${tries}`) : `PRÓBA #${tries}`);
    setText(el.remainingMeta, `Pozostało ${left} z ${round.pool.length} postaci`);
  }

  // =========================================================================
  // WYSZUKIWARKA AUTOCOMPLETE I LISTA POSTACI
  // =========================================================================
  function getAvailableCharacters(query) {
    if (!round) return [];
    const norm = normalizeText(query);
    const available = round.pool.filter((c) => !round.guessedIds.has(c.id));
    if (!norm) return available;

    const scored = [];
    available.forEach((c) => {
      const nName = normalizeText(c.name);
      const nAliases = (c.aliases || []).map(normalizeText);
      let score = 0;
      if (nName.startsWith(norm)) score = 100;
      else if (nName.split(/\s+/).some((w) => w.startsWith(norm))) score = 85;
      else if (nAliases.some((a) => a.startsWith(norm))) score = 75;
      else if (nName.includes(norm)) score = 60;
      else if (nAliases.some((a) => a.includes(norm))) score = 50;

      if (score > 0) scored.push({ char: c, score });
    });

    scored.sort((a, b) => b.score - a.score || a.char.name.localeCompare(b.char.name, "pl"));
    return scored.map((s) => s.char);
  }

  function hideSuggestions() {
    dropdownItems = [];
    activeDropdownIdx = -1;
    el.suggestions.hidden = true;
    el.suggestions.innerHTML = "";
    el.searchInput.setAttribute("aria-expanded", "false");
  }

  function renderSuggestions(query) {
    if (!round || round.finished) {
      hideSuggestions();
      return;
    }
    const matches = getAvailableCharacters(query);
    dropdownItems = matches.slice(0, 10);
    activeDropdownIdx = dropdownItems.length > 0 ? 0 : -1;

    el.suggestions.innerHTML = "";
    if (dropdownItems.length === 0) {
      const empty = document.createElement("div");
      empty.className = "dle-suggestion-empty";
      empty.textContent = "Brak pasujących, nieodgadniętych postaci w tej puli.";
      el.suggestions.appendChild(empty);
    } else {
      dropdownItems.forEach((c, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `dle-suggestion-item${idx === activeDropdownIdx ? " is-active" : ""}`;
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(idx === activeDropdownIdx));

        const img = document.createElement("img");
        img.className = "dle-suggestion-avatar";
        img.src = charImgSrc(c.id);
        img.alt = c.name;
        img.width = 38;
        img.height = 38;
        img.loading = "lazy";
        img.decoding = "async";

        const info = document.createElement("span");
        info.className = "dle-suggestion-info";
        const nameSpan = document.createElement("span");
        nameSpan.className = "dle-suggestion-name";
        nameSpan.textContent = c.name;
        const subSpan = document.createElement("span");
        subSpan.className = "dle-suggestion-alias";
        subSpan.textContent = (c.aliases && c.aliases.length > 0) ? c.aliases.slice(0, 2).join(" · ") : "Re:Zero";
        info.appendChild(nameSpan);
        info.appendChild(subSpan);

        btn.appendChild(img);
        btn.appendChild(info);

        btn.addEventListener("mousedown", (evt) => {
          evt.preventDefault();
          submitGuess(c);
        });
        el.suggestions.appendChild(btn);
      });
    }

    el.suggestions.hidden = false;
    el.searchInput.setAttribute("aria-expanded", "true");
  }

  function highlightDropdown(idx) {
    if (dropdownItems.length === 0) return;
    activeDropdownIdx = ((idx % dropdownItems.length) + dropdownItems.length) % dropdownItems.length;
    el.suggestions.querySelectorAll(".dle-suggestion-item").forEach((node, i) => {
      const isAct = i === activeDropdownIdx;
      node.classList.toggle("is-active", isAct);
      node.setAttribute("aria-selected", String(isAct));
      if (isAct) node.scrollIntoView({ block: "nearest" });
    });
  }

  function renderRosterGrid() {
    if (!round) return;
    const remaining = round.pool
      .filter((c) => !round.guessedIds.has(c.id))
      .sort((a, b) => a.name.localeCompare(b.name, "pl"));

    setText(el.rosterCount, `${remaining.length} dostępnych`);
    el.rosterGrid.innerHTML = "";
    const frag = document.createDocumentFragment();
    remaining.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dle-roster-card";
      btn.disabled = round.finished;
      btn.title = `Zgadnij: ${c.name}`;

      const img = document.createElement("img");
      img.src = charImgSrc(c.id);
      img.alt = c.name;
      img.width = 48;
      img.height = 48;
      img.loading = "lazy";
      img.decoding = "async";

      const label = document.createElement("span");
      label.textContent = c.name;

      btn.appendChild(img);
      btn.appendChild(label);
      btn.addEventListener("click", () => submitGuess(c));
      frag.appendChild(btn);
    });
    el.rosterGrid.appendChild(frag);
  }

  function toggleRoster(forceState) {
    isRosterOpen = typeof forceState === "boolean" ? forceState : !isRosterOpen;
    el.rosterDrawer.hidden = !isRosterOpen;
    el.btnToggleRoster.classList.toggle("is-active", isRosterOpen);
    el.btnToggleRoster.setAttribute("aria-expanded", String(isRosterOpen));
    setText(el.btnToggleRoster, isRosterOpen ? "Ukryj listę" : "Lista postaci");
  }

  // =========================================================================
  // RENDEROWANIE WIERSZA TABELI I OBSŁUGA STRZAŁU
  // =========================================================================
  function createGuessRowElement(evalObj, animate) {
    const row = document.createElement("div");
    row.className = `dle-row${evalObj.isWinner ? " is-winner" : ""}`;
    row.setAttribute("role", "listitem");

    const charCell = document.createElement("div");
    charCell.className = "dle-char-cell";

    const img = document.createElement("img");
    img.className = "dle-char-thumb";
    img.src = charImgSrc(evalObj.char.id);
    img.alt = evalObj.char.name;
    img.width = 52;
    img.height = 52;
    img.decoding = "async";

    const nameEl = document.createElement("span");
    nameEl.className = "dle-char-label";
    nameEl.textContent = evalObj.char.name;

    charCell.appendChild(img);
    charCell.appendChild(nameEl);
    row.appendChild(charCell);

    evalObj.cells.forEach((cell, idx) => {
      const box = document.createElement("div");
      box.className = `dle-cell is-${cell.state}${animate ? " is-animated" : ""}`;
      if (animate) {
        box.style.animationDelay = `${idx * 65}ms`;
      }

      if (cell.key === "debut") {
        const main = document.createElement("span");
        main.className = "dle-cell-arrow";
        const arrow = cell.dir === "up" ? "↑" : cell.dir === "down" ? "↓" : "✓";
        main.textContent = `${cell.text} ${arrow}`;
        box.appendChild(main);

        if (cell.dir !== "equal") {
          const sub = document.createElement("span");
          sub.className = "dle-cell-arrow-sub";
          sub.textContent = cell.dir === "up" ? "Później" : "Wcześniej";
          box.appendChild(sub);
        }
      } else {
        box.textContent = cell.text;
      }

      row.appendChild(box);
    });

    return row;
  }

  function submitGuess(character) {
    if (!round || round.finished || !character) return;
    if (round.guessedIds.has(character.id)) {
      showToast("Ta postać została już sprawdzona w tej rundzie.");
      return;
    }

    const evaluation = evaluateGuess(character, round.target);
    round.guesses.push(evaluation);
    round.guessedIds.add(character.id);

    el.emptyState.hidden = true;
    const rowEl = createGuessRowElement(evaluation, true);
    el.rowsContainer.prepend(rowEl);

    el.searchInput.value = "";
    hideSuggestions();
    updateRoundMeta();
    renderRosterGrid();

    if (evaluation.isWinner) {
      finishRound(true);
    } else {
      setText(el.boardStatus, `Sprawdzono: ${character.name} · Próba #${round.guesses.length}`);
      el.searchInput.focus();
    }
  }

  function handleManualSubmit() {
    if (!round || round.finished) return;
    const q = el.searchInput.value.trim();
    if (!q) {
      renderSuggestions("");
      el.searchInput.focus();
      return;
    }
    if (dropdownItems.length > 0 && activeDropdownIdx >= 0 && dropdownItems[activeDropdownIdx]) {
      submitGuess(dropdownItems[activeDropdownIdx]);
      return;
    }
    const matches = getAvailableCharacters(q);
    if (matches.length > 0) {
      submitGuess(matches[0]);
    } else {
      showToast("Nie znaleziono pasującej postaci w aktywnym zakresie sezonów.");
    }
  }

  function surrenderRound() {
    if (!round || round.finished) return;
    // Pokaż docelową postać także w tabeli, żeby gracz widział jej pełne cechy
    const revealEval = evaluateGuess(round.target, round.target);
    el.emptyState.hidden = true;
    el.rowsContainer.prepend(createGuessRowElement(revealEval, true));
    finishRound(false);
  }

  function finishRound(won) {
    if (!round || round.finished) return;
    round.finished = true;
    round.won = won;
    round.surrendered = !won;

    el.searchInput.disabled = true;
    el.btnSubmitGuess.disabled = true;
    el.btnGiveUp.disabled = true;
    hideSuggestions();
    toggleRoster(false);

    const tries = round.guesses.length;
    let isNewRecord = false;
    if (won) {
      stats.wins += 1;
      stats.totalWinTries += tries;
      stats.streak += 1;
      if (stats.streak > stats.bestStreak) {
        stats.bestStreak = stats.streak;
        isNewRecord = true;
      }
      if (stats.bestTries === 0 || tries < stats.bestTries) {
        stats.bestTries = tries;
        isNewRecord = true;
      }
    } else {
      stats.streak = 0;
    }
    round.isNewRecord = isNewRecord;
    saveJson(STORAGE_KEYS.stats, stats);

    renderStats();
    updateRoundMeta();
    renderRosterGrid();

    const t = round.target;
    el.outcome.classList.toggle("is-surrender", !won);
    el.outcomeAvatar.src = charImgSrc(t.id);
    el.outcomeAvatar.alt = t.name;
    setText(el.outcomeVerdict, won ? "ODGADNIĘTO!" : "KONIEC RUNDY · ODKRYTO POSTAĆ");
    setText(
      el.outcomeTries,
      won ? `${formatTriesLabel(tries).toUpperCase()} · SERIA ×${stats.streak}` : `PO ${formatTriesLabel(tries).toUpperCase()}`
    );
    el.outcomeRecord.hidden = !(won && isNewRecord);
    setText(el.outcomeName, t.name);
    setText(el.outcomeRole, `${t.role} · ${t.faction} · Debiut S${t.debut}`);
    setText(el.outcomeBio, t.bio);
    el.outcome.hidden = false;

    setText(
      el.boardStatus,
      won
        ? `Trafiono ${t.name} w ${formatTriesLabel(tries)}!`
        : `Ukrytą postacią był(a): ${t.name}. Kliknij „Nowa postać”, aby zagrać dalej.`
    );

    el.outcome.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // =========================================================================
  // KOPIOWANIE SIATKI EMOJI & EKSPORT KARTY WYNIKU DO PNG (1200x630)
  // =========================================================================
  function buildEmojiShareText() {
    if (!round) return "";
    const statusHead = round.won
      ? `Re:DLE · ${formatTriesLabel(round.guesses.length)} · ${getScopeLabel(round.scope)}`
      : `Re:DLE · Poddano po ${formatTriesLabel(round.guesses.length)} · ${getScopeLabel(round.scope)}`;
    const gridLines = round.guesses.map((g) =>
      g.cells
        .map((c) => {
          if (c.key === "debut" && c.dir === "up") return "⬆️";
          if (c.key === "debut" && c.dir === "down") return "⬇️";
          if (c.state === "exact") return "🟩";
          if (c.state === "partial") return "🟨";
          return "🟥";
        })
        .join("")
    );
    return `${statusHead}\n${gridLines.join("\n")}\nhttps://niekapi.github.io/Re-DLE/`;
  }

  function copyShareGrid() {
    if (!round || round.guesses.length === 0) {
      showToast("Najpierw wykonaj przynajmniej jedną próbę.");
      return;
    }
    const text = buildEmojiShareText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Skopiowano siatkę wyniku do schowka!"),
        () => showToast("Nie udało się skopiować automatycznie.")
      );
    } else {
      showToast("Przeglądarka nie obsługuje kopiowania do schowka.");
    }
  }

  function loadImageSafe(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function exportDleResultPng() {
    if (!round || !round.finished || isExportingPng) return;
    isExportingPng = true;
    showToast("Generowanie karty wyniku PNG...");

    try {
      const W = 1200;
      const H = 630;
      const PAD = 52;
      const [logoImg, avatarImg] = await Promise.all([
        loadImageSafe("assets/img/logo-dle.png"),
        loadImageSafe(charImgSrc(round.target.id))
      ]);

      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#0c0d18");
      bg.addColorStop(1, "#06060a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const glow = ctx.createRadialGradient(W - 210, 170, 20, W - 210, 170, 440);
      glow.addColorStop(0, round.won ? "rgba(87, 196, 142, 0.22)" : "rgba(224, 36, 60, 0.2)");
      glow.addColorStop(1, "rgba(135, 124, 232, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = round.won ? "#57c48e" : "#e0243c";
      ctx.fillRect(0, 0, W, 4);
      ctx.strokeStyle = "rgba(247, 248, 252, 0.18)";
      ctx.lineWidth = 1;
      ctx.strokeRect(20.5, 20.5, W - 41, H - 41);

      if (logoImg) {
        const lh = 56;
        const lw = Math.round(lh * (logoImg.naturalWidth / logoImg.naturalHeight));
        ctx.drawImage(logoImg, PAD, PAD - 4, lw, lh);
      } else {
        ctx.fillStyle = "#f7f8fc";
        ctx.font = '700 40px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("Re:DLE", PAD, PAD + 40);
      }

      const dateStr = new Date().toLocaleDateString("pl-PL");
      ctx.textAlign = "right";
      ctx.fillStyle = "#b4b9cc";
      ctx.font = '600 14px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`RE:DLE · PULA ${getScopeLabel(round.scope).toUpperCase()}`, W - PAD, PAD + 18);
      ctx.fillStyle = "#797f96";
      ctx.font = '600 13px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`TRYB BEZ LIMITU · ${dateStr}`, W - PAD, PAD + 40);
      ctx.textAlign = "left";

      // Portrait + Character info
      const avX = PAD;
      const avY = 162;
      const avSize = 156;
      if (avatarImg) {
        ctx.drawImage(avatarImg, avX, avY, avSize, avSize);
      } else {
        ctx.fillStyle = "#141622";
        ctx.fillRect(avX, avY, avSize, avSize);
      }
      ctx.strokeStyle = round.won ? "#57c48e" : "#e0243c";
      ctx.lineWidth = 2;
      ctx.strokeRect(avX, avY, avSize, avSize);

      const infoX = avX + avSize + 28;
      ctx.fillStyle = round.won ? "#57c48e" : "#ff8f9d";
      ctx.font = '700 13px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(round.won ? "ODGADNIĘTA POSTAĆ" : "UKRYTA POSTAĆ (PODDANO)", infoX, avY + 24);

      ctx.fillStyle = "#f7f8fc";
      ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(round.target.name, infoX, avY + 84, 520);

      ctx.fillStyle = "#b4b9cc";
      ctx.font = '500 18px "Inter", "Segoe UI", sans-serif';
      ctx.fillText(`${round.target.role}`, infoX, avY + 120, 520);

      ctx.fillStyle = "#877ce8";
      ctx.font = '600 14px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`${round.target.faction.toUpperCase()} · ${round.target.race.toUpperCase()} · S${round.target.debut}`, infoX, avY + 148);

      // Right mini-grid visualization (last up to 7 attempts)
      const shownGuesses = round.guesses.slice(-7);
      const cellS = 28;
      const cellG = 6;
      const gridW = 7 * cellS + 6 * cellG;
      const gridX = W - PAD - gridW;
      const gridY = 162;

      ctx.fillStyle = "#797f96";
      ctx.font = '600 11px "JetBrains Mono", Consolas, monospace';
      ctx.fillText("SIATKA PRÓB", gridX, gridY - 12);

      shownGuesses.forEach((g, rIdx) => {
        g.cells.forEach((c, cIdx) => {
          const cx = gridX + cIdx * (cellS + cellG);
          const cy = gridY + rIdx * (cellS + cellG);
          if (c.state === "exact") ctx.fillStyle = "#3ba870";
          else if (c.state === "partial") ctx.fillStyle = "#d99d2b";
          else ctx.fillStyle = "#c42b40";
          ctx.fillRect(cx, cy, cellS, cellS);
        });
      });

      // Bottom metrics strip
      const metrics = [
        { label: "LICZBA PRÓB", val: String(round.guesses.length) },
        { label: "AKTUALNA SERIA", val: `×${stats.streak}` },
        { label: "REKORD SERII", val: `×${stats.bestStreak}` },
        { label: "ODGADNIĘTE ŁĄCZNIE", val: String(stats.wins) }
      ];
      const mY = 420;
      const mH = 104;
      const mGap = 16;
      const mW = (W - PAD * 2 - mGap * 3) / 4;

      metrics.forEach((m, idx) => {
        const mx = PAD + idx * (mW + mGap);
        ctx.fillStyle = "rgba(9, 10, 16, 0.92)";
        ctx.fillRect(mx, mY, mW, mH);
        ctx.strokeStyle = "rgba(247, 248, 252, 0.18)";
        ctx.lineWidth = 1;
        ctx.strokeRect(mx + 0.5, mY + 0.5, mW - 1, mH - 1);

        ctx.fillStyle = "#797f96";
        ctx.font = '600 11px "JetBrains Mono", Consolas, monospace';
        ctx.fillText(m.label, mx + 18, mY + 34);

        ctx.fillStyle = "#f7f8fc";
        ctx.font = '700 30px "JetBrains Mono", Consolas, monospace';
        ctx.fillText(m.val, mx + 18, mY + 76);
      });

      ctx.fillStyle = "#6e748b";
      ctx.font = '600 13px "JetBrains Mono", Consolas, monospace';
      ctx.fillText("RE:ZERO · ZAKŁAD 2026", PAD, H - 42);
      ctx.textAlign = "right";
      ctx.fillText("Re:DLE · niekapi.github.io/Re-DLE", W - PAD, H - 42);

      try {
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `redle-${round.target.id}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast(`Pobrano kartę wyniku: redle-${round.target.id}.png`);
      } catch (_) {
        showToast("Przeglądarka blokuje zapis PNG z dysku (file://) — na GitHub Pages pobierze się normalnie!");
      }
    } finally {
      isExportingPng = false;
    }
  }

  // =========================================================================
  // WSPÓLNE KOMPONENTY: PRZEJŚCIE STRON, MENU, TŁO WIDEO, AUDIO Z PRZEWIJANIEM
  // =========================================================================
  let isPageTransitioning = false;

  function saveAudioHandoff() {
    if (!el.bgAudio) return;
    try {
      if (Number.isFinite(el.bgAudio.currentTime) && el.bgAudio.currentTime > 0.5) {
        localStorage.setItem(STORAGE_KEYS.audioTime, el.bgAudio.currentTime.toFixed(2));
        localStorage.setItem(STORAGE_KEYS.audioTs, String(Date.now()));
      }
    } catch (_) {
      // ignoruj
    }
  }

  function initPageTransition() {
    const overlay = document.getElementById("page-transition");
    if (!overlay) return;

    const clearOverlay = () => {
      isPageTransitioning = false;
      overlay.classList.remove("is-leaving", "is-entering");
      if (el.bgAudio && el.audioVolume) {
        const v = parseInt(el.audioVolume.value, 10);
        el.bgAudio.volume = (Number.isNaN(v) ? 35 : v) / 100;
      }
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        overlay.classList.remove("is-entering");
      }, 90);
    });

    window.addEventListener("pageshow", (evt) => {
      if (evt.persisted) clearOverlay();
    });
    window.addEventListener("pagehide", saveAudioHandoff);
  }

  function navigateWithTransition(href, labelText) {
    if (!href || isPageTransitioning) return;
    saveAudioHandoff();

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = document.getElementById("page-transition");
    if (!overlay || prefersReduced) {
      window.location.href = href;
      return;
    }

    isPageTransitioning = true;
    const labelEl = document.getElementById("page-transition-label");
    if (labelEl && labelText) labelEl.textContent = labelText;

    if (el.bgAudio && !el.bgAudio.paused) {
      el.bgAudio.volume = el.bgAudio.volume * 0.45;
    }

    overlay.classList.remove("is-entering");
    overlay.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.href = href;
    }, 560);
  }

  function initSideDrawer() {
    const trigger = document.getElementById("nav-trigger");
    const drawer = document.getElementById("side-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");
    const linkMain = document.getElementById("nav-link-main");
    const linkRankings = document.getElementById("nav-link-rankings");
    const linkQuiz = document.getElementById("nav-link-quiz");
    const linkCut = document.getElementById("nav-link-cut");
    const linkIf = document.getElementById("nav-link-if");
    const linkDle = document.getElementById("nav-link-dle");

    if (!trigger || !drawer || !backdrop) return;

    if (window.location.protocol !== "file:") {
      if (linkMain && SITE_LINKS.main) linkMain.href = SITE_LINKS.main;
      if (linkRankings && SITE_LINKS.rankings) linkRankings.href = SITE_LINKS.rankings;
      if (linkQuiz && SITE_LINKS.quiz) linkQuiz.href = SITE_LINKS.quiz;
      if (linkCut && SITE_LINKS.cut) linkCut.href = SITE_LINKS.cut;
      if (linkIf && SITE_LINKS.if) linkIf.href = SITE_LINKS.if;
      if (linkDle && SITE_LINKS.dle) linkDle.href = SITE_LINKS.dle;
    }

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }

    [linkMain, linkRankings, linkQuiz, linkCut, linkIf, linkDle].forEach((link) => {
      if (!link) return;
      link.addEventListener("click", (evt) => {
        if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey || evt.button !== 0) return;
        evt.preventDefault();
        setOpen(false);
        if (link.classList.contains("is-current")) return;
        navigateWithTransition(link.href, link.dataset.transitionLabel || "COUNTER");
      });
    });

    trigger.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });
  }

  function initBackgroundVideo() {
    const bgVideo = document.getElementById("bg-video");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!bgVideo || prefersReducedMotion) return;

    bgVideo.muted = true;
    bgVideo.addEventListener("playing", () => document.body.classList.add("has-bg-video"));
    bgVideo.addEventListener("error", () => document.body.classList.remove("has-bg-video"));

    function syncVideoPlayback() {
      if (!document.hidden) {
        const p = bgVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => document.body.classList.remove("has-bg-video"));
        }
      } else {
        bgVideo.pause();
      }
    }

    document.addEventListener("visibilitychange", syncVideoPlayback);
    syncVideoPlayback();
  }

  function initAudioPlayer() {
    if (!el.audioBar || PLAYLIST.length === 0) return;

    const audio = el.bgAudio || new Audio();
    audio.preload = "metadata";

    let trackIndex = 0;
    let userPaused = false;
    let unlockArmed = false;
    let isScrubbing = false;
    let scrubRatio = 0;
    let pendingSeekRatio = null;
    let pendingResumeSec = null;

    try {
      const savedIdx = parseInt(localStorage.getItem(STORAGE_KEYS.audioTrack), 10);
      if (!Number.isNaN(savedIdx) && savedIdx >= 0 && savedIdx < PLAYLIST.length) {
        trackIndex = savedIdx;
      }
      const savedVol = parseInt(localStorage.getItem(STORAGE_KEYS.audioVol), 10);
      if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 100) {
        el.audioVolume.value = String(savedVol);
      }
      userPaused = localStorage.getItem(STORAGE_KEYS.audioPaused) === "1";

      const savedTs = parseInt(localStorage.getItem(STORAGE_KEYS.audioTs), 10);
      const savedTime = parseFloat(localStorage.getItem(STORAGE_KEYS.audioTime));
      if (!Number.isNaN(savedTs) && Date.now() - savedTs < 10000 && Number.isFinite(savedTime) && savedTime > 0.5) {
        pendingResumeSec = savedTime;
      }
      localStorage.removeItem(STORAGE_KEYS.audioTs);
    } catch (_) {
      // ignoruj
    }

    function formatAudioTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const total = Math.floor(sec);
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    }

    const initVol = parseInt(el.audioVolume.value, 10);
    audio.volume = (Number.isNaN(initVol) ? 35 : initVol) / 100;
    audio.autoplay = !userPaused;
    audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);

    function applyProgressVisual(ratio, active) {
      const clamped = Math.min(1, Math.max(0, ratio));
      if (el.audioProgressFill) {
        el.audioProgressFill.classList.toggle("is-active", active);
        el.audioProgressFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
      if (el.audioProgressThumb) {
        el.audioProgressThumb.classList.toggle("is-visible", active);
        el.audioProgressThumb.style.left = `${(clamped * 100).toFixed(2)}%`;
      }
      if (el.audioProgressTrack) {
        el.audioProgressTrack.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      }
    }

    function updateAudioProgress() {
      if (!el.audioProgressFill || isScrubbing) return;
      const dur = audio.duration;
      const ratio = Number.isFinite(dur) && dur > 0 ? Math.min(1, Math.max(0, audio.currentTime / dur)) : 0;
      applyProgressVisual(ratio, !audio.paused || ratio > 0);
    }

    function getRatioFromPointer(evt) {
      if (!el.audioProgressTrack) return 0;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return 0;
      return Math.min(1, Math.max(0, (evt.clientX - rect.left) / rect.width));
    }

    function updateScrubTooltip(clientX, ratio) {
      if (!el.audioProgressTrack || !el.audioProgressTooltip) return;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return;
      const x = Math.min(Math.max(clientX - rect.left, 44), Math.max(44, rect.width - 44));
      el.audioProgressTooltip.style.left = `${x.toFixed(1)}px`;
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        el.audioProgressTooltip.textContent = `${formatAudioTime(ratio * dur)} / ${formatAudioTime(dur)}`;
        el.audioProgressTooltip.classList.add("has-time");
      } else {
        el.audioProgressTooltip.classList.remove("has-time");
      }
    }

    function seekToRatio(ratio) {
      const clamped = Math.min(1, Math.max(0, ratio));
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        audio.currentTime = Math.min(Math.max(0, clamped * dur), Math.max(0, dur - 0.1));
        pendingSeekRatio = null;
        applyProgressVisual(clamped, true);
      } else {
        pendingSeekRatio = clamped;
        applyProgressVisual(clamped, true);
      }
    }

    function updateAudioUI() {
      const track = PLAYLIST[trackIndex];
      const playing = !audio.paused && !audio.ended;
      el.audioBar.classList.toggle("is-playing", playing);
      el.audioBar.classList.toggle("is-armed", unlockArmed && !playing && !userPaused);
      setText(el.audioTrackName, track.title);
      setText(el.audioTrackIdx, `${trackIndex + 1}/${PLAYLIST.length}`);
      el.audioTrackBtn.title = playing
        ? `${track.title} (${track.subtitle}) — gra w pętli`
        : unlockArmed && !userPaused
          ? `${track.title} — kliknij dowolne miejsce na stronie lub ▶, aby uruchomić muzykę`
          : `${track.title} (${track.subtitle}) — wstrzymano`;
      updateAudioProgress();
    }

    function loadTrack(index, shouldPlay) {
      trackIndex = ((index % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
      const track = PLAYLIST[trackIndex];
      pendingSeekRatio = null;
      isScrubbing = false;
      if (el.audioProgressTrack) el.audioProgressTrack.classList.remove("is-scrubbing");
      applyProgressVisual(0, false);
      audio.src = encodeAssetPath(track.file);
      try {
        localStorage.setItem(STORAGE_KEYS.audioTrack, String(trackIndex));
      } catch (_) {
        // ignoruj
      }
      updateAudioUI();
      if (shouldPlay) attemptPlay(false);
    }

    function disarmUnlock() {
      if (!unlockArmed) return;
      unlockArmed = false;
      window.removeEventListener("mousedown", handleFirstInteraction, true);
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("touchend", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
    }

    function handleFirstInteraction(evt) {
      if (el.audioBar.contains(evt.target) || (el.audioProgressTrack && el.audioProgressTrack.contains(evt.target))) {
        return;
      }
      if (!userPaused && audio.paused) attemptPlay(false);
    }

    function armUnlock() {
      if (unlockArmed || userPaused) return;
      unlockArmed = true;
      window.addEventListener("mousedown", handleFirstInteraction, true);
      window.addEventListener("click", handleFirstInteraction, true);
      window.addEventListener("touchend", handleFirstInteraction, true);
      window.addEventListener("keydown", handleFirstInteraction, true);
      updateAudioUI();
    }

    function attemptPlay(isAutoAttempt) {
      if (!audio.src) audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(
          () => {
            disarmUnlock();
            updateAudioUI();
          },
          () => {
            if (isAutoAttempt) armUnlock();
            else updateAudioUI();
          }
        );
      } else {
        disarmUnlock();
        updateAudioUI();
      }
    }

    function togglePlay() {
      disarmUnlock();
      if (audio.paused) {
        userPaused = false;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
        } catch (_) {
          // ignoruj
        }
        attemptPlay(false);
      } else {
        userPaused = true;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "1");
        } catch (_) {
          // ignoruj
        }
        audio.pause();
        updateAudioUI();
      }
    }

    function playNextTrack() {
      disarmUnlock();
      userPaused = false;
      try {
        localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
      } catch (_) {
        // ignoruj
      }
      loadTrack(trackIndex + 1, true);
      showToast(`Odtwarzanie: ${PLAYLIST[trackIndex].title} (${trackIndex + 1}/${PLAYLIST.length})`);
    }

    audio.addEventListener("ended", () => loadTrack(trackIndex + 1, true));
    audio.addEventListener("play", updateAudioUI);
    audio.addEventListener("pause", updateAudioUI);
    audio.addEventListener("timeupdate", updateAudioProgress);
    audio.addEventListener("loadedmetadata", () => {
      if (pendingSeekRatio !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(Math.max(0, pendingSeekRatio * audio.duration), Math.max(0, audio.duration - 0.1));
        pendingSeekRatio = null;
        pendingResumeSec = null;
      } else if (pendingResumeSec !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(pendingResumeSec, Math.max(0, audio.duration - 0.5));
        pendingResumeSec = null;
      }
      updateAudioProgress();
    });

    if (el.audioProgressTrack) {
      el.audioProgressTrack.addEventListener("pointerdown", (evt) => {
        if (evt.pointerType === "mouse" && evt.button !== 0) return;
        evt.preventDefault();
        isScrubbing = true;
        scrubRatio = getRatioFromPointer(evt);
        el.audioProgressTrack.classList.add("is-scrubbing");
        try {
          el.audioProgressTrack.setPointerCapture(evt.pointerId);
        } catch (_) {
          // ignoruj
        }
        applyProgressVisual(scrubRatio, true);
        updateScrubTooltip(evt.clientX, scrubRatio);
      });

      el.audioProgressTrack.addEventListener("pointermove", (evt) => {
        const ratio = getRatioFromPointer(evt);
        if (isScrubbing) {
          scrubRatio = ratio;
          applyProgressVisual(scrubRatio, true);
          updateScrubTooltip(evt.clientX, scrubRatio);
        } else if (evt.pointerType === "mouse") {
          el.audioProgressTrack.classList.add("is-hovering");
          updateScrubTooltip(evt.clientX, ratio);
        }
      });

      const finishScrub = (evt) => {
        if (!isScrubbing) return;
        isScrubbing = false;
        el.audioProgressTrack.classList.remove("is-scrubbing");
        try {
          if (el.audioProgressTrack.hasPointerCapture(evt.pointerId)) {
            el.audioProgressTrack.releasePointerCapture(evt.pointerId);
          }
        } catch (_) {
          // ignoruj
        }
        seekToRatio(scrubRatio);
        if (!userPaused && audio.paused) attemptPlay(false);
      };

      el.audioProgressTrack.addEventListener("pointerup", finishScrub);
      el.audioProgressTrack.addEventListener("pointercancel", finishScrub);
      el.audioProgressTrack.addEventListener("pointerleave", () => {
        el.audioProgressTrack.classList.remove("is-hovering");
      });

      el.audioProgressTrack.addEventListener("keydown", (evt) => {
        const dur = audio.duration;
        if (!Number.isFinite(dur) || dur <= 0) return;
        if (evt.key === "ArrowRight") {
          evt.preventDefault();
          seekToRatio((audio.currentTime + 5) / dur);
        } else if (evt.key === "ArrowLeft") {
          evt.preventDefault();
          seekToRatio((audio.currentTime - 5) / dur);
        } else if (evt.key === "Home") {
          evt.preventDefault();
          seekToRatio(0);
        } else if (evt.key === "End") {
          evt.preventDefault();
          seekToRatio(1);
        }
      });
    }

    el.audioToggle.addEventListener("click", togglePlay);
    el.audioTrackBtn.addEventListener("click", togglePlay);
    el.audioNext.addEventListener("click", playNextTrack);
    el.audioVolume.addEventListener("input", () => {
      const vol = parseInt(el.audioVolume.value, 10) || 0;
      audio.volume = vol / 100;
      try {
        localStorage.setItem(STORAGE_KEYS.audioVol, String(vol));
      } catch (_) {
        // ignoruj
      }
    });

    updateAudioUI();
    if (!userPaused) attemptPlay(true);
  }

  // =========================================================================
  // PODPIĘCIE ZDARZEŃ I START GRY
  // =========================================================================
  function syncScopeButtons() {
    el.scopeGroup.querySelectorAll(".pill-btn").forEach((btn) => {
      const sc = parseInt(btn.dataset.scope, 10) || 2;
      btn.classList.toggle("is-active", sc === selectedScope);
    });
  }

  el.scopeGroup.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextScope = parseInt(btn.dataset.scope, 10) || 2;
      if (nextScope === selectedScope) return;
      selectedScope = nextScope;
      try {
        localStorage.setItem(STORAGE_KEYS.scope, String(selectedScope));
      } catch (_) {
        // ignoruj
      }
      syncScopeButtons();
      recentTargetIds = [];
      startNewRound(true);
    });
  });

  el.btnToggleRoster.addEventListener("click", () => toggleRoster());
  el.btnGiveUp.addEventListener("click", surrenderRound);
  el.btnNewRound.addEventListener("click", () => startNewRound(true));
  el.btnOutcomeNext.addEventListener("click", () => startNewRound(true));
  el.btnCopyGrid.addEventListener("click", copyShareGrid);
  el.btnExportPng.addEventListener("click", exportDleResultPng);

  el.searchInput.addEventListener("focus", () => {
    renderSuggestions(el.searchInput.value);
  });

  el.searchInput.addEventListener("input", () => {
    renderSuggestions(el.searchInput.value);
  });

  el.searchInput.addEventListener("keydown", (evt) => {
    if (evt.key === "ArrowDown") {
      evt.preventDefault();
      if (el.suggestions.hidden) renderSuggestions(el.searchInput.value);
      else highlightDropdown(activeDropdownIdx + 1);
    } else if (evt.key === "ArrowUp") {
      evt.preventDefault();
      if (!el.suggestions.hidden) highlightDropdown(activeDropdownIdx - 1);
    } else if (evt.key === "Enter") {
      evt.preventDefault();
      handleManualSubmit();
    } else if (evt.key === "Escape") {
      hideSuggestions();
    }
  });

  el.btnSubmitGuess.addEventListener("click", handleManualSubmit);

  document.addEventListener("click", (evt) => {
    if (!el.searchWrap.contains(evt.target)) {
      hideSuggestions();
    }
  });

  initPageTransition();
  initSideDrawer();
  initBackgroundVideo();
  initAudioPlayer();
  syncScopeButtons();
  startNewRound(false);
})();
