# IDENTO – F1, F2, F3: dokumentacija auditui

Ištrauka iš projekto DESIGN.md.

## F etapas: trys kryptys F1, F2, F3 pagal E2 „Kaladę“ (2026-12-29)
Savininko sprendimas: E2 funkcijos patvirtintos (šeši telefonai pirmame ekrane, tiesioginis pasirinkimas, peržiūra, poros, gyva svetainė). E2 logotipas, spalvos, šriftai ir stilius – ne. Laimėtoją renka savininkas.

**Bendra mintis:** ta pati kaladė trijose fizinėse aplinkose – stovi salėje, guli ant stalo, kabo prie stiklo. Lankytojo klausimas: „Ar jie moka sukurti ką nors, kas tiktų mano verslui?“

| | F1 „Salė“ | F2 „Stalas“ | F3 „Stiklas“ |
|---|---|---|---|
| Idėja | Betoninė salė su viena šviesa; atversto darbo spalva apšviečia salę | Dizainerio stalas dienos šviesoje; darbai – atspaudai ant spalvoto popieriaus | Briaunotas stiklas: užuomina tampa aiškiu vaizdu ten, kur lankytojas žiūri ar kažką padaro |
| Pirmą ekraną valdo | gili erdvė ir šviesos ruožas | šeši lapai ir didelė antraštė | darbų lankas virš antraštės |
| Kompozicija | įstriža eilė gilyn; darbai – šeši salės kampai per visą plotį | 12 stulpelių, asimetrija, trys besikeičiantys išdėstymai | panorama viršuje, tekstas apačioje; spalvoti lakštai užslenka vienas ant kito |
| Šriftai (OFL, savi failai, LT ir EN raidės) | Commissioner, kaltinių raidžių forma (FLAR 100), 300–600 | Montagu Slab 300 + TASA Orbiter | Funnel Display + Funnel Sans |
| Spalvos | šilta tamsi #1D1817, #F4E9DA, šviesi betono siena paslaugoms | #ECEBE7, #17171A, tamsiai raudona #B3123A, popieriaus tonai iš darbų | nėra vienos: puslapis perima atversto darbo spalvą; ramybėje #F1F4F5 ir #12323A |
| Medžiaga | suskaičiuotas betonas ir saulė (nuotraukos nenaudotos) | popierius, lango šešėlis, natūralūs šešėliai | lęšio lūžis drobėje iš tikrų darbų vaizdų |
| Judesys | šviesa: ekranai įsižiebia ir atsisuka, ruožas pereina per eigos žingsnius | svoris: lapas pakeliamas, padedamas, išsitiesina | skaidrėjimas: k 1 → 0 |
| Peržiūra | užtemusi salė, ekranas nušviečia langą projekto spalva | lapas pakeliamas nuo stalo | vaizdas išryškėja už stiklo |
| Ženklas | trys gilumon stovinčios plokštės | „i“ taškas – pakrypęs popieriaus lapas | D raidė per stiklo briaunas |
- Skirtumų testas: 6 iš 6 požymių. Registras: nė vieno iš šių šriftų, betono, stalo ar stiklo motyvo jame nėra; F1 tamsus, bet be nuotraukos su gradientu.
- Passport: F1 V7 M7 D3; F2 V7 M5 D4; F3 V8 M7 D3.

