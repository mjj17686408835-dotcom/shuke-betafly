/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-14",
  "generated": "2026-12-14T09:45:12.811Z",
  "icao": "OMDB",
  "picks": [
    {
      "icao": "OMDB",
      "role": "hub",
      "name": "Dubai International Airport",
      "city": "Dubai",
      "country": "AE",
      "elev": 19,
      "rwy": 4447,
      "score": 118.4,
      "weather": {
        "text": "晴",
        "temp": 27,
        "cloud": 0,
        "vis": 31540,
        "wind": 9,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-14/OMDB.jpg"
    },
    {
      "icao": "ZPPP",
      "role": "challenge",
      "name": "Kunming Changshui International Airport",
      "city": "Kunming",
      "country": "CN",
      "elev": 2104,
      "rwy": 4500,
      "score": 76.1,
      "weather": {
        "text": "晴",
        "temp": 15,
        "cloud": 5,
        "vis": 34980,
        "wind": 27,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZPPP.jpg"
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
        "temp": 11,
        "cloud": 100,
        "vis": 15420,
        "wind": 10,
        "isDay": true,
        "code": 3
      },
      "photo": "images/picks/2026-12-14/EGPC.jpg"
    }
  ],
  "history": [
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
    "EGPC",
    "OMDB",
    "ZPPP",
    "EGPC"
  ]
};
