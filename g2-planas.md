# G2 planas ir problemų registras

> Vienas bendras savininko, ChatGPT ir Claude sąrašas. Atnaujinta 2026-12-29, šaka `g2-etapas-3` (1 etapas – `g2`, 2 etapas – `g2-etapas-2`).
> G1 kryptis patvirtinta kaip pagrindas. Rakiname kūrybinę kryptį, ne kiekvieną CSS parametrą.

**Prioritetai:** P0 – negalima rodyti; P1 – trukdo pasiekti tikslą; P2 – pastebima klaida; P3 – smulkmena.
**Būsenos:** ištaisyta (yra testas arba nurodyta rankinė patikra) · apribojimas · nepatvirtinta · 2–7 etapas.
**Testai:** `testai/g2/features.spec.mjs`; paleidimas `node testai/g2/paleisti.mjs gate`. Su `SVETAINE=g1` tie patys testai leidžiami senai versijai – taip klaidos atkartotos.

## Etapai
| Etapas | Turinys | Būsena |
|---|---|---|
| 0 | Registras, būklės patikra, savininko klausimai | Atlikta; klausimai laukia atsakymų |
| 1 | Techninės klaidos ir regresiniai testai | Techninė dalis atlikta; ChatGPT patikrino svarbiausias pataisas. **Telefono patikra neatlikta** – savininkas 2026-12-29 leido tęsti be jos; privaloma prieš paleidimą |
| 2 | Kontūro, Ąžuolo Baldų ir Atokių istorijos | Atlikta; ChatGPT peržiūrėjo 2026-12-30, pastabos perkeltos į 3 etapą |
| 3.0 | Tekstų tikslumas, atsarginė kopija | Atlikta |
| 3.1 | Pagrindinis puslapis | „Šešios nišos“ savininko atmestos; sukurta alternatyva „Langas“, **laukia sprendimo** |
| 3.2 | Darbų galerija, projektų pristatymas (ir Ąžuolo Baldų pirmas ekranas) | Nepradėta |
| 3.3 | Paslaugos, darbo eiga, ikonografija | Nepradėta |
| 3.4 | Likusios animacijos, kontaktai, poraštė | Nepradėta |
| 3.5 | Lyginamasis auditas, regresijos | Nepradėta |
| 4 | Tekstai, kontaktai, komercinė pusė | Nepradėta |
| 5 | Kadrų automatika | Nepradėta |
| 6 | Galutinis auditas, `gate:final`, paleidimas Lietuvai | Nepradėta |
| 7 | Užsienio rinka | Nepradėta |

## Savininko sprendimai (0 etapas)
| # | Klausimas | Kada reikia | Mano siūlymas | Atsakymas |
|---|---|---|---|---|
| S1 | Vieši kontaktai: el. paštas, telefonas, miestas? | Iki 4 etapo | El. paštas ir telefonas; asmeninio pašto nerodyti | – |
| S2 | Kas gaus užklausas ir per kokią paslaugą? | Iki 4 etapo | Nemokama formų paslauga arba hostingo PHP; pasirinkti, kai bus aiškus hostingas | – |
| S3 | Domenas ir hostingas? | Iki 6 etapo | Pirkti tik jums patvirtinus kainą | – |
| S4 | Kontūras: atrakinti, rodyti vaizdo įrašą ar tik vaizdus? | **Iki 2 etapo** | Jei neatrakinama – trumpas įrašas, kaip veikia parduotuvė | Parduotuvė lieka užrakinta (savininkas, 2026-12-29). Prisijungti kadrams ir įrašui leista, slaptažodį įvedė savininkas; jo niekur nesaugome |
| S5 | Kainos: nerodyti, rodyti „nuo“, ar nuo ko priklauso? | Iki 4 etapo | „Nuo“, jei suma tikra; tai ne paleidimo sąlyga | – |
| S6 | Kaip prisistato studija ir ar visos paslaugos tikrai teikiamos? | Iki 4 etapo | Dabar rašoma „tie patys žmonės ir piešia, ir programuoja“ – tai reikia patvirtinti | – |

## 1 etapo klaidos

