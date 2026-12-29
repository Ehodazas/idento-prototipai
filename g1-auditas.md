# IDENTO G1 – dokumentacija auditui

Ištrauka iš projekto DESIGN.md.

## G1 „Skaitmeninė ekspozicija“ (2026-12-29) – laukia savininko patvirtinimo
**Mintis:** galerijos siena dienos šviesoje. Šeši telefonai su tikrais darbais atremti į sieną ant akmens atbrailos. Pasirinktas darbas pakyla, atsisuka į lankytoją ir nuspalvina šviesą aplink save. Slenkant diena virsta vakaru: svetainės – dienos šviesoje, parduotuvės ir kontaktai – vakare. Lankytojo klausimas: „Ar jie moka padaryti tai, ko man reikia?“
**Ženklas:** IDENTO, kurio I pasvirusi ir atsirėmusi į D, kaip telefonas į sieną. „Favicon“ – ID.
Passport: V6 M6 D4. Atbraila ir atrama kartojasi: ženklas, pradžia, darbų kortelės, paslaugos, eiga, peržiūra, projekto puslapis, kontaktai.

### Trys pradžios eskizai (`prototipai/g1/eskizai/`)
| | A Grafitas ir šviesa | B Architektūrinė studija | C Gyva skaitmeninė medžiaga |
|---|---|---|---|
| Kompozicija | simetriška, telefonai lanku ant scenos | įstriža atbraila, antraštė kairėje | vėduoklė dešinėje, tekstas apačioje |
| Medžiaga | tamsus metalas, šviesa iš viršaus | tinkas, akmuo, saulės ruožai | judantis metalas (WebGL) |
| Šriftas | Geist | Hubot Sans, išplėsta | Wix Madefor Display |
| Vertinimas | tvarkinga, bet panašu į Vizible, Evolvia, WebAstro (visos tamsios) | savičiausia, darbai ryškiausi, šešėliai tikri | gražu, bet fonas konkuruoja su darbais, šeštas telefonas nukirptas, didžiausia kaina |
- **Pasirinkta B.** Iš A paimta vakaro šviesa (parduotuvės, kontaktai), iš C – šviesos reakcija į pasirinktą darbą.
- Šriftai palyginti „Kuriame svetaines…“ eilutėje: Geist, Onest, Hanken Grotesk, Hubot Sans, Red Hat Display, Wix Madefor, SUSE, Schibsted, Plus Jakarta, Reddit Sans, Host, Sora, Gabarito, Figtree, Albert, Outfit. Hubot Sans (OFL, GitHub): vienaaukštė „a“, pločio ašis, visos lietuviškos raidės; vienas failas antraštėms (112 %) ir tekstui, 53 + 19 KB. Nė vienoje mūsų ar tirtoje svetainėje jo nėra; Instrument Sans naudoja Vizible, Evolvia, WebAstro, Raktas.
- Spalvos: siena #E6E4DD, #F3F1EA, tekstas #1D2624, veiksmo žalia #2F5A4B, vakaras #14181A ir #F0EEE7; darbų tonai – tik nišose.

