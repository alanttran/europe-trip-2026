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
      it: [['11:30 AM', 'Land at FRA, Uber to the hotel (about 20 min).', 'hfr'],
           ['1–4 PM', 'Check in, freshen up, light lunch in the city center.'],
           ['4:00 PM', 'Back to FRA for the 5 PM family pickup.', 'fra'],
           ['Evening', 'Römerberg Christmas market and dinner.', 'rom'],
           ['Night', 'Back to the hotel.', 'hfr']],
      eat: [['Lunch', [['JWD Handpulled Noodles 金味德', 'Hand-pulled noodles', 'https://maps.app.goo.gl/G6JDbTLYpdkBHBf86'],
                       ['Mangetsu City', 'Japanese', 'https://maps.app.goo.gl/RJwAAyMikgbyaFR69'],
                       ['Buena Vista', '', 'https://maps.app.goo.gl/R6KgD5BXiLzDupRW7'],
                       ['KIOSKIE', 'Specialty coffee', 'https://maps.app.goo.gl/Sv7mBx1KvwcbPSi79']]],
            ['Dinner', [['Römerberg market stalls', 'Bratwurst, Glühwein, potato pancakes', gm('Römerberg Weihnachtsmarkt Frankfurt')]]]] },

    { d: '2026-12-18', t: 'Art and local vibes', c: 'Frankfurt', pins: ['hfr', 'sta', 'eis', 'zei'],
      it: [['Morning', 'Städel Museum, about 10 min by Uber. Tickets online the night before.', 'sta'],
           ['Afternoon', 'Cross the Iron Bridge, then winter shopping on Zeil.', 'zei'],
           ['Evening', 'Dinner around Zeil and Hauptwache.'],
           ['Night', 'Back to the hotel.', 'hfr']],
      eat: [['Lunch, south of the river', [['Adolf Wagner', 'Apple wine tavern', 'https://maps.app.goo.gl/6oxZMFU62Cubj9qv5'],
                                           ['Daheim im Lorsbacher Thal', 'German', 'https://maps.app.goo.gl/WBi7FLdvtMqqL75r7']]],
            ['Dinner', [['Bayreuther Brauhaus', 'By Hauptwache', 'https://maps.app.goo.gl/5b1W5bjyY6VBCVGFA'],
                        ['Medici', '', 'https://maps.app.goo.gl/M6mgcLEX2rEKVghK6'],
                        ['DEINER', 'Belgian fries and döner', 'https://maps.app.goo.gl/FciPK9An6sDiCxDD6']]]] },

    { d: '2026-12-19', t: 'Frankfurt to Prague', c: 'Frankfurt → Nuremberg → Prague', legs: ['fp'], pins: ['hfr', 'nue', 'stg', 'chb'],
      it: [['10:00 AM', 'Private van from the hotel: about 2.4 h (229 km) to Nuremberg.', 'hfr'],
           ['~12:30–2:30 PM', 'Nuremberg Christmas market stop (open 10 AM–9 PM).', 'nue'],
           ['~5:30–6 PM', 'About 3.2 h (302 km) on to Prague, then check in at Stages Hotel.', 'stg'],
           ['Evening', 'Charles Bridge lit up at night, about 20 min by Bolt.', 'chb'],
           ['Night', 'Back to the hotel.', 'stg']],
      eat: [['Lunch', [['Nuremberg market', 'Rostbratwurst (3 in a bun), Lebkuchen', gm('Nürnberger Christkindlesmarkt')]]]] },

    { d: '2026-12-20', t: 'The fairy-tale Old Town', c: 'Prague', pins: ['stg', 'ots', 'par'],
      it: [['Morning', 'Old Town Square and the Astronomical Clock.', 'ots'],
           ['Afternoon', 'Pařížská Street, and a trdelník from a street stall.', 'par'],
           ['Dinner', 'Traditional Czech roast pork at a local tavern.'],
           ['Night', 'Back to the hotel.', 'stg']],
      eat: [['Asian option', [['Basu 巴蜀', 'Sichuan and hot pot', gm('Basu Praha Sichuan')]]]] },

    { d: '2026-12-21', t: 'Prague Castle district', c: 'Prague', pins: ['stg', 'cas', 'gol', 'ots'],
      it: [['Morning', 'Uber up to Prague Castle and St. Vitus Cathedral.', 'cas'],
           ['Afternoon', 'Down through Golden Lane, coffee in Malá Strana.', 'gol'],
           ['Evening', 'Old Town Christmas market.', 'ots'],
           ['Night', 'Back to the hotel.', 'stg']],
      eat: [['Asian options', [['Pho Vietnam Tuan & Lan', 'Trusted pho, Vinohrady', gm('Pho Vietnam Tuan & Lan Praha')],
                               ['Tràng An', 'Vietnamese, Holešovice Market', gm('Tràng An Holešovická tržnice')],
                               ['Hua Long Zhai', 'Northern Chinese dumplings', gm('Hua Long Zhai Praha')]]]] },

    { d: '2026-12-22', t: 'Prague to Vienna via Český Krumlov', c: 'Prague → Český Krumlov → Vienna', legs: ['pv'], pins: ['stg', 'ckc', 'cks', 'hil'],
      it: [['9:00 AM', 'Private van pickup: about 2.2 h (177 km) to Český Krumlov.', 'stg'],
           ['~11:30 AM', 'Český Krumlov. Castle museum and tower are closed Dec 21–31; walk the courtyards and old town.', 'ckc'],
           ['12:30–1:30 PM', 'Lunch by the river, then the Christmas market on the square.', 'cks'],
           ['1:30 PM', 'Leave for Vienna, about 3 h (207 km).'],
           ['~4:30–5 PM', 'Check in at HiLight Suites.', 'hil']],
      eat: [['Dinner after check-in', [['Gasthaus Pöschl', 'Schnitzel and Tafelspitz', gm('Gasthaus Pöschl Wien')],
                                       ['Pfudl', 'Cozy home-style Beisl', gm('Gasthaus Pfudl Wien')],
                                       ['Griechenbeisl', 'Historic tavern', gm('Griechenbeisl Fleischmarkt 11 Wien')]]]] },

    { d: '2026-12-23', t: 'Imperial Vienna', c: 'Vienna', pins: ['hil', 'nas', 'sch', 'fre', 'amh', 'spi'],
      it: [['Morning', 'Naschmarkt. Last day for the Freyung, Am Hof and Spittelberg markets.', 'nas'],
           ['Late afternoon', 'Schönbrunn Palace.', 'sch'],
           ['Evening', 'Dinner and concert at Schönbrunn.', 'sch'],
           ['Night', 'Back to the hotel.', 'hil']],
      eat: [['Lunch (Asian)', [['Tofu und Chili', 'Hand-pulled noodles, cash only', gm('Tofu und Chili Wien')],
                               ['Dancing Noodles', 'Lamian, on the U4 line', gm('Dancing Noodles Schönbrunner Straße 40 Wien')]]]] },

    { d: '2026-12-24', t: 'Christmas Eve', c: 'Vienna', pins: ['hil', 'ste', 'sac'],
      it: [['Morning', "St. Stephen's Cathedral. Shops close around 1 PM.", 'ste'],
           ['Afternoon', 'Sacher Torte at Café Sacher.', 'sac'],
           ['Evening', 'Christmas Eve dinner.'],
           ['Night', 'Back to the hotel.', 'hil']],
      eat: [['Christmas Eve dinner ideas', [['Wiener Wirtschaft', 'Festive four-course menu', gm('Wiener Wirtschaft Wiedner Hauptstraße 27 Wien')],
                                            ['Meissl & Schadn', 'Schnitzel on the Ring', gm('Meissl & Schadn Schubertring Wien')],
                                            ['Veranda Brasserie', 'Five-course gala dinner', gm('Veranda Brasserie Burggasse 2 Wien')]]],
            ['Before Sacher', [["Chen's 面", 'Noodles, steps from Sacher', gm("Chen's Krugerstraße 7 Wien")]]]] },

    { d: '2026-12-25', t: 'Christmas Day', c: 'Vienna', pins: ['hil', 'bel', 'rat'],
      it: [['Morning', "Upper Belvedere for Klimt's The Kiss, a short walk from the hotel.", 'bel'],
           ['Afternoon', 'Along the Ringstraße; Rathausplatz market open until 10 PM.', 'rat'],
           ['Dinner', 'Most places closed; Chinese restaurants are the best bet. Call ahead.'],
           ['Night', 'Back to the hotel.', 'hil']],
      eat: [['Likely open on Christmas', [["Chen's 面", 'Krugerstraße 7', gm("Chen's Krugerstraße 7 Wien")],
                                          ['China Kitchen', 'Sichuan', gm('China Kitchen Wien Sichuan')],
                                          ['Chinazentrum Zhong Xin', 'Round tables, cash only', gm('Chinazentrum Zhong Xin Wien')]]]] },

    { d: '2026-12-26', t: 'Departure', c: 'Vienna → home', legs: ['ol', 'ob'], pins: ['hil', 'vie'],
      it: [['9:00 AM', 'Leave for VIE by Uber, or the CAT train from Wien Mitte (16 min).', 'hil'],
           ['12:15 PM', 'Flight home to Los Angeles.', 'vie'],
           ['1:00 PM', 'Flight on to Beijing.', 'vie']] }
  ]
};