### BUG-01. Darbų kortelės telefone nukirptos
| | |
|---|---|
| Šaltinis | Claude auditas; patvirtinta teste |
| Kur, sąlygos | /, /en/ (pradžia); 320–480 px, Chromium; kol kortelė dar neatvaizduota |
| Atkartojimas | Atidaryti pradžią telefone, slinkti iki „Atrinkti darbai“ |
| Buvo → turi būti | Kortelė 470 px pločio, ekranas – 390 → Kortelė telpa į ekraną |
| Prioritetas | P0 |
| Priežastis ir sprendimas | `contain-intrinsic-size: auto 470px` davė 470 px ir pločiui, ne tik aukščiui. Pakeista į `contain-intrinsic-block-size`, stulpelis – `minmax(0,1fr)` |
| Priėmimo kriterijus | 6 pločiai, 5 puslapiai, tikrinama ir dar neslinkus, ir po slinkimo; tikrinami ir vidiniai elementai |
| Testas | @cards BUG-01 (5 testai) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-02. Vėluoja pirmo ekrano vaizdai
| | |
|---|---|
| Šaltinis | ChatGPT; Claude matavimas |
| Kur, sąlygos | /, /en/, projekto, paslaugų, studijos, kontaktų puslapiai; Tuščia talpykla, lėtas ryšys |
| Atkartojimas | Atidaryti su nauja talpykla, sulėtinti ryšį |
| Buvo → turi būti | 4–6 telefonai ir viršutiniai fonai `loading=lazy`; kol kraunasi – tuščias baltas ekranas → Matomi vaizdai kraunami iškart, laukiant matyti miniatiūra |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Visi pirmo ekrano vaizdai kraunami iškart; įrašytos 24 px neryškios miniatiūros (24 vnt., 8 KB iš viso); projekto puslapyje pirmenybė kompiuterio kadrui |
| Priėmimo kriterijus | Nė vieno `lazy` matomoje dalyje; miniatiūra yra prieš atsisiunčiant vaizdą; LCP ir CLS nepablogėja |
| Testas | @images (2 testai) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-03. Perjungiant gyvą peržiūrą dubliuojasi vaizdas
| | |
|---|---|
| Šaltinis | ChatGPT |
| Kur, sąlygos | Visi darbai, peržiūra; Kompiuteris ir telefonas |
| Atkartojimas | Atokiai → „Išbandyti čia“ → „Telefonas“ |
| Buvo → turi būti | Svetainė 0,25 s ryškėja virš ekranvaizdžio, tad matyti abu → Matomas arba ekranvaizdis, arba svetainė |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Priežastis – G1 svetainė per 0,25 s ryškėja virš ekranvaizdžio; su tikra „Atokių“ svetaine užfiksuotas vienas toks kadras (92 % ryškumo). Lėtoje testinėje naršyklėje ilgesnio dubliavimosi atkartoti nepavyko, todėl šio testo kritimas su G1 nėra įrodymas. Dabar trys būsenos: kraunama, veikia, klaida; sluoksniai pakeičiami vienu kadru. Pavėluoti atsakymai atmetami. Adresas tikrinamas atskirai, nes iframe klaidos nepraneša |
| Priėmimo kriterijus | Nė vieno kadro su abiem sluoksniais; greiti paspaudimai; vėluojantis ankstesnis darbas; ryšio klaida; HTTP 500 |
| Testas | @preview BUG-03 (4 testai) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-04. Gyva kompiuterio svetainė per maža
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Peržiūra; 1366×768: mastelis 0,49 |
| Atkartojimas | Atidaryti gyvą svetainę |
| Buvo → turi būti | Tekstas 8–10 px → Tikras dydis |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Gyvos svetainės langas užima visą ekraną, valdikliai – vienoje eilutėje. Kompiuterio versija rodoma tikru dydžiu nuo 1024 px pločio lango, telefono – 390 px tikru dydžiu, tikrame telefone – per visą plotį. Kompaktiškos poros nuotraukose liko |
| Priėmimo kriterijus | Mastelis ≥ 95 % 1280, 1366, 1920 px ir telefone |
| Testas | @preview BUG-04 |
| Būsena | **Ištaisyta; kompiuterio versija telefone lieka sumažinta, apie tai parašyta** · commit `8205a8e` |

