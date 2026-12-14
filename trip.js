// Trip data. Edit this file to change the plan; index.html and app.js read it.
// Coordinates are [longitude, latitude] and are approximate.
// PUBLIC SITE: keep booking numbers, phone numbers, full names and to-dos out of this file.

const gm = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

window.TRIP = {
  title: 'Central Europe winter trip',
  start: '2026-12-16',
  end: '2026-12-26',

  // kind: hotel | sight | market | stop
  places: {
    fra: { n: 'Frankfurt Airport (FRA)', k: 'stop', ll: [8.5622, 50.0379] },
    hfr: { n: 'Hampton by Hilton City Centre Messe', k: 'hotel', ll: [8.6470, 50.1097] },
    rom: { n: 'Römerberg Christmas market', k: 'market', ll: [8.6821, 50.1105] },
    sta: { n: 'Städel Museum', k: 'sight', ll: [8.6741, 50.1029] },
    eis: { n: 'Iron Bridge (Eiserner Steg)', k: 'sight', ll: [8.6847, 50.1079] },
    zei: { n: 'Zeil shopping street', k: 'sight', ll: [8.6857, 50.1143] },
    nue: { n: 'Nuremberg Christmas market', k: 'market', ll: [11.0775, 49.4540] },
    stg: { n: 'Stages Hotel Prague', k: 'hotel', ll: [14.4958, 50.1044] },
    chb: { n: 'Charles Bridge', k: 'sight', ll: [14.4114, 50.0865] },
    ots: { n: 'Old Town Square market', k: 'market', ll: [14.4213, 50.0875] },
    par: { n: 'Pařížská Street', k: 'sight', ll: [14.4190, 50.0905] },
    cas: { n: 'Prague Castle & St. Vitus', k: 'sight', ll: [14.4005, 50.0909] },
    gol: { n: 'Golden Lane', k: 'sight', ll: [14.4037, 50.0921] },
    ckc: { n: 'Český Krumlov Castle', k: 'sight', ll: [14.3175, 48.8127] },
    cks: { n: 'Český Krumlov Christmas market', k: 'market', ll: [14.3152, 48.8106] },
    hil: { n: 'HiLight Suites', k: 'hotel', ll: [16.3803, 48.2014] },
    nas: { n: 'Naschmarkt', k: 'sight', ll: [16.3625, 48.1985] },
    sch: { n: 'Schönbrunn Palace', k: 'sight', ll: [16.3122, 48.1849] },
    fre: { n: 'Freyung market', k: 'market', ll: [16.3650, 48.2116] },
    amh: { n: 'Am Hof market', k: 'market', ll: [16.3683, 48.2108] },
    spi: { n: 'Spittelberg market', k: 'market', ll: [16.3540, 48.2033] },
    ste: { n: "St. Stephen's Cathedral", k: 'sight', ll: [16.3731, 48.2085] },
    sac: { n: 'Café Sacher', k: 'sight', ll: [16.3699, 48.2039] },
    bel: { n: 'Upper Belvedere', k: 'sight', ll: [16.3809, 48.1915] },
    rat: { n: 'Rathausplatz market', k: 'market', ll: [16.3572, 48.2108] },
    vie: { n: 'Vienna Airport (VIE)', k: 'stop', ll: [16.5697, 48.1103] }
  },

  // Public transport alternative for each ride, keyed like SEGS ('from-to'). c: city for the how-to box.
  transit: {
    'fra-hfr': { c: 'Frankfurt', t: 'S8 or S9 to Hauptbahnhof (about 12 min), then any S3–S6 two stops to Messe and a 5 min walk. About 35 min.' },
    'hfr-fra': { c: 'Frankfurt', t: '5 min walk to Messe, any S3–S6 two stops to Hauptbahnhof, then S8 or S9 to the airport. About 35 min.' },
    'fra-rom': { c: 'Frankfurt', t: 'S8 or S9 straight to Hauptwache (about 15 min), then an 8 min walk to the Römer. About 25 min.' },
    'rom-hfr': { c: 'Frankfurt', t: '8 min walk to Hauptwache, any S3–S6 to Messe (about 6 min), then a 5 min walk. About 25 min.' },
    'hfr-sta': { c: 'Frankfurt', t: 'S-Bahn from Messe to Hauptbahnhof (3 min), then a 15 min walk over the Holbeinsteg footbridge. About 25 min.' },
    'zei-hfr': { c: 'Frankfurt', t: 'Any S3–S6 from Hauptwache or Konstablerwache to Messe (about 8 min), then a 5 min walk. About 20 min.' },
    'stg-chb': { c: 'Prague', t: 'Metro B from Českomoravská (next to the hotel) to Můstek, metro A one stop to Staroměstská, then a 5 min walk. About 30 min.' },
    'chb-stg': { c: 'Prague', t: '5 min walk to Staroměstská, metro A one stop to Můstek, then metro B to Českomoravská. About 30 min.' },
    'stg-ots': { c: 'Prague', t: 'Metro B from Českomoravská to Náměstí Republiky (about 10 min), then a 7 min walk. About 20 min.' },
    'par-stg': { c: 'Prague', t: '5 min walk to Staroměstská, metro A to Můstek, then metro B to Českomoravská. About 25 min.' },
    'ots-stg': { c: 'Prague', t: '7 min walk to Náměstí Republiky, then metro B to Českomoravská. About 20 min.' },
    'stg-cas': { c: 'Prague', t: 'Metro B to Můstek, metro A to Malostranská, then tram 22 or 23 up to the Pražský hrad stop. About 40 min.' },
    'nas-sch': { c: 'Vienna', t: 'U4 from Kettenbrückengasse to Schönbrunn (about 12 min), then a 7 min walk. About 20 min.' },
    'sch-hil': { c: 'Vienna', t: 'U4 from Schönbrunn to Landstraße (about 17 min), then an 8 min walk. About 30 min. Runs until after midnight.' },
    'rat-hil': { c: 'Vienna', t: 'Tram 71 from Rathausplatz/Burgtheater to Unteres Belvedere (about 15 min), then a 3 min walk. About 20 min.' },
    'hil-vie': { c: 'Vienna', t: '8 min walk to Wien Mitte, then the CAT express train, 16 min nonstop. About 30 min.' }
  },

  // How easy transit is for a visitor, per city. Shown on days that have a transit option.
  howto: {
    Frankfurt: 'Easy. Buy tickets in the RMVgo app (in English) or at station machines; they are valid right away, with no stamping. A day ticket costs less than two singles, but the Frankfurt day ticket does not cover the airport. Ask the hotel about the 2-day Frankfurt hotel guest ticket (about €14, airport included, others can ride along). Signs are in German and English.',
    Prague: 'Very easy and cheap. Metro B stops right by the hotel. Buy in the PID Lítačka app (30 min 36 CZK, 90 min 46 CZK, 24 h 140 CZK) and activate it before boarding, or tap a contactless card on the terminal inside trams. Stamp paper tickets once in the yellow machine. Inspectors fine riders without a valid ticket.',
    Vienna: 'Very easy. Wien Mitte (U3, U4, CAT) is an 8 min walk and tram 71 stops on Rennweg by the hotel. A single is €3.20 (€3.00 in the WienMobil app); 24 h is €10.20 (€9.70 in the app). Stamp paper tickets in the blue machine at the U-Bahn entrance or on the tram before riding.'
  },

  // van legs follow the stops in order; flights are drawn as arcs
  legs: {
    in: { k: 'flight', path: [[2.0, 51.6], [8.5622, 50.0379]], label: 'From San Diego' },
    fp: { k: 'van', path: ['hfr', 'nue', 'stg'] },
    pv: { k: 'van', path: ['stg', 'ckc', 'hil'] },
    ol: { k: 'flight', path: [[16.5697, 48.1103], [3.0, 47.2]], label: 'Home to Los Angeles' },
    ob: { k: 'flight', path: [[16.5697, 48.1103], [22.5, 50.6]], label: 'On to Beijing' }
  },

  days: [
    { d: '2026-12-16', t: 'Leave San Diego', c: 'San Diego → Frankfurt', legs: ['in'], pins: ['fra'],
      it: [['10:00 AM', 'Leave the house.'], ['12:45 PM', 'San Diego → Denver → Frankfurt, overnight.', 'fra']] },

    { d: '2026-12-17', t: 'Welcome to Frankfurt', c: 'Frankfurt', pins: ['fra', 'hfr', 'rom'],
      go: ['11:30 AM', '8:45 PM'], tip: 'Jet-lag day. Nap between lunch and 3:45 PM so you can enjoy the market after dark (sunset is about 4:25 PM).',
      it: [['11:30 AM', 'Land at FRA, Uber to the hotel (about 25 min).', 'hfr'],
           ['12:30–1:30 PM', 'Drop bags, then a light lunch in the city center.'],
           ['1:30–3:45 PM', 'Check in, rest and freshen up.'],
           ['4:00 PM', 'Back to FRA for the 5 PM family pickup.', 'fra'],
           ['5:45–8:30 PM', 'Römerberg Christmas market and dinner at the stalls.', 'rom'],
           ['8:30 PM', 'Back to the hotel.', 'hfr']],
      eat: [['Lunch', [['JWD Handpulled Noodles 金味德', 'Hand-pulled noodles', 'https://maps.app.goo.gl/G6JDbTLYpdkBHBf86'],
                       ['Mangetsu City', 'Japanese', 'https://maps.app.goo.gl/RJwAAyMikgbyaFR69'],
                       ['Buena Vista', '', 'https://maps.app.goo.gl/R6KgD5BXiLzDupRW7'],
                       ['KIOSKIE', 'Specialty coffee', 'https://maps.app.goo.gl/Sv7mBx1KvwcbPSi79']]],
            ['Dinner', [['Römerberg market stalls', 'Bratwurst, Glühwein, potato pancakes', gm('Römerberg Weihnachtsmarkt Frankfurt')]]]] },

    { d: '2026-12-18', t: 'Art and local vibes', c: 'Frankfurt', pins: ['hfr', 'sta', 'eis', 'zei'],
      go: ['9:45 AM', '8:15 PM'], tip: 'Easy pace. Leave at 9:45 AM to be at the Städel when it opens at 10.',
      it: [['10 AM–12:30 PM', 'Städel Museum, about 10 min by Uber. Tickets online the night before.', 'sta'],
           ['12:45–2 PM', 'Lunch south of the river, in Sachsenhausen.'],
           ['2–5:30 PM', 'Cross the Iron Bridge, then winter shopping on Zeil.', 'zei'],
           ['6–8 PM', 'Dinner around Zeil and Hauptwache.'],
           ['8:00 PM', 'Back to the hotel.', 'hfr']],
      eat: [['Lunch, south of the river', [['Adolf Wagner', 'Apple wine tavern', 'https://maps.app.goo.gl/6oxZMFU62Cubj9qv5'],
                                           ['Daheim im Lorsbacher Thal', 'German', 'https://maps.app.goo.gl/WBi7FLdvtMqqL75r7']]],
            ['Dinner', [['Bayreuther Brauhaus', 'By Hauptwache', 'https://maps.app.goo.gl/5b1W5bjyY6VBCVGFA'],
                        ['Medici', '', 'https://maps.app.goo.gl/M6mgcLEX2rEKVghK6'],
                        ['DEINER', 'Belgian fries and döner', 'https://maps.app.goo.gl/FciPK9An6sDiCxDD6']]]] },

    { d: '2026-12-19', t: 'Frankfurt to Prague', c: 'Frankfurt → Nuremberg → Prague', legs: ['fp'], pins: ['hfr', 'nue', 'stg', 'chb'],
      go: ['10:00 AM', '9:30 PM'], tip: 'Long day, about 5½ h in the van. Pack the night before and eat breakfast by 9:15 AM. If the van can come at 9 AM instead, you get an extra hour in Nuremberg.',
      it: [['10:00 AM', 'Private van from the hotel: about 2.4 h (229 km) to Nuremberg.', 'hfr'],
           ['~12:30–2:30 PM', 'Nuremberg Christmas market stop (open 10 AM–9 PM).', 'nue'],
           ['~5:45 PM', 'About 3.2 h (302 km) on to Prague, then check in at Stages Hotel.', 'stg'],
           ['7–8 PM', 'Charles Bridge lit up at night, about 15 min by Bolt.', 'chb'],
           ['8–9:15 PM', 'Dinner near the bridge in Malá Strana or the Old Town.'],
           ['9:15 PM', 'Back to the hotel.', 'stg']],
      eat: [['Lunch', [['Nuremberg market', 'Rostbratwurst (3 in a bun), Lebkuchen', gm('Nürnberger Christkindlesmarkt')]]]] },

    { d: '2026-12-20', t: 'The fairy-tale Old Town', c: 'Prague', pins: ['stg', 'ots', 'par'],
      go: ['9:30 AM', '8:45 PM'], tip: 'Easy day. The square is quietest before 10 AM; the clock puts on its show every hour on the hour.',
      it: [['10 AM–12:30 PM', 'Old Town Square and the Astronomical Clock.', 'ots'],
           ['12:30–1:30 PM', 'Lunch in the Old Town.'],
           ['1:30–4 PM', 'Pařížská Street, and a trdelník from a street stall.', 'par'],
           ['4–6:30 PM', 'Back to the square as the market lights come on.'],
           ['6:30–8:30 PM', 'Traditional Czech roast pork at a local tavern.'],
           ['8:30 PM', 'Back to the hotel.', 'stg']],
      eat: [['Asian option', [['Basu 巴蜀', 'Sichuan and hot pot', gm('Basu Praha Sichuan')]]]] },

    { d: '2026-12-21', t: 'Prague Castle district', c: 'Prague', pins: ['stg', 'cas', 'gol', 'ots'],
      go: ['8:45 AM', '7:45 PM'], tip: 'Start early. Leave by 8:45 AM to reach the castle at its 9 AM opening, before the tour groups. The cathedral closes at 4 PM.',
      it: [['9–11:30 AM', 'Uber up to Prague Castle and St. Vitus Cathedral.', 'cas'],
           ['11:30 AM–12:30 PM', 'Golden Lane.', 'gol'],
           ['12:30–2 PM', 'Walk down to Malá Strana for lunch and coffee.'],
           ['2–7:30 PM', 'Over Charles Bridge to the Old Town Christmas market; dinner at the stalls.', 'ots'],
           ['7:30 PM', 'Back to the hotel.', 'stg']],
      eat: [['Asian options', [['Pho Vietnam Tuan & Lan', 'Trusted pho, Vinohrady', gm('Pho Vietnam Tuan & Lan Praha')],
                               ['Tràng An', 'Vietnamese, Holešovice Market', gm('Tràng An Holešovická tržnice')],
                               ['Hua Long Zhai', 'Northern Chinese dumplings', gm('Hua Long Zhai Praha')]]]] },

    { d: '2026-12-22', t: 'Prague to Vienna via Český Krumlov', c: 'Prague → Český Krumlov → Vienna', legs: ['pv'], pins: ['stg', 'ckc', 'cks', 'hil'],
      go: ['9:00 AM', '8:30 PM'], tip: 'Long day, about 5 h in the van. Check out and eat breakfast before the 9 AM pickup. Keep lunch in Krumlov to an hour so you reach Vienna around 4:30 PM.',
      it: [['9:00 AM', 'Private van pickup: about 2.2 h (177 km) to Český Krumlov.', 'stg'],
           ['~11:30 AM', 'Český Krumlov. Castle museum and tower are closed Dec 21–31; walk the courtyards and old town.', 'ckc'],
           ['12:30–1:30 PM', 'Lunch by the river, then the Christmas market on the square.', 'cks'],
           ['1:30 PM', 'Leave for Vienna, about 3 h (207 km).'],
           ['~4:30–5 PM', 'Check in at HiLight Suites.', 'hil'],
           ['6:30 PM', 'Dinner near the hotel.']],
      eat: [['Dinner after check-in', [['Gasthaus Pöschl', 'Schnitzel and Tafelspitz', gm('Gasthaus Pöschl Wien')],
                                       ['Pfudl', 'Cozy home-style Beisl', gm('Gasthaus Pfudl Wien')],
                                       ['Griechenbeisl', 'Historic tavern', gm('Griechenbeisl Fleischmarkt 11 Wien')]]]] },

    { d: '2026-12-23', t: 'Imperial Vienna', c: 'Vienna', pins: ['hil', 'nas', 'sch', 'fre', 'amh', 'spi'],
      go: ['10:00 AM', '10:30 PM'], tip: 'Long, late day: the concert ends around 10 PM. Sleep in and leave the hotel around 10 AM.',
      it: [['10:30 AM–1:30 PM', 'Naschmarkt and lunch. Last day for the Freyung, Am Hof and Spittelberg markets.', 'nas'],
           ['2–5 PM', 'Schönbrunn Palace (open until 5 PM) and its Christmas market.', 'sch'],
           ['6:30–10 PM', 'Dinner at 6:30, concert in the Orangery at 8:30.', 'sch'],
           ['~10:15 PM', 'Back to the hotel.', 'hil']],
      eat: [['Lunch (Asian)', [['Tofu und Chili', 'Hand-pulled noodles, cash only', gm('Tofu und Chili Wien')],
                               ['Dancing Noodles', 'Lamian, on the U4 line', gm('Dancing Noodles Schönbrunner Straße 40 Wien')]]]] },

    { d: '2026-12-24', t: 'Christmas Eve', c: 'Vienna', pins: ['hil', 'ste', 'sac'],
      go: ['9:30 AM', '9:00 PM'], tip: 'Shops close around 1 PM, so shop in the morning. Book Christmas Eve dinner ahead.',
      it: [['10–11 AM', "St. Stephen's Cathedral.", 'ste'],
           ['11 AM–1 PM', 'Last-minute shopping on Graben and Kärntner Straße.'],
           ['1–2:30 PM', 'Sacher Torte at Café Sacher.', 'sac'],
           ['2:30–6 PM', 'Free time: rest up before dinner, or catch a market before it closes early.'],
           ['6–8:30 PM', 'Christmas Eve dinner.'],
           ['8:45 PM', 'Back to the hotel.', 'hil']],
      eat: [['Christmas Eve dinner ideas', [['Wiener Wirtschaft', 'Festive four-course menu', gm('Wiener Wirtschaft Wiedner Hauptstraße 27 Wien')],
                                            ['Meissl & Schadn', 'Schnitzel on the Ring', gm('Meissl & Schadn Schubertring Wien')],
                                            ['Veranda Brasserie', 'Five-course gala dinner', gm('Veranda Brasserie Burggasse 2 Wien')]]],
            ['Before Sacher', [["Chen's 面", 'Noodles, steps from Sacher', gm("Chen's Krugerstraße 7 Wien")]]]] },

    { d: '2026-12-25', t: 'Christmas Day', c: 'Vienna', pins: ['hil', 'bel', 'rat'],
      go: ['9:45 AM', '8:15 PM'], tip: 'Belvedere gets busy by midday, so go at opening. Most restaurants are closed; book dinner ahead.',
      it: [['10 AM–12:30 PM', "Upper Belvedere for Klimt's The Kiss, a short walk from the hotel.", 'bel'],
           ['12:30–1:30 PM', 'Lunch at the Belvedere café.'],
           ['1:30–5:30 PM', 'Walk the Ringstraße to the Rathausplatz market (open until 10 PM).', 'rat'],
           ['6–8 PM', 'Dinner. Chinese restaurants are the best bet. Call ahead.'],
           ['8:00 PM', 'Back to the hotel.', 'hil']],
      eat: [['Likely open on Christmas', [["Chen's 面", 'Krugerstraße 7', gm("Chen's Krugerstraße 7 Wien")],
                                          ['China Kitchen', 'Sichuan', gm('China Kitchen Wien Sichuan')],
                                          ['Chinazentrum Zhong Xin', 'Round tables, cash only', gm('Chinazentrum Zhong Xin Wien')]]]] },

    { d: '2026-12-26', t: 'Departure', c: 'Vienna → home', legs: ['ol', 'ob'], pins: ['hil', 'vie'],
      tip: 'Check out and be ready by 8:45 AM. Aim to be at VIE about 2½ h before the first flight.',
      it: [['9:00 AM', 'Leave for VIE by Uber, or the CAT train from Wien Mitte (16 min).', 'hil'],
           ['12:15 PM', 'Flight home to Los Angeles.', 'vie'],
           ['1:00 PM', 'Flight on to Beijing.', 'vie']] }
  ]
};
