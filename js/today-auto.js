/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-08",
  "generated": "2026-12-08T07:20:16.415Z",
  "icao": "VNKT",
  "picks": [
    {
      "icao": "VNKT",
      "role": "hub",
      "name": "Tribhuvan International Airport",
      "city": "Kathmandu",
      "country": "NP",
      "elev": 1338,
      "rwy": 3350,
      "score": 118.4,
      "weather": {
        "text": "晴",
        "temp": 18,
        "cloud": 2,
        "vis": 7220,
        "wind": 8,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/VNKT.jpg"
    },
    {
      "icao": "ZPPP",
      "role": "challenge",
      "name": "Kunming Changshui International Airport",
      "city": "Kunming",
      "country": "CN",
      "elev": 2104,
      "rwy": 4500,
      "score": 143,
      "weather": {
        "text": "晴",
        "temp": 18,
        "cloud": 0,
        "vis": 23140,
        "wind": 23,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZPPP.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -90.7,
      "weather": {
        "text": "有雾",
        "temp": 3,
        "cloud": 100,
        "vis": 180,
        "wind": 9,
        "isDay": false,
        "code": 45
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "ESNS",
    "ZSSS",
    "KEYW",
    "EGPC",
    "ZBAA",
    "KSNA",
    "CYFB",
    "VNKT",
    "ZPPP",
    "PAJN"
  ]
};