### BUG-05. Rodyklės nepaiso filtro
| | |
|---|---|
| Šaltinis | ChatGPT, Claude |
| Kur, sąlygos | /darbai/, /en/work/; Visur |
| Atkartojimas | Filtras „Elektroninės parduotuvės“ → Kontūras → „Kitas darbas“ |
| Buvo → turi būti | Atsidaro Ąžuolo Baldai → Tik tos pačios kategorijos darbai |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Kaimynai imami iš filtruoto sąrašo; vienam darbui rodyklės slepiamos |
| Priėmimo kriterijus | LT ir EN; 1, 10, 20 darbų |
| Testas | @filter (2), @count (3) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-06. Keičiant kalbą dingsta formos tekstas
| | |
|---|---|
| Šaltinis | ChatGPT, Claude |
| Kur, sąlygos | /kontaktai/, pradžios forma; Visur |
| Atkartojimas | Užpildyti EN formą → LT |
| Buvo → turi būti | Vardas, paštas ir aprašymas dingsta → Lieka viskas |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Juodraštis `sessionStorage`: tik šiame skirtuke, niekur nesiunčiamas. Nauja nuoroda („Noriu panašios“) svarbesnė už seną pasirinkimą. Mygtukas „Išvalyti formą“; paruoštas išvalymas po sėkmės |
| Priėmimo kriterijus | EN→LT→EN visi 5 laukai; išvalymas mygtuku ir po įvykio `issiusta`; jokių užklausų |
| Testas | @contact-form BUG-06 (2 testai) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-07. Telefonų paspaudimo zonos
| | |
|---|---|
| Šaltinis | ChatGPT (nepatvirtinta); Claude patvirtino |
| Kur, sąlygos | Pradžia; ≥ 760 px |
| Atkartojimas | Spausti „Atokiai“ nuorodos dėžės centrą |
| Buvo → turi būti | Visų 6 nuorodų dėžės buvo toje pačioje vietoje eilės viduryje: centras atidarė Pulsą, o tarpas tarp telefonų – Vetorą → Nuoroda yra ten, kur telefonas |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Klaida tikra. Dėžės vieta apskaičiuojama iš tos pačios geometrijos; tušti tarpai nebepaspaudžiami |
| Priėmimo kriterijus | Centras ir 4 kraštai × 6 telefonai × 3 pločiai × 2 slinkties padėtys; lietimas; Tab ir Enter |
| Testas | @deck BUG-07 (2 testai) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-08. Mažas kontaktų kontrastas
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Kontaktai, pradžios forma, kalbos nuoroda; 390 ir 1440 px |
| Atkartojimas | Išmatuoti pikselius po tekstu |
| Buvo → turi būti | 3,3–4,3:1 → ≥ 4,5:1 (dideliam ≥ 3:1) |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Patamsintas vakaro fonas, kalbos nuoroda – pagrindine teksto spalva |
| Priėmimo kriterijus | 12 vietų, vertinami blogiausi 2 % fono |
| Testas | @contrast BUG-08 (12 testų) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-09. Juoduojantys darbo eigos ekranai
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Pradžia, paslaugos; Slenkant |
| Atkartojimas | Lėtai slinkti per „Nuo pirmo pokalbio“ |
| Buvo → turi būti | Ekranas pusiau juodas → Visada pilnas |
| Prioritetas | P2 |
| Priežastis ir sprendimas | Atidengimo animacija pašalinta: ji nieko nepaaiškino (pagal `animate` taisykles). Nauji piešiniai – 3 etapas |
| Priėmimo kriterijus | 10 slinkties padėčių abiem kryptimis |
| Testas | @contrast BUG-09 |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-10. „Pirmyn“ neatidaro darbo
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Visur, kur yra peržiūra; Visur |
| Atkartojimas | Atidaryti darbą → Atgal → Pirmyn |
| Buvo → turi būti | Pasikeičia adresas, darbas neatsidaro → Adresas ir darbas sutampa |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Adresas – vienintelis būsenos šaltinis; slinktį atkuria naršyklė |
| Priėmimo kriterijus | Atgal, pirmyn, perjungimas, perkrovimas, tiesioginė nuoroda, fokusas, slinktis |
| Testas | @history (3 testai) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-11. Siaurame lange nepatogu versti telefonus pele
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Pradžia, paslaugos; < 760 px (parduotuvės kelias < 900 px), pelė |
| Atkartojimas | Susiaurinti langą |
| Buvo → turi būti | Nėra valdiklių → Rodyklės |
| Prioritetas | P2 |
| Priežastis ir sprendimas | Dvi rodyklės po eile; rodomos tik turint pelę ir kai eilė netelpa. Vertikalus slinkimas neliečiamas |
| Priėmimo kriterijus | Rodyklės veikia, telefone ir plačiame lange jų nėra |
| Testas | @deck BUG-11 |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-12. Po navigacija persišviečia tekstas
| | |
|---|---|
| Šaltinis | ChatGPT, Claude |
| Kur, sąlygos | Visi; Slenkant |
| Atkartojimas | Slinkti pradžią 40–140 px |
| Buvo → turi būti | Fonas 94 %, o pirmus 140 px dar permatomesnis → Nepermatoma |
| Prioritetas | P2 |
| Priežastis ir sprendimas | Fonas nepermatomas ir atsiranda per 14 px, dar prieš tekstui pasiekiant juostą; naršyklėms be slinkties animacijų – iškart |
| Priėmimo kriterijus | 0–480 px kas 12 px |
| Testas | @contrast BUG-12 |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-13. Esc gyvoje peržiūroje
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Peržiūra; Fokusas įterptoje svetainėje |
| Atkartojimas | Spustelėti svetainėje, spausti Esc |
| Buvo → turi būti | Neužsidaro → Aiškus išėjimas |
| Prioritetas | P2 |
| Priežastis ir sprendimas | Naršyklių saugumo riba: klavišai lieka kitos kilmės iframe. Neapeinama. „Uždaryti“ visada matomas, Tab iš svetainės veda į jį, yra „Praleisti įterptą svetainę“ ir paaiškinimas |
| Priėmimo kriterijus | Išeiti galima pele, lietimu ir klaviatūra |
| Testas | @preview BUG-13 |
| Būsena | **Apribojimas dokumentuotas; **Esc pačioje svetainėje neveikia**** · commit `8205a8e` |

### BUG-14. Be vaizdo plokštės dingsta telefonų apačios
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Pradžia; ≥ 760 px, `--disable-gpu` |
| Atkartojimas | Slinkti 450 px |
| Buvo → turi būti | Dingsta trijų telefonų apačios (7,4 % srities) → Sveiki telefonai |
| Prioritetas | P1 |
| Priežastis ir sprendimas | Priežastis – viena bendra 3D erdvė šešiems telefonams. Dabar kiekvienas turi savo; vaizdas tas pats |
| Priėmimo kriterijus | Slinkus vaizdas sutampa su pradiniu |
| Testas | @deck BUG-14 |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-15. Šešėlis neatitinka pakelto telefono
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Pradžia; ≥ 760 px |
| Atkartojimas | Užvesti ant telefono |
| Buvo → turi būti | Telefonas pakyla, šešėlis lieka, po Pulsu šviesus ruožas → Telefonas stovi ant savo šešėlio |
| Prioritetas | P2 |
| Priežastis ir sprendimas | Telefonas nebekyla, o pasislenka atbraila į priekį; po juo atsiranda jo paties šešėlis. Scena nekeista |
| Priėmimo kriterijus | Apačia nepakyla, šešėlis matomas |
| Testas | @deck BUG-15 ir akimis |
| Būsena | **Ištaisyta** · commit `8205a8e` |

### BUG-16. Klaidinantys tekstai apie Kontūrą
| | |
|---|---|
| Šaltinis | Claude auditas |
| Kur, sąlygos | Pradžia, Kontūro puslapis, peržiūra; LT, EN |
| Atkartojimas | Atidaryti Kontūro puslapį |
| Buvo → turi būti | „Išbandykite“, „svetainės tikros ir veikia“ → Aišku, ką galima išbandyti |
| Prioritetas | P1 |
| Priežastis ir sprendimas | „Kol kas tik vaizdai“, „Funkcijos“, pataisytas darbų įvadas |
| Priėmimo kriterijus | LT ir EN; 5 darbai su nuoroda, 1 su paaiškinimu |
| Testas | @honest (3 testai) |
| Būsena | **Ištaisyta** · commit `8205a8e` |