### Tyrimas F (S18–S39, 2026-12-29, 1440 ir 390 px, formos nesiųstos)
| Šaltinis | Kas pamatyta (verified, jei nenurodyta kitaip) | IDENTO problema → savas sprendimas |
|---|---|---|
| https://raktas.studio/ | Šviesi, vienas 3D raktas-objektas, H1 72 px Instrument Sans; telefone slapukų langas uždengia antraštę | Reikia vieno motyvo → kiekvienoje kryptyje viena medžiaga, kuri kartojasi visur |
| https://mingo.lt/ | Tamsi, violetinės dėmės, žvaigždės, H1 81 px, skaičių juosta | Tokio AI fono vengiame → fonas arba suskaičiuota erdvė, arba tikri darbai |
| https://site.lt/ | Pieštas kalnų fonas, H1 88 px, paslaugų plytelės | Fonas gali būti savas → F1 salė; bet antraštė nededama ant ryškios dalies |
| https://studiofreight.com/work/ | „Grid / List / Zoom“, žodis 144 px | Katalogas augs → vienas registras, trys katalogo vaizdai (eilutės, tinklelis, spalvotos juostos) |
| https://www.buildinamsterdam.com/cases | Tankus vaizdų tinklelis, kiekvienas darbas su savo fotografija; slapukų langas uždengia viską | Darbų spalvos turi likti → popieriaus ir salės tonai imami iš darbo |
| https://studionaam.com/projects/faber/ | Ilgas (17 300 px) pasakojimas; pradžioje juodas įkėlimo ekranas | Istorija be laukimo → trumpas projekto puslapis, H1 iškart |
| https://cuberto.com/ | Išmatuota: H1 81 px Suisse, 11 vaizdo įrašų; mūsų kadruose puslapis liko baltas, vizualiai neįvertinta | Neutralus fonas → F2 |
| https://obys.agency/about | Juodas kadras, viskas drobėje; vizualiai neįvertinta | Drobė negali būti vienintelis turinys → F3 po drobe visada yra tikras vaizdas |
| https://studija4d.lt/ | Pirmame ekrane 3D darbų karuselė, sukasi pati, su pauze; H1 žemiau | Artimiausias funkcinis atitikmuo → mūsų H1 viršuje, visi šeši darbai matomi iškart, niekas nesisuka pats |
| https://oliman.lt/ | Tamsi, žalsvas 3D žiedas, H1 94 px, citrininis CTA | Dekoratyvaus 3D nenaudojame |
| https://elegance.lt/ | H1 112 px, juoda ir geltona, tekstas kertasi su fonu | Didelė antraštė tik ramiame plote |
| https://wstudio.lt/ | H1 64 px, trys centruoti teksto stulpeliai su kainomis | Paslaugos – vieno sakinio paaiškinimas ir sąrašas |
| https://sumanistudija.lt/, https://makus.lt/ | Ryški, linksma vietinė kalba; Makus rodo nemokamą prototipą | Aiškus pasiūlymas vietos kalba, bet be nepatvirtintų pažadų |
| https://www.orca.lt/, https://digitalbrothers.lt/ | Seni šablonai: poligoninis fonas, tamsi biuro nuotrauka | Vengti |
| https://www.webtool.lt/ | Telefone tamsi su violetine šviesa; kompiuteryje neatsidarė per 12 s | – |
| https://arken.studio/ | Didžiulis raudonas pavadinimas, pilka erdvė | Charakteris iš ženklo; mes nepildome ekrano pavadinimu |
| https://dogstudio.co/, https://unseen.co/ | Mūsų kadruose tik įkėlimo ekranas arba kadras nepavyko; neįvertinta | Be įkėlimo ekrano |
- https://avstudio.lt/ yra juvelyrikos pardavėjas, ne svetainių studija. https://cartelle.com/ rodo „Coming soon“. Locomotive šiame kompiuteryje lūžta (S11). Vizible ir Evolvia – S1, S2, iš naujo netirtos.

### Judesio planas F
| Vieta | F1 | F2 | F3 |
|---|---|---|---|
| Pirmas ekranas | H1 iškart, be įėjimo | tas pats | tas pats |
| Kaladė | plokštė atsisuka, salė nusidažo 0,9 s | lapas pakyla ir išsitiesina | telefonas priartėja, briaunos persiverčia nuo žymeklio 0,7 s |
| Slinkimas | ekranai atsisuka ir įsižiebia, `view()` | lapai padedami, lango šviesa pasislenka | vaizdai skaidrėja; lakštai `sticky` |
| Peržiūra | auga iš darbo vietos 0,52 s | lapas 0,46 s | skaidrėjimas 0,64 s |
| Eiga | šviesos ruožas per žingsnį | be judesio | penkios to paties vaizdo aiškumo pakopos |
| Kontaktai | – | formos lapas padedamas | IDENTO už stiklo skaidrėja pildant formą |
| Sumažintas judesys | būsenos iškart | iškart | viskas aišku, stiklas stovi |
- Technika: CSS, WAAPI, 2D drobė; bibliotekų nėra. Drobė piešiama tik kai kas nors keičiasi. Allowed patterns: none.
- `animate` naudotas; `choreograph` atskirai nekviestas – judesiai po vieną, eilės nereikia.

### Failai F
- `saltinis/f/` (dalys, tekstai LT ir EN, f1–f3, pagrindas, `priedas.json` – tonai ir dizaino logika), `scripts/f-build.mjs`, bendra logika `prototipai/f-bendra/bendra.js` (redaguojama ten). Projektai – iš D4 registro, kadrai – iš `prototipai/d4/ekranai/`.
- Puslapiai kiekvienai krypčiai: pradžia, visi darbai, 6 projektų puslapiai, LT ir EN (16). `canonical`, `hreflang`, `noindex`.
- Trys pakopos: miniatiūra → langas (80 % pločio, telefone visas ekranas) → gyva svetainė naujame skirtuke, įterpta tik paprašius, arba projekto puslapis.
- F1 salės vaizdai sugeneruoti savo šviesos skaičiavimu (Node, `scripts/f1-sale.mjs`), F2 lango šešėlis – `scripts/f2-langas.mjs`.
- Registro `status: "client"` jau palaikomas („Kliento projektas“); atskiros tuščios klientų skilties nėra.

