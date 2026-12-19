/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-19",
  "generated": "2026-12-19T00:57:08.155Z",
  "icao": "VTSP",
  "picks": [
    {
      "icao": "VTSP",
      "role": "hub",
      "name": "Phuket International Airport",
      "city": "Phuket",
      "country": "TH",
      "elev": 25,
      "rwy": 3100,
      "score": 114.9,
      "weather": {
        "text": "晴",
        "temp": 28,
        "cloud": 6,
        "vis": 23700,
        "wind": 11,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-19/VTSP.jpg"
    },
    {
      "icao": "KSNA",
      "role": "challenge",
      "name": "John Wayne Orange County International Airport",
      "city": "Santa Ana",
      "country": "US",
      "elev": 17,
      "rwy": 1737,
      "score": 122.7,
      "weather": {
        "text": "晴",
        "temp": 20,
        "cloud": 0,
        "vis": 33200,
        "wind": 7,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-19/KSNA.jpg"
    },
    {
      "icao": "CYXY",
      "role": "scenic",
      "name": "Whitehorse / Erik Nielsen International Airport",
      "city": "Whitehorse",
      "country": "CA",
      "elev": 706,
      "rwy": 2895,
      "score": -8,
      "weather": {
        "text": "阴",
        "temp": -7,
        "cloud": 83,
        "vis": 88440,
        "wind": 10,
        "isDay": false,
        "code": 3
      },
      "photo": "images/picks/2026-12-19/CYXY.jpg"
    }
  ],
  "history": [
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
    "ESNS",
    "VVTS",
    "ZULS",
    "KPHX",
    "ZBAA",
    "SKRG",
    "PAJN",
    "VTSP",
    "KSNA",
    "CYXY"
  ]
};