## Atkartojimas ir rezultatai
| Patikra | G1 | G2 |
|---|---|---|
| Regresiniai testai, telefonas ir kompiuteris | krito visų 16 klaidų testai (BUG-03 – žr. pastabą prie jo) | praeina |
| Starterio `gate` | neleistas | **PASS**: 253 praėjo, 0 krito, 25 praleisti (skirti kitam įrenginiui) |
| WebKit („Safari“ variklis) | – | 43 funkciniai testai praėjo; po paskutinio pakeitimo pakartoti 7 |
| Gyvos svetainės mastelis 1366 px lange | 0,48 | 1 |
| Nuorodų dėžės, atidarančios ne tą darbą | 5 iš 6 | 0 |
| Šeši telefonai matomi, lėtas ryšys, kompiuteris, vieša nuoroda | 5,5 s | 2,1 s |
| Kontaktų kalbos nuorodos kontrastas, 1440 px | 2,4:1 | ≥ 4,5:1 |
| „Lighthouse“ telefonui, vieša nuoroda | 91, 97 | 90, 97, 91 (mediana 91) |


## Papildomai rasta 1 etape
| ID | Problema | Šaltinis | Prioritetas | Būsena |
|---|---|---|---|---|
| N-01 | Telefone po antrašte matoma horizontali fono siūlė (yra ir G1) | Naujas testavimas | P2 | Ištaisyta: fono viršus švelniai pereina į puslapio spalvą |
| N-02 | 1366×700 lange peržiūros mygtukas „Išbandyti čia“ nukirptas | Naujas testavimas | P2 | Ištaisyta: mygtukai vienoje eilutėje. Papildyta A-04 |
| N-03 | Peržiūroje po nauju pavadinimu galėjo likti ankstesnio darbo vaizdas, kol naujas kraunasi | Kodo peržiūra | P2 | Ištaisyta: kiekvienam darbui kuriamas naujas vaizdas su miniatiūra |
| N-04 | Meniu mygtukas neturėjo `aria-expanded`, puslapyje buvo dvi navigacijos kopijos | Starterio testai | P2 | Ištaisyta: viena navigacija |
| N-05 | Projekto puslapio nuoroda „Kitas darbas“ eina per visus darbus, ne pagal filtrą | Kodo peržiūra | P3 | Palikta: puslapis atidaromas ir tiesiogiai, filtro ten nėra. Spręsti 2 etape |
| N-07 | Parduotuvių dalies tekstas telefone 3,0–3,2:1, kompiuteryje 4,47:1 | Naujas testavimas | P1 | Ištaisyta: patamsintas fonas; testas @contrast |
| N-08 | Telefone be AVIF palaikymo (senesni „Safari“) pradžioje rodytas kompiuterio fonas | WebKit testas | P2 | Ištaisyta: pridėtas WebP telefono fonas; testas @images |
| N-09 | G2 taisymo metu atsirado klaidingas meniu mygtuko `aria-expanded` | Starterio `gate` | P1 | Ištaisyta prieš paskelbimą; testas @navigation |
| N-10 | Perjungus kalbą projekto puslapyje ir vėliau paspaudus „Noriu panašios“ prie kito darbo, formoje likdavo ankstesnis (1 etapo klaida) | 2 etapo testas | P1 | Ištaisyta: kalbos žymė rašoma tik puslapiuose su forma; testas @stories |
| N-11 | Perbrauktas šrifto nulis prie kainų atrodė kaip išbraukta suma | 2 etapo peržiūra | P2 | Istorijose ištaisyta; likusi svetainė – 3 etapas |
| N-06 | Gyvos svetainės pačios turi įėjimo animacijas, todėl pirmą sekundę jų tekstas gali atsirasti dalimis | Naujas testavimas | P3 | Ne IDENTO klaida; projektų kodas nekeičiamas |

## Nepriklausomo audito radiniai (2026-12-29, `qa-reviewer`; P0 ir P1 nerasta)
| ID | Problema | Prioritetas | Būsena |
|---|---|---|---|
| A-01 | Po „Pašalinti“ pakartotas „Noriu panašios“ nebeveikia (G2 klaida) | P2 | Ištaisyta; testas A-01 |
| A-02 | Antrą kartą paspaudus „Aptarti parduotuvę“ lieka senas pasirinkimas (G2 klaida) | P2 | Ištaisyta; testas A-02 |
| A-03 | Pradžios paslaugų tekstas blunka dar matomas (yra ir G1) | P2 | Ištaisyta: blukimas pašalintas, lakštas tiesiog uždengia; testas A-03 |
| A-04 | Žemame lange peržiūros veiksmai pasislėpę | P2 | Ištaisyta: pagrindiniai mygtukai visada matomi; testas A-04 |
| A-05 | Tarpas neaktyvuoja „Išbandyti čia“ projekto puslapyje | P2 | Ištaisyta: elementas – paprasta nuoroda, veikia Enter |
| A-06 | 320 px plotyje ženklas susitraukia | P2 | Ištaisyta: siauriausiuose ekranuose lieka tik IDENTO; testas A-06 |
| A-07 | 760–1024 px plotyje nukirpti telefonų užrašai | P2 | Ištaisyta: iki 1039 px rūšis rodoma tik prie parduotuvės, kitiems ji lieka kortelėse; testas A-07 |
| A-08 | Registre neužpildytos vietos | P2 | Ištaisyta |
| A-09 | Perkrovus gyva peržiūra virsta vaizdais | P3 | Ištaisyta; testas A-09 |
| A-10 | 844×390 px lange gyvai svetainei lieka mažai vietos | P3 | Ištaisyta; testas A-04 |
| A-11 | Be JavaScript formoje nepaaiškinta, kodėl mygtukas neveikia | P3 | Ištaisyta: pridėtas paaiškinimas |
| A-12 | Nepavykus įkelti, ekranvaizdis atrodo kaip veikianti svetainė | P3 | Ištaisyta: vaizdas išblukintas, virš jo pranešimas |
| A-13 | Kompiuterio versija telefone neįskaitoma | P3 | Paaiškinta tekstu; ar slėpti pasirinkimą – 3 etapas |
| A-14 | „Tie patys žmonės ir piešia, ir programuoja“ – nepatvirtinta | – | 4 etapas, S6 |

