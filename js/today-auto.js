/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-20",
  "generated": "2026-12-20T00:14:42.510Z",
  "icao": "KLAS",
  "picks": [
    {
      "icao": "KLAS",
      "role": "hub",
      "name": "Harry Reid International Airport",
      "city": "Las Vegas",
      "country": "US",
      "elev": 665,
      "rwy": 4522,
      "score": 118.4,
      "weather": {
        "text": "晴",
        "temp": 16,
        "cloud": 0,
        "vis": 76000,
        "wind": 4,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-20/KLAS.jpg"
    },
    {
      "icao": "NZQN",
      "role": "challenge",
      "name": "Queenstown Airport",
      "city": "Queenstown",
      "country": "NZ",
      "elev": 357,
      "rwy": 1891,
      "score": 77.7,
      "weather": {
        "text": "阴",
        "temp": 12,
        "cloud": 100,
        "vis": 65980,
        "wind": 14,
        "isDay": true,
        "code": 3
      },
      "photo": "images/airports/NZQN.jpg"
    },
    {
      "icao": "ESNS",
      "role": "scenic",
      "name": "Skellefteå Airport",
      "city": "Skellefteå",
      "country": "SE",
      "elev": 48,
      "rwy": 2520,
      "score": -15.7,
      "weather": {
        "text": "阴",
        "temp": 1,
        "cloud": 100,
        "vis": 41820,
        "wind": 7,
        "isDay": false,
        "code": 3
      },
      "photo": "images/picks/2026-12-20/ESNS.jpg"
    }
  ],
  "history": [
    "EGLL",
    "EIWF",
    "LGSK",
    "VIDP",
    "ZULS",
    "EGPC",
    "VHHH",
    "VQPR",
    "EGPC",
    "OMDB",
    "ZPPP",
    "EGPC",
    "KPHX",
    "SKRG",
    "CYXY",
    "VCBI",
    "KSBA",
    "ESNS",
    "VVTS",
    "ZULS",
    "KPHX",
    "ZBAA",
    "SKRG",
    "PAJN",
    "VTSP",
    "KSNA",
    "CYXY",
    "KLAS",
    "NZQN",
    "ESNS"
  ]
};
