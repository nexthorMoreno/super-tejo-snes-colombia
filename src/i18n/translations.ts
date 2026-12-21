/**
 * Multilingual Translations: English (en), Spanish (es), German (de), French (fr)
 */

export type Language = 'en' | 'es' | 'de' | 'fr';

export interface Translations {
  // Navigation & Header
  appTitle: string;
  appSubtitle: string;
  newMatch: string;
  leatherBoard: string;
  rules: string;
  musicCumbia: string;
  sfx: string;
  crtFilter: string;

  // Title Screen
  pressStart: string;
  startMatch: string;
  howToPlay: string;
  cafeBanner: string;
  nationalSportBadge: string;

  // Scenography Bar
  countryName: string;
  locationInfo: string;
  cafeTinto: string;
  coffeeDesc: string;
  cultureTitle: string;
  cultureItems: string;

  // Materials
  materialSelect: string;
  materialGreda: string;
  materialGredaDesc: string;
  materialPlastilina: string;
  materialPlastilinaDesc: string;

  // Scoreboard
  round: string;
  targetGoal: string;
  mano: string;
  mecha: string;
  bocin: string;
  monona: string;
  bocines: string;
  mechas: string;
  mononas: string;
  roundThrow: string;
  pending: string;
  toBocin: string;

  // Controls
  currentThrower: string;
  fullGuide: string;
  guideActive: string;
  guideOff: string;
  foulLineStance: string;
  foulLineLeft: string;
  foulLineCenter: string;
  foulLineRight: string;
  punteria: string;
  elevation: string;
  power: string;
  sweetSpotNotice: string;
  oscillatePower: string;
  lockAndThrow: string;
  directLaunch: string;
  manualAimHint: string;
  keyboardHint: string;

  // Banner announcements
  bannerMonona: string;
  bannerBocin: string;
  bannerMecha: string;
  bannerClay: string;
  pointsAdded: string;

  // Victory & Rewards
  victoryTitle: string;
  victoryFor: string;
  victorySubtitle: string;
  reachedPoints: string;
  matchSummary: string;
  totalPoints: string;
  playAgain: string;
  saveToLeather: string;

  // Rewards: Aguila Beer & Club Colombia & Petacos de Oro
  rewardTitle: string;
  aguilaBeerReward: string;
  aguilaBeerDesc: string;
  clubColombiaBeerReward: string;
  clubColombiaBeerDesc: string;
  petacoProgress: string;
  petacoUnlockedTitle: string;
  petacoUnlockedDesc: string;
  petacoClubColombiaUnlockedTitle: string;
  petacoClubColombiaUnlockedDesc: string;
  totalWinsBadge: string;
  simulateWinNotice: string;

  // Rules Modal
  rulesModalTitle: string;
  rulesModalSubtitle: string;
  rulesHistoryTitle: string;
  rulesHistoryText: string;
  rulesPointsTitle: string;
  rulesManoDesc: string;
  rulesMechaDesc: string;
  rulesBocinDesc: string;
  rulesMononaDesc: string;
  rulesMaterialsTitle: string;
  rulesGredaDetails: string;
  rulesPlastilinaDetails: string;
  rulesTipsTitle: string;
  rulesTip1: string;
  rulesTip2: string;
  rulesTip3: string;
  understoodBtn: string;
}