## Ankstesnės savininko pastabos
| ID | Pastaba | Būsena |
|---|---|---|
| V-01 | Rodoma sena Kontūro versija | Ištaisyta F etape: 2026-12-24 kadrai |
| V-02 | Per dideli ekranvaizdžiai | Išspręsta G1, išlaikyta |
| V-03 | Ryškios spalvos, milžiniškas logotipas, oranžinė poraštė | Išspręsta G1, išlaikyta |
| V-04 | Abstraktūs tekstai | Iš dalies; galutinai – 4 etapas |
| V-05 | EN kalboje rodomi LT ekranvaizdžiai | Atokiai ir Pulsas turi EN; kitiems – 7 etapas |
| V-06 | Nerealistiški įrenginiai | Išspręsta G1, išlaikyta |
| V-07 | Uždarius peržiūrą puslapis nušokdavo | Išspręsta; testas @history |
| V-08 | Kol kas daugiausia 10 darbų, vėliau 20 ir daugiau | Testuota su 1, 10 ir 20 |

**Išsaugota G2:** šeši telefonai, kompaktiškos poros, abi įrenginių versijos, gyvas išbandymas čia ir naujame skirtuke, Kontūras kaip parduotuvė, natūralios spalvos, mažas ženklas, slinkties animacijos, LT ir EN, „Noriu panašios“, demonstracinių darbų žyma, vienas registras, visi ankstesni prototipai.

## 2 etapas: funkcijų inventorizacija (2026-12-29)
Žymos: **patikrinta šiandien** – pats perėjau gyvoje svetainėje; **iš ataskaitos** – projekto dokumentai, šiandien nekartota; **nerodyti** – netikslu arba nepatvirtinta.

### Kontūras (užrakinta; patikrinta savininkui prisijungus, tema 2026-12-25)
| Funkcija | Būsena |
|---|---|
| Katalogas: 24 prekės ir 6 rinkiniai (30 kortelių), 7 kategorijos, filtras pagal paviršių (ratlankiai – 5 prekės) | Patikrinta šiandien |
| Paieška: „pirstine“ randa plovimo pirštinę (3 rezultatai) | Patikrinta šiandien |
| Prekė: ratlankių valiklis 500 ml 14,90 € → 1 l 22,90 € | Patikrinta šiandien |
| Vedlys: kėbulas 37,90 € (atskirai 42,70 €); ratlankiai su apsauga 40,90 € (45,60 €); kėbulas ir stiklai iki 20 € → stiklų rinkinys 13,90 € | Patikrinta šiandien |
| Rinkinys su 1 l šampūnu: 44,90 € puslapyje, stalčiuje, `/cart.js` ir „Shopify“ kasoje | Patikrinta šiandien; užsakymas nepateiktas, krepšelis išvalytas |
| Nemokamo pristatymo juosta (trūksta 15,10 €) | Patikrinta šiandien |
| Vaizdo įrašas | Padarytas: kompiuteriui 50 s, telefonui 42 s |
| Nuolaida perkant kelis vienodus produktus | **Nerodoma**: senos nuolaidos tebeveikia, puslapis gali rodyti daugiau, nei imama krepšelyje |
| Užsakymo užbaigimas dabartinėje temoje, likučio nurašymas | **Nepatikrinta**, puslapyje neteigiama |

### Ąžuolo Baldai V3
| Funkcija | Būsena |
|---|---|
| Stalo konfigūratorius: mediena, forma, ilgis, plotis, kojos, briauna, apdaila; brėžinys, vietų skaičius, kainos dalys | Patikrinta šiandien, 1440 ir 390 px |
| Kaina: 180 × 90 ąžuolas 1 350 € → 240 cm 1 680 € → riešutmedis 2 260 € → metaliniai rėmai 2 420 € → 100 cm 2 630 € → lakas 2 720 € | Patikrinta šiandien; **briauna ir užapvalinti kampai kainos nekeičia** |
| Telefone brėžinys ir kaina lieka viršuje, kol renkamasi | Patikrinta tik pirmame ekrane; slinkimas – įrašant |
| „Mano projektas“ → užklausa su konfigūracija ir suma | Patikrinta šiandien. Saugoma tik naršyklėje |
| Kambario patikra, dalijimasis nuoroda, medienos palyginimas | Iš projekto testų; adresas su konfigūracija matytas šiandien |
| Užklausos siuntimas | **Demonstracinis**, pati svetainė tai parašo |
| Baldų nuotraukos | Svetainė jas vadina iliustraciniais pavyzdžiais, ne atliktais baldais – IDENTO turi pasakyti tą patį |

