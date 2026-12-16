/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-16",
  "generated": "2026-12-16T09:39:12.370Z",
  "icao": "VCBI",
  "picks": [
    {
      "icao": "VCBI",
      "role": "hub",
      "name": "Bandaranaike International Colombo Airport",
      "city": "Colombo",
      "country": "LK",
      "elev": 9,
      "rwy": 3350,
      "score": 117.6,
      "weather": {
        "text": "晴",
        "temp": 31,
        "cloud": 0,
        "vis": 24960,
        "wind": 18,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-16/VCBI.jpg"
    },
    {
      "icao": "KSBA",
      "role": "challenge",
      "name": "Santa Barbara Municipal Airport",
      "city": "Santa Barbara",
      "country": "US",
      "elev": 4,
      "rwy": 1840,
      "score": 102.3,
      "weather": {
        "text": "晴",
        "temp": 14,
        "cloud": 0,
        "vis": 47600,
        "wind": 7,
        "isDay": false,
        "code": 0
      },
      "photo": "images/picks/2026-12-16/KSBA.jpg"
    },
    {
      "icao": "ESNS",
      "role": "scenic",
      "name": "Skellefteå Airport",
      "city": "Skellefteå",
      "country": "SE",
      "elev": 48,
      "rwy": 2520,
      "score": 30.9,
      "weather": {
        "text": "阴",
        "temp": -12,
        "cloud": 100,
        "vis": 220,
        "wind": 4,
        "isDay": true,
        "code": 3
      },
      "photo": "images/picks/2026-12-16/ESNS.jpg"
    }
  ],
  "history": [
    "ZBAA",
    "KSNA",
    "CYFB",
    "VNKT",
    "ZPPP",
    "PAJN",
    "VYMD",
    "KASE",
    "LGSK",
    "LEIB",
    "LXGB",
    "CYXY",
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
    "ESNS"
  ]
};
