/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-12",
  "generated": "2026-12-12T11:34:34.480Z",
  "icao": "VIDP",
  "picks": [
    {
      "icao": "VIDP",
      "role": "hub",
      "name": "Indira Gandhi International Airport",
      "city": "New Delhi",
      "country": "IN",
      "elev": 237,
      "rwy": 4430,
      "score": 117.8,
      "weather": {
        "text": "晴",
        "temp": 19,
        "cloud": 0,
        "vis": 7160,
        "wind": 7,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-12/VIDP.jpg"
    },
    {
      "icao": "ZULS",
      "role": "challenge",
      "name": "Lhasa Gonggar International Airport",
      "city": "Shannan (Gonggar)",
      "country": "CN",
      "elev": 3570,
      "rwy": 4000,
      "score": 109.4,
      "weather": {
        "text": "阴",
        "temp": 6,
        "cloud": 82,
        "vis": 49000,
        "wind": 6,
        "isDay": false,
        "code": 3
      },
      "photo": "images/airports/ZULS.jpg"
    },
    {
      "icao": "EGPC",
      "role": "scenic",
      "name": "Wick John O'Groats Airport",
      "city": "Wick",
      "country": "GB",
      "elev": 38,
      "rwy": 1831,
      "score": -42.6,
      "weather": {
        "text": "小雨",
        "temp": 4,
        "cloud": 100,
        "vis": 13720,
        "wind": 23,
        "isDay": true,
        "code": 61
      },
      "photo": "images/picks/2026-12-12/EGPC.jpg"
    }
  ],
  "history": [
    "KJFK",
    "MGGT",
    "EGPC",
    "LGTS",
    "KSBA",
    "EGPC",
    "UIII",
    "CYGR",
    "ESNS",
    "ZSSS",
    "KEYW",
    "EGPC",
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
    "EGPC"
  ]
};