### Atokiai
| Funkcija | Būsena |
|---|---|
| Planas: be datų 5 nameliai; birželio 11–13 d., 2 svečiai → laisvi 3 iš 5 | Patikrinta šiandien, LT 1440 ir EN 390 px |
| Kortelė „Šilas“: 2 × 149 € + valymas 30 € = 328 € | Patikrinta šiandien |
| Namelio puslapis su užimtumo kalendoriumi, datos išlieka | Patikrinta šiandien |
| Užklausa su pirtimi 388 €; pabaigoje parašyta, kad niekur neišsiųsta | Patikrinta šiandien |
| Filtras „su šunimi“, siūlomos kitos datos | Iš projekto testų |
| LT ↔ EN | Datos ir svečių skaičius nuorodoje lieka; **užklausos puslapyje namelis į kalbos nuorodą neperduodamas**. Projekto kodas nekeičiamas; IDENTO nerašys, kad išlieka viskas |
| Rezervavimas ir mokėjimas | **Nėra**: tai užklausa, užimtumas ir kainos – pavyzdiniai |

### Kas padaryta
| Puslapis | Pagrindinė demonstracija |
|---|---|
| `/darbai/konturas/`, `/en/work/konturas/` | Pirkimo įrašas su keturiomis dalimis ir trys tikri vedlio atsakymai |
| `/darbai/azuolo-baldai/`, `/en/work/azuolo-baldai/` | Šeši konfigūratoriaus pakeitimai su kainos skirtumu |
| `/darbai/atokiai/`, `/en/work/atokiai/` | Planas keturiems svečių atvejams, kelias nuo datos iki 388 € |

- **Registras:** kadrų aprašai `saltinis/g2/istorijos-kadrai.json`. `node scripts/g2-istorijos.mjs` juos perdaro ir **nepriima kadro, jei ekrane nėra laukiamos kainos** – lieka ankstesnis. Tinka 5 etapo automatikai.
- **Įrašas:** `node scripts/g2-filmas.mjs konturas d --sesija failas`, scenarijus `saltinis/g2/filmai-scenarijai.mjs`. Kontūrui visada reikia savininko prisijungimo.
- **Įrašas filmuotas tikroje parduotuvėje** kadras po kadro, žymeklis pridėtas, tarpai tarp puslapių iškirpti.

### Patikros
- Starterio `gate`: **PASS** – 364 testai praėjo, 0 krito, 30 praleisti (skirti kitam įrenginiui). `gate:final` – 6 etapas.
- WebKit („Safari“ variklis, „Windows“): 72 testai. Pirmą kartą praėjo 68; 4 kritimai buvo testų, ne svetainės, klaidos (per greitas slinkimas, mažesnis ekranas, neperimama įrašo užklausa) – testai pataisyti ir praėjo. Įrašas WebKit groja.
- „Lighthouse“ telefonui, vieša versija, 3 matavimų mediana: Kontūras **95** (80, 99, 95), Ąžuolo Baldai **97** (99, 97, 85), Atokiai **95** (95, 92, 96). Prieinamumas 100, CLS 0, LCP 1,5–2,0 s, 301–407 KB. SEO 58 dėl tyčinio `noindex`.
- Viešoje versijoje įrašas groja ir persuka dalis abiem įrenginių režimais; Ąžuolo Baldų ir Atokių gyvos peržiūros atsidaro.
- Laikinas Kontūro prisijungimo seansas po darbo ištrintas; naujam įrašui savininkas turės prisijungti iš naujo.
- Peržiūros versija: https://ehodazas.github.io/idento-prototipai/g2-2/ (1 etapo versija – /g2/, nepakeista).
- **Nepatikrinta:** tikras telefonas, tikras „Safari“, „Firefox“, ekrano skaityklė.

### 2 etapo audito radiniai (`qa-reviewer`, 2026-12-29; P0 nerasta)
| ID | Problema | Prioritetas | Būsena |
|---|---|---|---|
| E2-01 | Telefone pasirinkus Kontūro ar Atokių atvejį, atsakymas atsirasdavo už ekrano | P1 | Ištaisyta: atsiveria po pasirinkimu; testas |
| E2-02 | Ąžuolo brėžinys žemame ekrane ir 200 % mastelyje uždengdavo pasirinkimus | P1 | Ištaisyta: prilimpa tik aukštesniame nei 700 px ekrane; testas |
| E2-03 | Klaviatūra patekdavo į paslėptus įrašo valdiklius | P1 | Ištaisyta; testas |
| E2-04 | Telefone paspaudus įrašo dalį, jis leidžiamas už ekrano | P1 | Ištaisyta: puslapis grįžta prie įrašo; testas |
| E2-05 | Įrašo klaidos pranešimas už ekrano, nėra kaip pakartoti | P2 | Ištaisyta: pranešimas ant įrašo, mygtukas lieka; testas |
| E2-06 | Du kadrai su perpjauta antrašte | P2 | Ištaisyta |
| E2-07 | Neįskaitomi maži ekranvaizdžiai | P2 | Ištaisyta: Ąžuolo telefonai didesni ir perbraukiami, puslapiai fotografuojami siauresniame lange |
| E2-08 | Kontūro „Trys smulkmenos“ nesubalansuota | P2 | Ištaisyta |
| E2-09 | Atokių planas netelpa į ekraną | P2 | Ištaisyta: aukštis ribojamas pagal ekraną |
| E2-10 | Visų trijų puslapių pradžia per panaši | P2 | Iš dalies: Ąžuolo pradžią veda brėžinys su kaina, įrenginiai perkelti žemyn. Bendra pabaiga (kaip padaryta, „Noriu panašios“) palikta tyčia; vertinti 3 etape |
| E2-11 | Įrašo dalių mygtukai 36 px | P2 | Ištaisyta: 44 px |
| E2-12–14 | Pavieniai LT ir EN tekstai | P2–P3 | Ištaisyta |
| E2-15 | Kontūro kainų nulis perbrauktas ir pačioje parduotuvėje, todėl ekranvaizdžiuose primena išbrauktą kainą | P3 | Projekto kodas nekeičiamas; siūlymas Kontūrui |