### Tyrimas G (2026-12-29)
| Šaltinis | Pamatyta (verified) | Pritaikyta savaip |
|---|---|---|
| https://webastro.lt/en/ | Kompiuteris ir telefonas kartu, darbas keičiasi su aprašymu, „Build similar“ ir „Visit live“ | „Noriu panašios“ perkelia darbą į užklausą; pora visur |
| https://madebyshape.co.uk/work/ | Kategorijos su kiekiais, dviejų stulpelių paslinkti darbai (kadruose vaizdai dar nebuvo įkelti) | Du paslinkti stulpeliai, trys filtrai su adresu |
| https://clay.global/work/web | Ramus baltas fonas, H1 74 px, kategorijų sąrašas, vaizdas nišoje | Įrenginiai nišose, tekstas po jomis |
| https://www.evolvia.lt/ | Įrenginių rėmai, eiga kaip sąrašas, tamsu | Rėmai savi; eiga – penki piešiniai ant atbrailos |
| https://vizible.lt/ | Sfera ir tekstinis darbų sąrašas, daug tuščių plokštelių | Visi šeši darbai matomi ir pasirenkami iškart |
| https://studiofreight.com/work/ | Daug darbų viename ekrane (F etapas) | Trijų stulpelių katalogas |
| https://eastframe.lt/en | Pradžioje įkėlimo ekranas, žemiau spalvotos plokštės | Be įkėlimo ekrano |
- Neatverta šiame etape: Anemo, IdoWebs, Geisleris, Veiki, Flair, Rekos, Belownil, k.studija, Digital Acid, NorthSpace, Lusion, AREA 17, Humaan, Buzzworthy, Koto (remtasi užduoties išvadomis – assumption).

### Vartotojo kritika → sprendimas
| Kritika | G1 |
|---|---|
| Per dideli ekranvaizdžiai, vienas darbas per visą ekraną | Kortelė ≈ 45 % pločio, ekranas joje ≈ 30 %; matomi du darbai |
| Ryški žalia ir rožinė | Neutrali siena, prislopinti tonai |
| Milžiniškas IDENTO | Ženklas tik viršuje ir poraštėje, 22 px aukščio |
| Oranžinė poraštė | Vakaro grafitas, keturi stulpeliai |
| Neišskirtinė tipografija | Hubot Sans, H1 62 px, H2 iki 52 px |
| Abstraktūs terminai | Konkretūs sakiniai; F1 „iš geriausios pusės“ atsisakyta |
| LT ekranvaizdžiai EN kalboje | Atokiai ir Pulsas turi EN kadrus ir nuorodas; kiti keturi anglų versijos neturi – pažymėta „Website in Lithuanian only“ |
| Nerealistiški įrenginiai | 3D telefonai su metalo briauna, kompiuteris su lankstu; šešėliai suskaičiuoti pagal tą pačią geometriją |
| F2: uždarius peržiūrą puslapis nuslinkdavo | Grįžtama į tą patį elementą ir tą pačią vietą, ir perjungus darbą; yra testas |

### Kaip padaryta
- `saltinis/g/scena.json` – viena geometrija ir CSS telefonams, ir šešėliams (`scripts/g-scena.mjs`, savas šviesos skaičiavimas Node, be Blender ir bibliotekų).
- `saltinis/g/` – registras, versijos, tekstai, puslapiai, stilius, programa; `scripts/g-build.mjs` → 24 puslapiai (LT ir EN: pradžia, darbai, 6 projektai, paslaugos, studija, kontaktai, 404).
- Telefono kadras 390×800 + 44 px būsenos juosta svetainės spalva – ekranvaizdis neapkarpytas ir neištemptas; kompiuterio – 1440×900.
- Gyva svetainė veikia įrenginio ekrane: kompiuteris 1440 px, telefonas 390 px, vienas iframe tik paprašius.
- KONTŪRO paslaugos dalyje – tikri parduotuvės ekranai (12-24 ir 12-25).
- Judesys: užvesto telefono pakėlimas 0,55 s; telefonas perskrenda į peržiūrą 0,52 s; kortelių įrenginiai susistumia ir saulės ruožas slenka per nišą (`view()`); parduotuvių lakštas užslenka ant svetainių lakšto (F3 principas); eigos piešiniai išryškėja. Sumažintas judesys – būsenos iškart. Technika – CSS ir WAAPI, bibliotekų nėra (eskize C – WebGL). Allowed patterns: none. Motion pass: pagal `animate`; eiliškumas peržiūroje – pagal `choreograph` taisykles, atskirai nekviestas.

