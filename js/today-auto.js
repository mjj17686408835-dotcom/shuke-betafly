/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-13",
  "generated": "2026-12-13T09:20:38.652Z",
  "icao": "VHHH",
  "picks": [
    {
      "icao": "VHHH",
      "role": "hub",
      "name": "Hong Kong International Airport",
      "city": "Hong Kong",
      "country": "HK",
      "elev": 9,
      "rwy": 3800,
      "score": 128.1,
      "weather": {
        "text": "晴",
        "temp": 23,
        "cloud": 1,
        "vis": 15060,
        "wind": 9,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-13/VHHH.jpg"
    },
    {
      "icao": "VQPR",
      "role": "challenge",
      "name": "Paro International Airport",
      "city": "Paro",
      "country": "BT",
      "elev": 2245,
      "rwy": 2265,
      "score": 90.1,
      "weather": {
        "text": "毛毛雨",
        "temp": 12,
        "cloud": 35,
        "vis": 18200,
        "wind": 10,
        "isDay": true,
        "code": 51
      },
      "photo": "images/airports/VQPR.jpg"
    },
    {
      "icao": "EGPC",
      "role": "scenic",
      "name": "Wick John O'Groats Airport",
      "city": "Wick",
      "country": "GB",
      "elev": 38,
      "rwy": 1831,
      "score": -5.5,
      "weather": {
        "text": "阴",
        "temp": 7,
        "cloud": 100,
        "vis": 29080,
        "wind": 16,
        "isDay": true,
        "code": 3
      },
      "photo": "images/picks/2026-12-13/EGPC.jpg"
    }
  ],
  "history": [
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
    "EGPC",
    "VHHH",
    "VQPR",
    "EGPC"
  ]
};
