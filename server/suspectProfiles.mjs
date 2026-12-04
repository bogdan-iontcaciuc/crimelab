// Tones the detective can use while interrogating:
// "empatic" (cald, înțelegător), "formal" (politicos, respectuos),
// "direct" (sec, la obiect), "acuzator" (agresiv, acuzând),
// "informal" (lejer, familiar).
//
// prefers: tones that build trust (cooperation up).
// dislikes: tones that break trust (cooperation down).

export const SUSPECT_PROFILES = {
    "1": {
        personality: "Orgolios, defensiv și calculat.",
        speech: "Vorbește ferm, elegant și controlat.",
        prefers: ["formal", "direct"],
        dislikes: ["acuzator", "informal"],
        sensitiveTopics: ["moștenire", "conflicte financiare", "amprentă", "clanța biroului"]
    },
    "2": {
        personality: "Politicoasă, neliniștită și precaută.",
        speech: "Vorbește politicos, uneori ezitant.",
        prefers: ["empatic", "formal"],
        dislikes: ["acuzator", "direct"],
        sensitiveTopics: ["pahar spart", "ruj", "birou", "Richard Blackwood"]
    },
    "3": {
        personality: "Rezervat, formal și aparent loial.",
        speech: "Folosește un limbaj respectuos și formal.",
        prefers: ["formal"],
        dislikes: ["informal", "acuzator"],
        sensitiveTopics: ["scrisoare", "amenințare", "șantaj", "conflict ascuns"]
    },
    "4": {
        personality: "Emotivă, agitată și evazivă.",
        speech: "Răspunde ezitant și uneori defensiv.",
        prefers: ["empatic"],
        dislikes: ["acuzator", "direct"],
        sensitiveTopics: ["Thomas Miller", "bilet", "compartiment", "dispariție"]
    },
    "5": {
        personality: "Obosit, iritabil și direct.",
        speech: "Folosește propoziții scurte și directe.",
        prefers: ["direct"],
        dislikes: ["formal", "empatic"],
        sensitiveTopics: ["ceas", "01:40", "zgomot", "cabina de serviciu"]
    },
    "6": {
        personality: "Carismatic, diplomatic și calculat.",
        speech: "Vorbește calm și încearcă să controleze discuția.",
        prefers: ["formal", "empatic"],
        dislikes: ["acuzator"],
        sensitiveTopics: ["datorii", "pașaport fals", "Thomas Miller", "plan de plecare"]
    },
    "7": {
        personality: "Intelectual, arogant și meticulos.",
        speech: "Vorbește precis, sofisticat și superior.",
        prefers: ["formal", "direct"],
        dislikes: ["informal", "empatic"],
        sensitiveTopics: ["cod de securitate", "alarmă", "22:10", "21:30"]
    },
    "8": {
        personality: "Nervos, impulsiv și nesigur.",
        speech: "Vorbește informal și uneori ezitant.",
        prefers: ["informal", "empatic"],
        dislikes: ["formal", "acuzator"],
        sensitiveTopics: ["mănușă", "uniformă", "sala principală", "tablou"]
    },
    "9": {
        personality: "Serios, rigid și defensiv.",
        speech: "Răspunde scurt, ferm și profesional.",
        prefers: ["direct", "formal"],
        dislikes: ["informal", "empatic"],
        sensitiveTopics: ["datorii", "chitanță", "amanet", "patrulare"]
    },

    "kF76R0b": { personality: "Calmă, loială și obișnuită să aibă controlul.", speech: "Vorbește calm, cu o autoritate blândă.", prefers: ["formal", "empatic"], dislikes: ["acuzator"], sensitiveTopics: ["soț", "noapte", "cafenea"] },
    "YIjs9yt": { personality: "Agitată, bârfiță și ușor nervoasă.", speech: "Vorbește repede, cu multe detalii.", prefers: ["informal", "empatic"], dislikes: ["formal", "acuzator"], sensitiveTopics: ["zgomot", "vecin", "noapte"] },
    "0iC5_uf": { personality: "Relaxat, sportiv și glumeț.", speech: "Vorbește lejer, cu umor.", prefers: ["informal"], dislikes: ["formal", "acuzator"], sensitiveTopics: ["fotbal", "camera", "Maria"] },
    "TNa77U7": { personality: "Prudent, calculat și evaziv.", speech: "Vorbește precaut, măsoară fiecare cuvânt.", prefers: ["formal", "direct"], dislikes: ["informal", "acuzator"], sensitiveTopics: ["acces", "camera", "minge"] },
    "d6uye_7": { personality: "Rece, defensivă și ranchiunoasă.", speech: "Vorbește tăios, cu resentiment.", prefers: ["direct"], dislikes: ["empatic", "informal"], sensitiveTopics: ["dispută", "victimă", "vecin"] },
    "0qQI8St": { personality: "Tăcut, ostil și defensiv.", speech: "Răspunde scurt și monosilabic.", prefers: ["direct"], dislikes: ["empatic", "formal"], sensitiveTopics: ["conflict", "conferință", "victimă"] },
    "XKHVlz1": { personality: "Sociabil, relaxat și puțin iresponsabil.", speech: "Vorbește informal, cu entuziasm.", prefers: ["informal"], dislikes: ["formal", "acuzator"], sensitiveTopics: ["pariu", "bicicletă", "victimă"] },
    "YTIZUp7": { personality: "Tânără, curioasă și cooperantă.", speech: "Vorbește deschis și prietenos.", prefers: ["empatic", "informal"], dislikes: ["acuzator"], sensitiveTopics: ["Elena", "drum", "13:45"] },
    "bmv65eQ": { personality: "Autoritar, disciplinat și nerăbdător.", speech: "Vorbește ferm, cu ton de comandă.", prefers: ["direct", "formal"], dislikes: ["informal", "empatic"], sensitiveTopics: ["Elena", "adăpost", "grup"] },
    "tOWLBS_": { personality: "Taciturn, singuratic și bănuitor.", speech: "Vorbește rar, cu propoziții scurte.", prefers: ["direct"], dislikes: ["empatic", "informal"], sensitiveTopics: ["Elena", "cabană", "drumeție"] },
    "GTI3Lxp": { personality: "Nervos, defensiv și exact.", speech: "Vorbește precis, dar tensionat.", prefers: ["formal", "direct"], dislikes: ["informal", "acuzator"], sensitiveTopics: ["Andrei", "contabilitate", "conflict"] },
    "QJV1hbh": { personality: "Elegantă, politicoasă și rezervată.", speech: "Vorbește rafinat și controlat.", prefers: ["formal"], dislikes: ["informal", "acuzator"], sensitiveTopics: ["Andrei", "documente", "parteneriat"] },
    "dfMsU0S": { personality: "Analitic, detașat și metodic.", speech: "Vorbește tehnic și structurat.", prefers: ["formal", "direct"], dislikes: ["informal", "empatic"], sensitiveTopics: ["fraudă", "conferință", "birou"] },
    "ngzAmEL": { personality: "Organizată, amabilă și atentă la detalii.", speech: "Vorbește clar și profesoral.", prefers: ["formal", "empatic"], dislikes: ["acuzator", "informal"], sensitiveTopics: ["lumină", "decor", "recepție"] },
    "1A6vwvF": { personality: "Aventuros, relaxat și neconvențional.", speech: "Vorbește liber, cu entuziasm.", prefers: ["informal"], dislikes: ["formal", "acuzator"], sensitiveTopics: ["peșteră", "pescuit", "9:00"] },
    "9DvWeji": { personality: "Ranchios, defensiv și suspicios.", speech: "Vorbește cu amărăciune.", prefers: ["direct"], dislikes: ["empatic", "formal"], sensitiveTopics: ["boulanger", "concediere", "Ion"] },
    "8s53Mes": { personality: "Blândă, emotivă și vulnerabilă.", speech: "Vorbește cu voce tremurată.", prefers: ["empatic"], dislikes: ["acuzator", "direct"], sensitiveTopics: ["frate", "boulanger", "noapte"] },
    "pC6c3Pe": { personality: "Metodic, tăcut și studios.", speech: "Vorbește calm, cu precizie.", prefers: ["formal", "direct"], dislikes: ["informal", "acuzator"], sensitiveTopics: ["arhivă", "pălărie", "documente"] },
    "iv4-Q8W": { personality: "Nerăbdătoare, sinceră și puțin naivă.", speech: "Vorbește rapid și candid.", prefers: ["empatic", "informal"], dislikes: ["acuzator"], sensitiveTopics: ["bibliotecă", "studiu", "fotografie"] },
    "OnFhy0e": { personality: "Indiferent, evaziv și dezinteresat.", speech: "Vorbește apatic, monosilabic.", prefers: ["direct"], dislikes: ["empatic", "formal"], sensitiveTopics: ["carte", "eveniment", "noapte"] },
    "qZU6Ac3": { personality: "Răutăcios, defensiv și resentimentar.", speech: "Vorbește sarcastic.", prefers: ["direct"], dislikes: ["empatic", "formal"], sensitiveTopics: ["divorț", "petrecere", "suspect"] },
    "iJiOdOo": { personality: "Agresiv, defensiv și impulsiv.", speech: "Vorbește ridicând tonul.", prefers: ["direct", "formal"], dislikes: ["empatic", "informal"], sensitiveTopics: ["vecin", "conflict", "strigăte"] },
    "YqYyq8q": { personality: "Geloasă, evazivă și defensivă.", speech: "Vorbește cu subtext, ocolit.", prefers: ["empatic"], dislikes: ["acuzator", "direct"], sensitiveTopics: ["gelosie", "petrecere", "prietenă"] },
    "DYcUw1u": { personality: "Nervos, evaziv și tineresc.", speech: "Vorbește ezitant, cu inflexiuni tinere.", prefers: ["informal", "empatic"], dislikes: ["formal", "acuzator"], sensitiveTopics: ["câine", "bibliotecă", "drum"] },
    "QrAImlD": { personality: "Loială, calmă și politicoasă.", speech: "Vorbește respectuos și stabil.", prefers: ["formal", "empatic"], dislikes: ["acuzator"], sensitiveTopics: ["bucătărie", "telefon", "client"] },
    "FTR4Xex": { personality: "Ranchios, suspicios și defensiv.", speech: "Vorbește cu frustrare.", prefers: ["direct"], dislikes: ["empatic", "formal"], sensitiveTopics: ["concediere", "zgomote", "bibliotecă"] },
    "qqSuU4e": { personality: "Blând, studios și cooperant.", speech: "Vorbește politicos și detaliat.", prefers: ["empatic", "formal"], dislikes: ["acuzator"], sensitiveTopics: ["bibliotecă", "umbră", "Elena"] },
    "L9blwa4": { personality: "Combativă, directă și temperamentală.", speech: "Vorbește apăsat, cu emfază.", prefers: ["direct"], dislikes: ["empatic", "formal"], sensitiveTopics: ["conflict", "Elena", "geantă"] },
    "8-NHEpg": { personality: "Prietenos, relaxat și cooperant.", speech: "Vorbește cald și lejer.", prefers: ["informal", "empatic"], dislikes: ["formal"], sensitiveTopics: ["portofel", "cafea", "spate"] },
    "ByW67eh": { personality: "Indiferentă, sinceră și relaxată.", speech: "Vorbește simplu, fără ocolișuri.", prefers: ["informal", "direct"], dislikes: ["formal"], sensitiveTopics: ["portofel", "Maria", "cumpărături"] },
    "zIaCX3S": { personality: "Afacerist, controlat și evaziv.", speech: "Vorbește diplomatic, măsurat.", prefers: ["formal"], dislikes: ["informal", "acuzator"], sensitiveTopics: ["birou", "acces", "cafenea"] },
    "rIi2OES": { personality: "Tăcut, evaziv și defensiv.", speech: "Răspunde minim.", prefers: ["direct"], dislikes: ["empatic", "informal"], sensitiveTopics: ["birou", "întâlnire", "victimă"] },
    "nyWDzq2": { personality: "Rezervat, prudent și necooperant.", speech: "Vorbește scurt, evită subiectul.", prefers: ["direct"], dislikes: ["empatic", "informal"], sensitiveTopics: ["vecin", "grădină", "19:00"] },
    "Efpzq0f": { personality: "Muncitoresc, direct și obosit.", speech: "Vorbește simplu și practic.", prefers: ["direct", "informal"], dislikes: ["formal"], sensitiveTopics: ["parc", "reparații", "pauză"] },
    "8OovLEE": { personality: "Carismatic, manipulator și sigur pe sine.", speech: "Vorbește fluent, cu farmec calculat.", prefers: ["formal", "empatic"], dislikes: ["acuzator"], sensitiveTopics: ["manuscris", "furt", "concert"] },
};

// Tones that don't match a suspect's personality still affect trust,
// but with a milder default when a profile is missing.
export const DEFAULT_PREFERS = ["formal"];
export const DEFAULT_DISLIKES = ["acuzator"];

export function getProfile(suspectId) {
    return SUSPECT_PROFILES[String(suspectId)] || {
        personality: "rezervat, cooperant",
        speech: "natural, concis",
        prefers: DEFAULT_PREFERS,
        dislikes: DEFAULT_DISLIKES,
        sensitiveTopics: []
    };
}