### Patikros G1 (2026-12-29; `gate:final` nevykdytas – jis po patvirtinimo)
- Sąveikos: Chromium LT ir EN, kompiuteris 42/42, telefonas 43/43; WebKit LT 42/42 ir 43/43; viešai Chromium LT 42/42 ir 43/43. Vieną kartą EN kompiuteryje ir vieną kartą viešai „kitas darbas“ nespėjo per 0,9 s – perjungimas pagreitintas (vietoje ~1,3 s → ~0,8 s testinėje naršyklėje be vaizdo plokštės), pakartota be klaidų.
- „WebKit“ versija „Windows“ sistemoje nerodo 3D (tai patvirtinta ir atskiru paprastu bandymu), todėl telefonų erdvė tikrame „Safari“ **nepatikrinta**; be 3D telefonai rodomi plokšti ir veikia.
- 320, 375, 390, 430, 768, 1024, 1366, 1440, 1920 px, 9 puslapiai: perpildymo nėra (320 px „Paslaugos“ buvo 9 px – ištaisyta), H1 ir CTA pirmame ekrane. 200 ir 400 % mastelis patikrintas kaip 720 ir 360 px plotis. axe: 0 pažeidimų 9 puslapiuose ir peržiūroje (390 ir 1440).
- Be JavaScript tekstai, vaizdai ir nuorodos lieka; peržiūra tampa projekto puslapiu. Forma be JavaScript nesiunčiama.
- 1, 10, 20 darbų: pradžioje iki šešių, kataloge visi, klaidų nėra.
- Kadrų automatika vietoje: `g-kadrai.test.mjs` 5/5 (LT ir EN, ta pati versija, ne ta kalba, HTTP 500, nauja versija). Debesyje neįjungta.
- Lighthouse telefonui, viešas adresas, 3 matavimai: 98, 97, 86 – **mediana 97**; prieinamumas 100, geroji praktika 100, CLS ≈ 0, 198 KB. SEO 58 tik dėl tyčinio `noindex`.
- Nepatikrinta: tikri telefonai, Firefox (Playwright versija šiame kompiuteryje nepasileidžia), ekrano skaityklė, kontrastas virš nuotraukos matuotas tik akimis, naršyklė, kurioje iframe tikrai blokuojamas.

### Nepriklausomas vertinimas (`qa-reviewer`, du kartai)
| Kriterijus | 1 kartas | 2 kartas |
|---|---|---|
| Vizualinė kokybė /20 | 13 | 14 |
| Darbų pateikimas /20 | 14 | 15 |
| Patogumas /15 | 9 | 11 |
| Identitetas /15 | 10 | 12 |
| Tipografija /10 | 7 | 7 |
| Komercinis aiškumas /10 | 6 | 6 |
| Technika /10 | 5 | 5 |
| **Iš viso** | **64** | **70** |
- Po antro karto dar ištaisyta: vakaro lakštas nebeperpjauna antraštės (tekstas prieš tai išnyksta), pakeltas telefonas nebeuždengia kaimyno, Tab lieka peržiūroje, kraštinių telefonų užrašai telefone, „Lighthouse“ išmatuotas. Iš naujo nevertinta.
- F2 tuo pačiu vertintoju, bet kitame pokalbyje, gavo 73 – balai tarp pokalbių tiesiogiai nelyginami.
- Likę: vienintelė parduotuvė užrakinta; nėra kainos gairių ir kontaktų (laukia savininko); keturi darbai neturi EN versijos; pradžios puslapyje tie patys šeši darbai matomi du kartus; šviesos ruožų kraštai arti žiūrint šiek tiek grūdėti; eigos vaizdeliai maži.

### Prieš komercinį paleidimą
Patvirtinti kryptį → atrakinti Kontūrą arba nuspręsti dėl jo → kontaktai, užklausų gavėjas ir formos paslauga su apsauga nuo šlamšto → privatumo tekstas → kainos sakinys → EN versijos keturiems projektams (atskiras leidimas) → tikri telefonai ir „Safari“ → automatikos 1 etapas → `gate:final`, saugumo patikra, registro eilutė.


