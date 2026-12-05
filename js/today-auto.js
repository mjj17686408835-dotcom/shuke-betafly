/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-05",
  "generated": "2026-12-05T03:11:49.207Z",
  "icao": "UIII",
  "picks": [
    {
      "icao": "UIII",
      "role": "hub",
      "name": "Irkutsk International Airport",
      "city": "Irkutsk",
      "country": "RU",
      "elev": 511,
      "rwy": 3565,
      "score": 119.6,
      "weather": {
        "text": "晴",
        "temp": -23,
        "cloud": 16,
        "vis": 67360,
        "wind": 1,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-05/UIII.jpg"
    },
    {
      "icao": "CYGR",
      "role": "challenge",
      "name": "Îles-de-la-Madeleine Airport",
      "city": "Les Îles-de-la-Madeleine",
      "country": "CA",
      "elev": 11,
      "rwy": 1372,
      "score": 85.8,
      "weather": {
        "text": "大部晴朗",
        "temp": -1,
        "cloud": 38,
        "vis": 27000,
        "wind": 29,
        "isDay": false,
        "code": 1
      },
      "photo": "images/picks/2026-12-05/CYGR.jpg"
    },
    {
      "icao": "ESNS",
      "role": "scenic",
      "name": "Skellefteå Airport",
      "city": "Skellefteå",
      "country": "SE",
      "elev": 48,
      "rwy": 2520,
      "score": 6.4,
      "weather": {
        "text": "多云",
        "temp": 3,
        "cloud": 51,
        "vis": 75300,
        "wind": 10,
        "isDay": false,
        "code": 2
      },
      "photo": "images/picks/2026-12-05/ESNS.jpg"
    }
  ],
  "history": [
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
    "EGPC",
    "LGTS",
    "KSBA",
    "EGPC",
    "UIII",
    "CYGR",
    "ESNS"
  ]
};