export const translations: Record<Language, Translations> = {
  es: {
    appTitle: 'SUPER TEJO',
    appSubtitle: 'COLOMBIA · SNES 16-BIT',
    newMatch: 'NUEVA PARTIDA',
    leatherBoard: 'LEATHER BOARD',
    rules: 'REGLAS DEL TEJO',
    musicCumbia: 'CUMBIA',
    sfx: 'SONIDO',
    crtFilter: 'CRT',

    pressStart: 'PRESIONA INICIAR',
    startMatch: 'INICIAR PARTIDA DE TEJO',
    howToPlay: 'CÓMO JUGAR',
    cafeBanner: 'CAFÉ DE COLOMBIA · CANCHA DE TURMEQUÉ',
    nationalSportBadge: 'DEPORTE NACIONAL DE COLOMBIA · FÍSICA DE GREDA Y PÓLVORA',

    countryName: 'REPÚBLICA DE COLOMBIA',
    locationInfo: 'Cancha Campestre · Turmequé, Boyacá (2,380 msnm)',
    cafeTinto: 'CAFÉ TINTO CAMPESINO',
    coffeeDesc: '100% Grano Arábica Boyacense recién colado',
    cultureTitle: 'CULTURA DE TURMEQUÉ',
    cultureItems: 'Pola Fría · Ruana · Sombrero Vueltiao',

    materialSelect: 'MATERIAL DE LA CANCHA',
    materialGreda: 'Greda Natural (Tradicional)',
    materialGredaDesc: 'Arcilla de río boyacense. Mayor deslizamiento, salpicaduras de barro húmedo y sabor campesino tradicional.',
    materialPlastilina: 'Plastilina de Modelar (Moderna)',
    materialPlastilinaDesc: 'Plastilina sintética de modelado. Alta viscosidad, huella limpia sin barro y parada en seco con agarre.',

    round: 'RONDA',
    targetGoal: 'META',
    mano: 'Mano: 1p',
    mecha: 'Mecha: 3p',
    bocin: 'Bocín: 6p',
    monona: 'Moñona: 9p',
    bocines: 'Bocines',
    mechas: 'Mechas',
    mononas: 'Moñonas',
    roundThrow: 'TIRO RONDA:',
    pending: 'Pendiente',
    toBocin: 'al Bocín',

    currentThrower: 'LANZADOR ACTUAL',
    fullGuide: 'GUÍA DE TIRO:',
    guideActive: 'ON',
    guideOff: 'OFF',
    foulLineStance: 'POSICIÓN EN LA LÍNEA DE FALTA (TABLA DE SALIDA)',
    foulLineLeft: '◄ Izquierda',
    foulLineCenter: 'Centro 🎯',
    foulLineRight: 'Derecha ►',
    punteria: '◄ PUNTERÍA (DIRECCIÓN) ►',
    elevation: '▲ ELEVACIÓN / ARCO',
    power: 'FUERZA (18.5m)',
    sweetSpotNotice: '★ BOCÍN',
    oscillatePower: '⏱️ OSCILAR MEDIDOR DE FUERZA',
    lockAndThrow: '🔴 ¡FIJAR FUERZA & LANZAR!',
    directLaunch: '🚀 LANZAR DIRECTO',
    manualAimHint: '▲ MIRA MANUAL TRIANGULAR: Guía en tus pies para orientar dirección y arco.',
    keyboardHint: '[◄/►] Apuntar · [▲/▼] Elevación · [ESPACIO] Lanzar',

    bannerMonona: '¡¡¡MOÑONA DE BOYACÁ!!!',
    bannerBocin: '¡EMBOCINADA LIMPIA!',
    bannerMecha: '¡EXPLOTÓ LA MECHA!',
    bannerClay: 'IMPACTO EN PISTA',
    pointsAdded: 'PUNTOS',

    victoryTitle: '¡CAMPEÓN!',
    victoryFor: '¡VICTORIA PARA',
    victorySubtitle: 'REY DE LA CANCHA Y MAESTRO DEL TEJO',
    reachedPoints: 'Alcanzó la meta reglamentaria de',
    matchSummary: 'RESUMEN FINAL DEL CAMPEONATO',
    totalPoints: 'PUNTOS TOTALES',
    playAgain: '🔄 JUGAR OTRA PARTIDA',
    saveToLeather: '📜 GRABAR EN EL LEATHER BOARD',

    rewardTitle: 'RECOMPENSA DE CAMPEÓN',
    aguilaBeerReward: '¡UNA CERVEZA ÁGUILA BIEN FRÍA! 🍺',
    aguilaBeerDesc: 'En el tejo tradicional de greda, el ganador celebra con la pola más representativa de Colombia. ¡Disfruta tu Águila helada!',
    clubColombiaBeerReward: '¡UNA CLUB COLOMBIA BIEN FRÍA! 🍺',
    clubColombiaBeerDesc: '¡En la cancha de plastilina de modelar, el campeón celebra con una Club Colombia Dorada helada con todo su sabor premium!',
    petacoProgress: 'Progreso hacia el Petaco de Oro:',
    petacoUnlockedTitle: '¡HAZ GANADO EL PETACO DE ORO DE ÁGUILA! 🏆🍺',
    petacoUnlockedDesc: '¡Trofeo Supremo de 10 Victorias en Greda! Una canasta dorada con 30 cervezas Águila de oro macizo para el Gran Maestro.',
    petacoClubColombiaUnlockedTitle: '¡PETACO DE ORO DE CLUB COLOMBIA! 🏆✨',
    petacoClubColombiaUnlockedDesc: '¡Trofeo Supremo de 10 Victorias en Plastilina! Una lujosa caja de madera dorada con 30 botellas de Club Colombia bañadas en oro.',
    totalWinsBadge: 'Victorias del Jugador:',
    simulateWinNotice: 'Victorias acumuladas para desbloquear el Petaco de Oro (10 victorias).',

    rulesModalTitle: 'CÓMO SE JUEGA AL TEJO',
    rulesModalSubtitle: 'REGLAMENTO OFICIAL DE TURMEQUÉ',
    rulesHistoryTitle: '⛰️ ORIGEN PRECOLOMBINO MUISCA',
    rulesHistoryText: 'El Tejo nació hace más de 500 años en Boyacá. Los caciques Muiscas lanzaban discos de oro (Zepguagoscua). Con los siglos se incorporaron el bocín de acero, los materiales de absorción y las mechas de pólvora.',
    rulesPointsTitle: 'SISTEMA DE PUNTUACIÓN OFICIAL:',
    rulesManoDesc: 'Mano (1p): El tejo más cercano al bocín al finalizar la ronda (si no hubo mechas ni embocinadas).',
    rulesMechaDesc: 'Mecha (3p): Cuando el tejo golpea y detona la papeleta triangular de pólvora.',
    rulesBocinDesc: 'Embocinada (6p): El tejo cae limpiamente dentro del aro metálico sin estallar mechas.',
    rulesMononaDesc: 'Moñona (9p): ¡La jugada maestra! Embocinar y estallar mecha al mismo tiempo.',
    rulesMaterialsTitle: 'REGLAMENTO SEGÚN EL MATERIAL (GREDA VS. PLASTILINA DE MODELAR):',
    rulesGredaDetails: 'Greda Natural Húmeda: Barro boyacense tradicional. Blando y resbaladizo; los tejos pueden deslizar hasta 10 cm y salpicar lodo. Se alisa con una regla mojada. Recompensa: Cerveza Águila helada.',
    rulesPlastilinaDetails: 'Plastilina de Modelar (Canchas Sintéticas): Compuesto sintético de alta viscosidad para canchas urbanas. Las mechas se adhieren sin agua. El tejo clava en seco con mínima huella y cero resbalón. Recompensa: Club Colombia bien fría.',
    rulesTipsTitle: 'CONSEJOS DE LANZAMIENTO:',
    rulesTip1: 'La fuerza ideal para 18.5 metros está entre 80% y 84%.',
    rulesTip2: 'Un ángulo de 45° genera la parábola perfecta hacia la caja receptora.',
    rulesTip3: 'Precedencia de desempate: Moñona > Embocinada > Mecha > Mano.',
    understoodBtn: '¡ENTENDIDO, A JUGAR!',
  },

  en: {
    appTitle: 'SUPER TEJO',
    appSubtitle: 'COLOMBIA · SNES 16-BIT',
    newMatch: 'NEW MATCH',
    leatherBoard: 'LEATHER BOARD',
    rules: 'TEJO RULES',
    musicCumbia: 'CUMBIA',
    sfx: 'SOUND',
    crtFilter: 'CRT',

    pressStart: 'PRESS START',
    startMatch: 'START TEJO MATCH',
    howToPlay: 'HOW TO PLAY',
    cafeBanner: 'COLOMBIAN COFFEE · TURMEQUÉ COURT',
    nationalSportBadge: 'NATIONAL SPORT OF COLOMBIA · CLAY & GUNPOWDER PHYSICS',

    countryName: 'REPUBLIC OF COLOMBIA',
    locationInfo: 'Highland Court · Turmequé, Boyacá (2,380m above sea level)',
    cafeTinto: 'FRESH CAMPESINO TINTO COFFEE',
    coffeeDesc: '100% freshly brewed Boyacá Arabica bean',
    cultureTitle: 'TURMEQUÉ TRADITIONS',
    cultureItems: 'Cold Beer · Ruana Poncho · Sombrero Vueltiao',

    materialSelect: 'COURT SURFACE MATERIAL',
    materialGreda: 'Traditional Natural Clay (Greda)',
    materialGredaDesc: 'Highland river clay from Boyacá. Slippery, damp mud splatters, and authentic rural tradition.',
    materialPlastilina: 'Synthetic Modeling Clay (Plastilina)',
    materialPlastilinaDesc: 'Dense industrial modeling clay. High grip, clean crater impact without mud, and zero slide.',

    round: 'ROUND',
    targetGoal: 'GOAL',
    mano: 'Hand: 1p',
    mecha: 'Mecha: 3p',
    bocin: 'Ring: 6p',
    monona: 'Moñona: 9p',
    bocines: 'Rings',
    mechas: 'Mechas',
    mononas: 'Moñonas',
    roundThrow: 'ROUND THROW:',
    pending: 'Pending',
    toBocin: 'to Ring',

    currentThrower: 'CURRENT THROWER',
    fullGuide: 'AIM GUIDE:',
    guideActive: 'ON',
    guideOff: 'OFF',
    foulLineStance: 'FOUL LINE THROWING STANCE',
    foulLineLeft: '◄ Left',
    foulLineCenter: 'Center 🎯',
    foulLineRight: 'Right ►',
    punteria: '◄ AIM DIRECTION ►',
    elevation: '▲ ELEVATION / ARC',
    power: 'POWER (18.5m)',
    sweetSpotNotice: '★ RING',
    oscillatePower: '⏱️ OSCILLATE POWER METER',
    lockAndThrow: '🔴 LOCK POWER & THROW!',
    directLaunch: '🚀 DIRECT THROW',
    manualAimHint: '▲ MANUAL AIM TRIANGLE: Visual guide at your feet for direction and arc.',
    keyboardHint: '[◄/►] Aim · [▲/▼] Elevation · [SPACE] Throw',

    bannerMonona: '¡¡¡BOYACÁ MOÑONA!!!',
    bannerBocin: 'CLEAN RING LANDING!',
    bannerMecha: 'MECHA EXPLODED!',
    bannerClay: 'SURFACE IMPACT',
    pointsAdded: 'POINTS',

    victoryTitle: 'CHAMPION!',
    victoryFor: 'VICTORY FOR',
    victorySubtitle: 'KING OF THE COURT AND MASTER OF TEJO',
    reachedPoints: 'Reached the official target of',
    matchSummary: 'CHAMPIONSHIP MATCH RECAP',
    totalPoints: 'TOTAL POINTS',
    playAgain: '🔄 PLAY ANOTHER MATCH',
    saveToLeather: '📜 RECORD ON LEATHER BOARD',

    rewardTitle: 'CHAMPION REWARD',
    aguilaBeerReward: 'AN ICE-COLD ÁGUILA BEER! 🍺',
    aguilaBeerDesc: 'In traditional clay Tejo, the winner celebrates with Colombia’s most iconic beer. Enjoy your frosty Águila!',
    clubColombiaBeerReward: 'AN ICE-COLD CLUB COLOMBIA BEER! 🍺',
    clubColombiaBeerDesc: 'On the modeling clay court, the champion celebrates with a frosty premium Club Colombia Dorada beer!',
    petacoProgress: 'Progress towards the Golden Crate (Petaco de Oro):',
    petacoUnlockedTitle: 'YOU WON THE GOLDEN ÁGUILA CRATE! 🏆🍺',
    petacoUnlockedDesc: 'Supreme 10-Win Trophy in Clay! A glowing crate filled with 30 golden Águila beers for the Grand Master of Tejo.',
    petacoClubColombiaUnlockedTitle: 'GOLDEN CLUB COLOMBIA CRATE (PETACO DE ORO)! 🏆✨',
    petacoClubColombiaUnlockedDesc: 'Supreme 10-Win Trophy in Modeling Clay! A glorious golden crate with 30 pure-gold Club Colombia bottles.',
    totalWinsBadge: 'Player Wins:',
    simulateWinNotice: 'Wins accumulated towards unlocking the Golden Crate (10 wins).',

    rulesModalTitle: 'HOW TO PLAY TEJO',
    rulesModalSubtitle: 'OFFICIAL RULES OF TURMEQUÉ',
    rulesHistoryTitle: '⛰️ PRE-COLUMBIAN MUISCA ORIGINS',
    rulesHistoryText: 'Tejo originated over 500 years ago in Colombia. Indigenous Muisca chiefs threw pure gold discs (Zepguagoscua). Over centuries, iron pucks, target materials, and gunpowder packets were added.',
    rulesPointsTitle: 'OFFICIAL SCORING SYSTEM:',
    rulesManoDesc: 'Mano (1p): Puck closest to the ring at round end (if no mechas or ring shots occurred).',
    rulesMechaDesc: 'Mecha (3p): Exploding a triangular gunpowder packet on impact.',
    rulesBocinDesc: 'Embocinada (6p): Puck lands cleanly inside the steel ring without exploding a mecha.',
    rulesMononaDesc: 'Moñona (9p): The master shot! Landing inside the ring AND exploding a mecha simultaneously.',
    rulesMaterialsTitle: 'SURFACE RULES: NATURAL CLAY VS. MODELING CLAY:',
    rulesGredaDetails: 'Natural River Clay (Greda): Soft and moist clay. Leveled with a wet straightedge. Puck may slide up to 10cm with mud splashes. Reward: Ice-cold Águila beer.',
    rulesPlastilinaDetails: 'Modeling Clay (Synthetic Plastilina): High-density synthetic compound for modern indoor courts. Mechas stick dry to the rim. Puck impacts firmly with no slide and clean indentation. Reward: Ice-cold Club Colombia beer!',
    rulesTipsTitle: 'THROWING TIPS:',
    rulesTip1: 'Ideal power for 18.5 meters is between 80% and 84%.',
    rulesTip2: 'A 45° angle provides the perfect parabolic arc onto the clay box.',
    rulesTip3: 'Tiebreaker order: Moñona > Embocinada > Mecha > Mano.',
    understoodBtn: 'GOT IT, LET’S PLAY!',
  },

  de: {
    appTitle: 'SUPER TEJO',
    appSubtitle: 'KOLUMBIEN · SNES 16-BIT',
    newMatch: 'NEUES SPIEL',
    leatherBoard: 'LEDER-TAFEL',
    rules: 'TEJO-REGELN',
    musicCumbia: 'CUMBIA',
    sfx: 'SOUND',
    crtFilter: 'CRT',

    pressStart: 'START DRÜCKEN',
    startMatch: 'TEJO-SPIEL STARTEN',
    howToPlay: 'SPIELANLEITUNG',
    cafeBanner: 'KOLUMBIANISCHER KAFFEE · TURMEQUÉ ARENA',
    nationalSportBadge: 'NATIONALSPORT KOLUMBIENS · TON- UND SCHWARZPULVER-PHYSIK',

    countryName: 'REPUBLIK KOLUMBIEN',
    locationInfo: 'Bergarena · Turmequé, Boyacá (2.380 m ü. M.)',
    cafeTinto: 'FRISCHER CAMPESINO TINTO KAFFEE',
    coffeeDesc: '100% frisch gebrühte Boyacá-Arabicabohnen',
    cultureTitle: 'TRADITIONEN AUS TURMEQUÉ',
    cultureItems: 'Kühles Bier · Ruana Poncho · Sombrero Vueltiao',

    materialSelect: 'SPIELFELD-MATERIAL',
    materialGreda: 'Traditioneller Naturton (Greda)',
    materialGredaDesc: 'Feuchter Fluss-Ton aus Boyacá. Rutschiger, Schlammspritzer und rustikale Tradition.',
    materialPlastilina: 'Synthetische Modelliermasse (Plastilina)',
    materialPlastilinaDesc: 'Dichte synthetische Knetmasse. Hohe Griffigkeit, sauberer Einschlagkrater und kein Rutschen.',

    round: 'RUNDE',
    targetGoal: 'ZIEL',
    mano: 'Hand: 1P',
    mecha: 'Mecha: 3P',
    bocin: 'Ring: 6P',
    monona: 'Moñona: 9P',
    bocines: 'Ringe',
    mechas: 'Mechas',
    mononas: 'Moñonas',
    roundThrow: 'RUNDENWURF:',
    pending: 'Ausstehend',
    toBocin: 'zum Ring',

    currentThrower: 'AKTUELLER WERFER',
    fullGuide: 'WURFFÜHRUNG:',
    guideActive: 'EIN',
    guideOff: 'AUS',
    foulLineStance: 'WURFPOSITION AN DER ABWURFLINIE',
    foulLineLeft: '◄ Links',
    foulLineCenter: 'Mitte 🎯',
    foulLineRight: 'Rechts ►',
    punteria: '◄ ZIELRICHTUNG ►',
    elevation: '▲ WINKEL / BOGEN',
    power: 'KRAFT (18.5m)',
    sweetSpotNotice: '★ RING',
    oscillatePower: '⏱️ KRAFTMESSER SCHWINGEN',
    lockAndThrow: '🔴 KRAFT FIXIEREN & WERFEN!',
    directLaunch: '🚀 DIREKTWERFEN',
    manualAimHint: '▲ MANUELLES ZIELDREIECK: Anzeige an deinen Füßen für Richtung und Bogen.',
    keyboardHint: '[◄/►] Zielen · [▲/▼] Winkel · [LEERTASTE] Werfen',

    bannerMonona: '¡¡¡BOYACÁ MOÑONA!!!',
    bannerBocin: 'SAUBERER RINGTREFFER!',
    bannerMecha: 'SCHWARZPULVER EXPLODIERT!',
    bannerClay: 'OBERFLÄCHEN-AUFPRALL',
    pointsAdded: 'PUNKTE',

    victoryTitle: 'CHAMPION!',
    victoryFor: 'SIEG FÜR',
    victorySubtitle: 'KÖNIG DER ARENA UND MEISTER DES TEJO',
    reachedPoints: 'Erreichte das offizielle Ziel von',
    matchSummary: 'MEISTERSCHAFTS-ÜBERSICHT',
    totalPoints: 'GESAMTPUNKTE',
    playAgain: '🔄 WEITERES SPIEL',
    saveToLeather: '📜 AUF LEDER-TAFEL EINTRAGEN',

    rewardTitle: 'CHAMPION-BELOHNUNG',
    aguilaBeerReward: 'EIN EISKALTES ÁGUILA-BIER! 🍺',
    aguilaBeerDesc: 'Beim traditionellen Naturton stößt der Gewinner mit dem beliebtesten kolumbianischen Bier an. Wohl bekomm’s!',
    clubColombiaBeerReward: 'EIN EISKALTES CLUB-COLOMBIA-BIER! 🍺',
    clubColombiaBeerDesc: 'Auf der Modelliermasse-Bahn feiert der Champion mit einem eiskalten Premium-Bier Club Colombia Dorada!',
    petacoProgress: 'Fortschritt zur Goldenen Bierkiste (Petaco de Oro):',
    petacoUnlockedTitle: 'DU HAST DIE GOLDENE ÁGUILA-KISTE GEWONNEN! 🏆🍺',
    petacoUnlockedDesc: 'Höchste Trophäe für 10 Siege auf Ton! Eine goldene Kiste mit 30 Flaschen Águila-Bier aus reinem Gold für den Großmeister.',
    petacoClubColombiaUnlockedTitle: 'GOLDENE CLUB-COLOMBIA-KISTE (PETACO DE ORO)! 🏆✨',
    petacoClubColombiaUnlockedDesc: 'Höchste Trophäe für 10 Siege auf Modelliermasse! Eine goldene Prachtkiste mit 30 vergoldeten Club Colombia-Flaschen.',
    totalWinsBadge: 'Spielersiege:',
    simulateWinNotice: 'Gesammelte Siege zur Freischaltung des goldenen Petaco (10 Siege).',

    rulesModalTitle: 'WIE MAN TEJO SPIELT',
    rulesModalSubtitle: 'OFFIZIELLE REGELN VON TURMEQUÉ',
    rulesHistoryTitle: '⛰️ PRÄKOLUMBISCHER MUISCA-URSPRUNG',
    rulesHistoryText: 'Tejo entstand vor über 500 Jahren in Kolumbien. Indigene Muisca-Herrscher warfen Scheiben aus purem Gold (Zepguagoscua). Im Laufe der Jahrhunderte kamen Stahlringe, Beläge und Schwarzpulver dazu.',
    rulesPointsTitle: 'OFFIZIELLES PUNKTSYSTEM:',
    rulesManoDesc: 'Mano (1P): Scheibe, die dem Ring am Ende der Runde am nächsten liegt.',
    rulesMechaDesc: 'Mecha (3P): Treffer und Explosion des Schwarzpulver-Päckchens.',
    rulesBocinDesc: 'Embocinada (6P): Scheibe landet sauber im Ring, ohne Pulver zu zünden.',
    rulesMononaDesc: 'Moñona (9P): Der Meisterwurf! Landung im Ring UND zeitgleiche Explosion.',
    rulesMaterialsTitle: 'MATERIAL-REGELN: NATURTON VS. MODELLIERMASSE:',
    rulesGredaDetails: 'Traditioneller Naturton (Greda): Weicher, feuchter Fluss-Ton. Erfordert Glätten mit nassem Spachtel. Scheibe kann bis zu 10 cm gleiten. Belohnung: Eiskaltes Águila-Bier.',
    rulesPlastilinaDetails: 'Synthetische Modelliermasse: Dichtes Polymer für moderne Indoor-Arenen. Mechas haften trocken am Ring. Scheibe bleibt sofort haften, ohne Schlamm. Belohnung: Eiskaltes Club Colombia!',
    rulesTipsTitle: 'WURFTIPPS:',
    rulesTip1: 'Die ideale Wurfkraft für 18,5 m liegt zwischen 80% und 84%.',
    rulesTip2: 'Ein 45°-Winkel ergibt die perfekte Parabel in den Kasten.',
    rulesTip3: 'Rangfolge bei Gleichstand: Moñona > Embocinada > Mecha > Mano.',
    understoodBtn: 'VERSTANDEN, LOS GEHT’S!',
  },

  fr: {
    appTitle: 'SUPER TEJO',
    appSubtitle: 'COLOMBIE · SNES 16-BIT',
    newMatch: 'NOUVELLE PARTIE',
    leatherBoard: 'TABLEAU DE CUIR',
    rules: 'RÈGLES DU TEJO',
    musicCumbia: 'CUMBIA',
    sfx: 'SON',
    crtFilter: 'CRT',

    pressStart: 'APPUYER SUR START',
    startMatch: 'LANCER LA PARTIE DE TEJO',
    howToPlay: 'COMMENT JOUER',
    cafeBanner: 'CAFÉ DE COLOMBIE · TERRAIN DE TURMEQUÉ',
    nationalSportBadge: 'SPORT NATIONAL DE COLOMBIE · PHYSIQUE D’ARGILE ET DE POUDRE',

    countryName: 'RÉPUBLIQUE DE COLOMBIE',
    locationInfo: 'Terrain Campagnard · Turmequé, Boyacá (2 380 m d’altitude)',
    cafeTinto: 'CAFÉ TINTO CAMPAGNARD',
    coffeeDesc: '100% grain Arabica de Boyacá fraîchement infusé',
    cultureTitle: 'TRADITIONS DE TURMEQUÉ',
    cultureItems: 'Bière fraîche · Ruana Poncho · Sombrero Vueltiao',

    materialSelect: 'MATÉRIAU DE LA PISTE',
    materialGreda: 'Argile Naturelle (Greda Traditionnelle)',
    materialGredaDesc: 'Argile humide des rivières de Boyacá. Glissante, éclaboussures de boue et saveur rurale typique.',
    materialPlastilina: 'Pâte à Modeler Synthétique (Plastilina)',
    materialPlastilinaDesc: 'Argile de modelage dense et industrielle. Haute adhérence, empreinte nette sans boue et arrêt net.',

    round: 'MANCHE',
    targetGoal: 'OBJECTIF',
    mano: 'Main: 1pt',
    mecha: 'Mecha: 3pts',
    bocin: 'Anneau: 6pts',
    monona: 'Moñona: 9pts',
    bocines: 'Anneaux',
    mechas: 'Mechas',
    mononas: 'Moñonas',
    roundThrow: 'LANCER MANCHE :',
    pending: 'En attente',
    toBocin: 'à l’Anneau',

    currentThrower: 'LANCEUR ACTUEL',
    fullGuide: 'GUIDE DE VISÉE :',
    guideActive: 'ON',
    guideOff: 'OFF',
    foulLineStance: 'POSITION SUR LA LIGNE DE LANCER',
    foulLineLeft: '◄ Gauche',
    foulLineCenter: 'Centre 🎯',
    foulLineRight: 'Droite ►',
    punteria: '◄ DIRECTION DU TIR ►',
    elevation: '▲ ÉLÉVATION / ARC',
    power: 'PUISSANCE (18.5m)',
    sweetSpotNotice: '★ ANNEAU',
    oscillatePower: '⏱️ OSCILLER LA PUISSANCE',
    lockAndThrow: '🔴 FIXER & LANCER !',
    directLaunch: '🚀 LANCER DIRECT',
    manualAimHint: '▲ TRIANGLE DE VISÉE MANUELLE : Repère à vos pieds pour diriger et courber.',
    keyboardHint: '[◄/►] Viser · [▲/▼] Élévation · [ESPACE] Lancer',

    bannerMonona: '¡¡¡MOÑONA DE BOYACÁ!!!',
    bannerBocin: 'DANS L’ANNEAU !',
    bannerMecha: 'LA POUDRE EXPLOSE !',
    bannerClay: 'IMPACT SURFACE',
    pointsAdded: 'POINTS',

    victoryTitle: 'CHAMPION !',
    victoryFor: 'VICTOIRE POUR',
    victorySubtitle: 'ROI DU TERRAIN ET MAÎTRE DU TEJO',
    reachedPoints: 'A atteint l’objectif réglementaire de',
    matchSummary: 'BILAN DU CHAMPIONNAT',
    totalPoints: 'POINTS TOTAUX',
    playAgain: '🔄 NOUVELLE PARTIE',
    saveToLeather: '📜 ENREGISTRER SUR LE CUIR',

    rewardTitle: 'RÉCOMPENSE DU CHAMPION',
    aguilaBeerReward: 'UNE BIÈRE ÁGUILA BIEN FRAÎCHE ! 🍺',
    aguilaBeerDesc: 'Dans le Tejo traditionnel sur argile, le vainqueur fête sa victoire avec la bière emblématique de Colombie. Santé !',
    clubColombiaBeerReward: 'UNE CLUB COLOMBIA BIEN FRAÎCHE ! 🍺',
    clubColombiaBeerDesc: 'Sur la piste en pâte à modeler, le champion trinque avec une Club Colombia Dorada bien fraîche et sa mousse premium !',
    petacoProgress: 'Progression vers le Bac d’Or (Petaco de Oro) :',
    petacoUnlockedTitle: 'VOUS AVEZ GAGNÉ LE PETACO DE ORO D’ÁGUILA ! 🏆🍺',
    petacoUnlockedDesc: 'Trophée Suprême de 10 Victoires sur Argile ! Un bac doré de 30 bières Águila en or massif pour le Grand Maître.',
    petacoClubColombiaUnlockedTitle: 'LE BAC D’OR DE CLUB COLOMBIA (PETACO DE ORO) ! 🏆✨',
    petacoClubColombiaUnlockedDesc: 'Trophée Suprême de 10 Victoires en Pâte à Modeler ! Un bac doré avec 30 bouteilles Club Colombia plaquées or.',
    totalWinsBadge: 'Victoires du Joueur :',
    simulateWinNotice: 'Victoires accumulées pour débloquer le Petaco de Oro (10 victoires).',

    rulesModalTitle: 'COMMENT JOUER AU TEJO',
    rulesModalSubtitle: 'RÈGLES OFFICIELLES DE TURMEQUÉ',
    rulesHistoryTitle: '⛰️ ORIGEN PRÉCOLOMBIENNE MUISCA',
    rulesHistoryText: 'Le Tejo est né il y a plus de 500 ans en Colombie. Les chefs Muiscas lançaient des disques d’or massif (Zepguagoscua). Plus tard furent introduits l’anneau en acier, les matériaux de cible et les paquets de poudre.',
    rulesPointsTitle: 'SYSTÈME OFFICIEL DE POINTS :',
    rulesManoDesc: 'Mano (1pt) : Le disque le plus proche de l’anneau à la fin de la manche.',
    rulesMechaDesc: 'Mecha (3pts) : Frapper et faire exploser le paquet de poudre.',
    rulesBocinDesc: 'Embocinada (6pts) : Le disque atterrit directement dans l’anneau sans explosion.',
    rulesMononaDesc: 'Moñona (9pts) : Le coup de maître ! Tomber dans l’anneau ET faire exploser la mecha simultanément.',
    rulesMaterialsTitle: 'RÈGLES SELON LE MATÉRIAU : ARGILE NATURELLE VS. PÂTE À MODELER :',
    rulesGredaDetails: 'Argile Naturelle (Greda) : Surface meuble et humide. Doit être nivelée avec une règle mouillée. Le disque peut glisser jusqu’à 10 cm. Récompense : Bière Águila fraîche.',
    rulesPlastilinaDetails: 'Pâte à Modeler Synthétique : Matière dense utilisée dans les clubs modernes. Les mechas adhèrent à sec sur le bord. Arrêt net du disque sans glissade ni éclaboussures. Récompense : Club Colombia bien fraîche !',
    rulesTipsTitle: 'CONSEILS DE LANCER :',
    rulesTip1: 'La force idéale pour 18,5 mètres se situe entre 80% et 84%.',
    rulesTip2: 'Un angle de 45° offre la trajectoire parabolique idéale vers la boîte réceptrice.',
    rulesTip3: 'Ordre de départage : Moñona > Embocinada > Mecha > Mano.',
    understoodBtn: 'COMPRIS, À NOUS DE JOUER !',
  },
};