### Patikros F (2026-12-29; gamybinis gate nevykdytas – jis pasirinktai krypčiai)
- Sąveikos: Chromium LT 246/246 (kompiuteris 39, telefonas 43 kiekvienai krypčiai), WebKit LT 246/246; EN: F1 kompiuteris 39/39, F2 kompiuteris 39/39, F3 telefonas 43/43. WebKit klaviatūra tikrinta tiesioginiu fokusu, nes Tab ten pagal nutylėjimą praleidžia nuorodas.
- 320, 375, 390, 430, 768, 1024, 1440, 1920 px: perpildymo nėra, H1 ir CTA pirmame ekrane (telefonai tikrinti 640–720 px aukščio). axe: 0 pažeidimų (pradžia, darbai, projektas, peržiūra; 390 ir 1440). Be JS matomi visi darbai.
- 1, 10 ir 20 darbų: pradžioje daugiausia šeši, kataloge visi, klaidų nėra (20 darbų telefone ≈ 8–9 ekranai, filtrai atsiras vėliau pagal `data-type`).
- Kadrų automatika: `kadrai.test.mjs` 6/6 vietoje. „GitHub Actions“ nepaleista – reikia leidimo (`automatika/PLANAS.md`).
- Lighthouse mobiliai, vietinis serveris, po vieną matavimą (ne mediana): F1 82 ir 89, F2 92, F3 98; prieinamumas 100; CLS 0. F1 silpniausias dėl 3D ir salės vaizdo.
- Kontrastas ant vaizdų ir drobės vertintas akimis – axe jo nematuoja.
- Nepatikrinta: tikras telefonas, Firefox, ekrano skaityklė, 200–400 % mastelis, tikrai blokuojamas iframe (yra laiko ribos žinutė ir nuolatinė nuoroda). Escape neveikia, kol fokusas gyvos svetainės viduje; mygtukas „Uždaryti“ matomas.

### Nepriklausomas vertinimas (`qa-reviewer`, du kartai)
| Kriterijus | F1 | F2 | F3 |
|---|---|---|---|
| Vizualinė kokybė /20 | 14 – spalvota šviesa padeda, bet sunkoka | 14 – švaru; pastebėtas nukirptas lapas (po to pataisyta) | 13 – laiko spalvų juostos |
| Darbų pateikimas /20 | 14 – dideli | 15 – lengviausia perskaityti | 12 – geri stovint, slenkant buvo suskaidyti (po to pataisyta) |
| Patogumas /15 | 11 – ilga H1 telefone | 12 – aiškus sąrašas | 10 |
| Savitumas /15 | 10 | 10 – vėduoklė pažįstama | 11 – briaunotas stiklas |
| Tipografija /10 | 6 – plona, vienoda | 8 – savitas serifas | 8 |
| Komercinis aiškumas /10 | 7 | 7 | 6 – nėra įrodymų |
| Technika /10 | 7 | 7 | 5 – drobė |
| **Iš viso** | **69** (pirmą kartą 65) | **73** (73) | **65** (54) |
- Balai skirti iki paskutinių F2 ir F3 pataisų; po jų nepervertinta.
- Vaidmenys: kūrybos vadovas – F2 nuosekliausia, F1 nuotaika svarbesnė už turinį; dizaineris – F2 greičiausiai perskaitoma; programuotojas – F2 lengviausia prižiūrėti, F3 drobė jautriausia; įmonės savininkas – F2 kelia pasitikėjimą, F1 atrodo brangiai; parduotuvės savininkas – visose trūksta išbandomos parduotuvės; lankytojas – F2 supranta greičiausiai; telefono vartotojas – F2 tankus pirmas ekranas, geras sąrašas; auditorius – meniu fokusas ištaisytas.
- Likę: kainos gairių ir kontaktų nėra (laukia savininko); Kontūras užrakintas; F1 šoninės plokštės sunkiau įskaitomos; F3 eigos vaizdai kartojasi; F2 telefone apatiniai lapai nukirsti.
- **Rekomendacija: F2.** Darbai skaitomi geriausiai, techniškai paprasčiausia, tinka plačiausiam verslų ratui. Jei svarbiausia įspūdis per pirmas sekundes – F1. Kryptys nesujungtos.