## 3.0 etapas (2026-12-30)
| ID | Problema | Šaltinis | Būsena |
|---|---|---|---|
| T-01 | Kontūras: „suma visur ta pati“, nors tikrinti tik konkretūs atvejai | ChatGPT auditas | Ištaisyta LT ir EN: įvardytas patikrintas rinkinys (44,90 €) ir žinomas trūkumas perkant kelis vienodus produktus |
| T-02 | Pradžioje: „rodome tik jos vaizdus“, nors yra įrašas | ChatGPT auditas | Ištaisyta pradžioje, kortelėse, peržiūros lange, LT ir EN |
| T-03 | Atokiai: „svetainė prasideda nuo teritorijos plano“ | ChatGPT auditas | Ištaisyta LT ir EN: planas – namelių paieškos pagrindas |
- Senų teiginių paieška visuose 24 puslapiuose: nerasta.
- Atsarginė kopija: privati saugykla `Ehodazas/idento-studio` (šaltiniai, testai, dokumentai, visos šakos). Prieš įkeliant visa Git istorija patikrinta dėl raktų ir slaptažodžių – nerasta.
- Kontūro nuolaidų neatitikimas aprašytas pagal 2026-12-25 ataskaitą, iš naujo netikrintas.

## „Ąžuolo Baldai“: V3 pakeista nauja versija (2026-12-31)
Savininko sprendimas: vietoj `azuolo-baldai-v3` rodoma https://ehodazas.github.io/azuolo-baldai/. Pakeista `/g3/` ir `/g4-langas/` (LT ir EN): nuorodos, visi kadrai, medienos nuotraukos ir jų autoriai, tekstai, spalvos (miško žalia vietoj bordo), „Lango“ salės vaizdas ir atspindžiai. Šešios konfigūratoriaus kainos patikrintos gyvoje svetainėje – sutampa. Kartu pataisyta sena klaida: įjungus sumažintą judesį, gyva peržiūra kompiuteryje būdavo tuščia. Savininkui patvirtinus, tas pats pakeista ir `/g2-2/` (šaka `g2-2-azuolas`; kitas G2-2 turinys nepaliestas). Ankstesniuose prototipuose (A–G1) lieka V3.

## Alternatyva „Langas“ (2026-12-30)
Peržiūra: https://ehodazas.github.io/idento-prototipai/g4-langas/ (`/en/` – angliškai). Šaka `g3-langas`.

**Nepriklausomas auditas, du ratai (`qa-reviewer`).** Pirmas: 19 radinių, tarp jų P0 – neįskaitomas telefono meniu; išvada „nelenkia G2“. Antras, po taisymų: „jau arti, bet dar nelenkia“, nes trūksta formos, pabaigos langas – kortelė, priartėjimas nukerpa vaizdą. Po antro rato: forma įdėta į langą, priartėjimas centruotas, vaizdai siunčiami tik lankytojui pradėjus rinktis, trijų likusių darbų vaizdai padidinti. **Trečio nepriklausomo vertinimo nebuvo.**

| Liko | Prioritetas |
|---|---|
| Telefonai uždengia apatinį lango trečdalį | P2 |
| Paslaugos ir eiga žemiau – įprasto išdėstymo | P2 |
| Puslapis sunkesnis už G2 (~790 KB kompiuteryje, ~540 KB telefone) | P2 |
| 760–1199 px plotyje užrašas tik prie pasirinkto telefono ir Kontūro | P3 |
| Pakeitus projekto kadrą, reikia perskaičiuoti grindų atspindį | P3 |

„Lighthouse“ telefonui, vieša versija, po 3 matavimus pakaitomis tomis pačiomis sąlygomis: G2-2 – 78, 88, 84 (mediana **84**); „Langas“ – 74, 82, 92 (**82**); „Šešios nišos“ (tik vienas ekranas) – 94, 98, 89 (94). Prieinamumas visur 100, CLS 0. 90 riba šiuose matavimuose nepasiekta nei G2-2, nei „Langui“.

Patikrinta: 14 pločių (320–1920 px), axe viršuje ir apačioje 1440 ir 390 px – 0, visi šeši darbai pele, klaviatūros eilė, lietimas, forma (klaidos, nieko nesiunčia), sumažintas judesys, WebKit (vaizdas ir pasirinkimas). Nepatikrinta: tikras telefonas, tikras „Safari“, „Firefox“, ekrano skaityklė, `gate` ir regresinis rinkinys – šis puslapis dar neįtrauktas.

