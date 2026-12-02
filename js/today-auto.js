/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-03",
  "generated": "2026-12-02T17:05:32.859Z",
  "icao": "KJFK",
  "picks": [
    {
      "icao": "KJFK",
      "role": "hub",
      "name": "John F. Kennedy International Airport",
      "city": "New York",
      "country": "US",
      "elev": 4,
      "rwy": 4423,
      "score": 117,
      "weather": {
        "text": "晴",
        "temp": 8,
        "cloud": 3,
        "vis": 35000,
        "wind": 2,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-03/KJFK.jpg"
    },
    {
      "icao": "MGGT",
      "role": "challenge",
      "name": "La Aurora International Airport",
      "city": "Guatemala City",
      "country": "GT",
      "elev": 1509,
      "rwy": 2987,
      "score": 116.1,
      "weather": {
        "text": "晴",
        "temp": 22,
        "cloud": 18,
        "vis": 51380,
        "wind": 17,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-03/MGGT.jpg"
    },
    {
      "icao": "EGPC",
      "role": "scenic",
      "name": "Wick John O'Groats Airport",
      "city": "Wick",
      "country": "GB",
      "elev": 38,
      "rwy": 1831,
      "score": 32.3,
      "weather": {
        "text": "晴",
        "temp": 5,
        "cloud": 0,
        "vis": 34180,
        "wind": 15,
        "isDay": false,
        "code": 0
      },
      "photo": "images/picks/2026-12-03/EGPC.jpg"
    }
  ],
  "history": [
    "ZBAA",
    "LXGB",
    "CYQU",
    "VNKT",
    "KEYW",
    "LGSK",
    "OMDB",
    "KSNA",
    "CYFB",
    "OTHH",
    "ZPPP",
    "CYQT",
    "KDFW",
    "ZULS",
    "ESNS",
    "RPVM",
    "NZQN",
    "CYXY",
    "ZGGG",
    "CYVP",
    "PAJN",
    "VHHH",
    "ZULS",
    "CYDF",
    "LHBP",
    "VQPR",
    "EGPC",
    "KJFK",
    "MGGT",
    "EGPC"
  ]
};
