/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-17",
  "generated": "2026-12-17T01:57:31.795Z",
  "icao": "VVTS",
  "picks": [
    {
      "icao": "VVTS",
      "role": "hub",
      "name": "Tan Son Nhat International Airport",
      "city": "Ho Chi Minh City",
      "country": "VN",
      "elev": 10,
      "rwy": 3800,
      "score": 119.1,
      "weather": {
        "text": "晴",
        "temp": 31,
        "cloud": 5,
        "vis": 23480,
        "wind": 8,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-17/VVTS.jpg"
    },
    {
      "icao": "ZULS",
      "role": "challenge",
      "name": "Lhasa Gonggar International Airport",
      "city": "Shannan (Gonggar)",
      "country": "CN",
      "elev": 3570,
      "rwy": 4000,
      "score": 86.6,
      "weather": {
        "text": "晴",
        "temp": -1,
        "cloud": 5,
        "vis": 47240,
        "wind": 5,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZULS.jpg"
    },
    {
      "icao": "KPHX",
      "role": "scenic",
      "name": "Phoenix Sky Harbor International Airport",
      "city": "Phoenix",
      "country": "US",
      "elev": 346,
      "rwy": 3502,
      "score": 47.8,
      "weather": {
        "text": "晴",
        "temp": 13,
        "cloud": 0,
        "vis": 56600,
        "wind": 9,
        "isDay": false,
        "code": 0
      },
      "photo": "images/picks/2026-12-17/KPHX.jpg"
    }
  ],
  "history": [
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
    "ESNS",
    "VVTS",
    "ZULS",
    "KPHX"
  ]
};