## 3.1 etapas: eskizai
- Peržiūra: https://ehodazas.github.io/idento-prototipai/g3-eskizai/a/ ir https://ehodazas.github.io/idento-prototipai/g3-eskizai/b/ (`/en/` – angliškai).
- Patikrinta: 320–1920 px (10 pločių), axe 1440 ir 390 px – 0 pažeidimų, visi telefonai atidaro savo darbą pele, klaviatūra pasiekiami visi šeši, telefone tikrinti trys. WebKit – tik vaizdas.
- „Lighthouse“ telefonui, vieša versija, po 3 matavimus pakaitomis (ryšys tuo metu nestabilus): G2-2 – 60, 50, 87; A – 74, 81, 91; B – 91, 97, 86. Tik orientacija: ankstesnė G2 mediana buvo 91, o eskizai yra tik vienas ekranas, ne visas puslapis. Galutinis palyginimas – su pasirinktu variantu.
- Lėtas ryšys, kompiuteris, vienas matavimas: šeši telefonai matomi G2-2 po 5,8 s, A ir B – po 1,7 s (taip pat orientacija). Atidėtų vaizdų pirmame ekrane nėra; sumažinto judesio režime animacijų nėra.
- Nepatikrinta: tikras telefonas, regresiniai testai ir `gate` – jie bus leidžiami pasirinktam variantui.

## Žinomi apribojimai
- `Esc` neveikia, kol klaviatūra yra įterptoje kitos kilmės svetainėje (BUG-13).
- Jei svetainė uždraustų rodymą iframe (`X-Frame-Options`), naršyklė to nepraneštų. Dabartinės penkios svetainės to nedraudžia; po 9 s vis tiek pasiūloma nauja kortelė tik tuomet, kai puslapis dar neįsikrovęs.
- „WebKit“ versija „Windows“ sistemoje nerodo 3D. Tikras „Safari“ ir tikras telefonas **nepatikrinti**.
- Playwright „Firefox“ šiame kompiuteryje nepasileidžia, todėl „Firefox“ **nepatikrinta**.
- Išjungus JavaScript peržiūros, filtrų ir formos nėra; turinys ir nuorodos lieka.

## Būsimi etapai (tik registruota)
**2. Projektų istorijos:** išsamūs Kontūro, Ąžuolo Baldų ir Atokių puslapiai · vidinių puslapių vaizdai · funkcijų demonstracijos · problema, sprendimas, dizaino argumentai · trumpi optimizuoti vaizdo įrašai, jei verta.
**3. Ribotas dizaino tobulinimas:** mažiau pasikartojančių darbų pradžioje · kompaktiškesni projektų puslapiai · atskirų projektų atmosfera · darbo eigos ikonėlės · mažiau tuščių vietų (Paslaugos, Studija) · tipografijos hierarchija · kontaktų mygtukas antraštėje.
**4. Tekstai ir komercinė pusė:** natūralūs LT ir EN terminai · paslaugų struktūra („Dvi paslaugos“ – silpna H1) · kainos pagal S5 · tikri kontaktai ir atsakymo terminai · sąžiningas studijos pristatymas (S6) · priežiūra, nuosavybė, perdavimas · tikras formos siuntimas su patikra serveryje ir apsauga nuo šlamšto. Jokių išgalvotų klientų, atsiliepimų, darbuotojų ar skaičių.
**5. Projektų atnaujinimas:** kadrai po sėkmingo paskelbimo · kasdienė patikra · LT ir EN kartu · paskutinis geras kadras · tuščio ar klaidingo kadro atmetimas · GitHub automatika (reikia leidimo) · po kadrų paleisti ir `g2-miniatiuros.mjs`. Kontūras – ranka, kol užrakintas.
**6. Auditas ir paleidimas:** `gate:final` · veikianti forma · privatumo tekstas · domenas, hostingas · sitemap, canonical, hreflang, robots, 404 · Open Graph · struktūriniai duomenys neapsimetant juridiniu asmeniu · saugumo antraštės · galutinis prieinamumas ir našumas.
**7. Užsienio rinka:** EN Kontūras, Ąžuolo Baldai, Vitra, Vetora (kiekvienam atskiri testai) · tikrų klientų darbai. Paleidimo Lietuvai neblokuoja.

## Telefono patikra (atlieka savininkas, ~10 min.) – **dar neatlikta**
Nuoroda: https://ehodazas.github.io/idento-prototipai/g2/
Pirmiausia įrašykite: telefono modelis ____ · sistema ir versija ____ · naršyklė ____
| # | Ką padaryti | Ko laukti | Gerai / blogai |
|---|---|---|---|
| 1 | Atidaryti G2 lietuviškai, tada paspausti EN | Telefonų ekranai niekada nebūna tušti balti; EN kalboje Atokiai ir Pulsas angliški | |
| 2 | Pirštu perbraukti telefonus, atidaryti tris skirtingus | Atsidaro būtent tas darbas, kurį palietėte; „Atgal“ uždaro peržiūrą | |
| 3 | Lėtai slinkti per „Atrinkti darbai“ ir „Nuo pirmo pokalbio“ | Kortelės telpa į ekraną, niekas nenukirpta ir nejuoduoja | |
| 4 | Atokiai → „Išbandyti čia“ → „Kompiuteris“ → „Telefonas“ → „Uždaryti“ | Tekstas skaitomas, vaizdai nesidubliuoja, grįžtate į tą pačią vietą | |
| 5 | „Darbai“ → „Elektroninės parduotuvės“ → Kontūras; tada „Interneto svetainės“ → perversti kelis | Prie Kontūro rodyklių nėra; tarp svetainių Kontūras nepasirodo | |
| 6 | „Kontaktai“: įrašyti vardą ir sakinį, paspausti EN, tada LT | Tekstas lieka; po „Išvalyti formą“ dingsta | |
