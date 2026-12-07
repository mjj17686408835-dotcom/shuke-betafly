/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-07",
  "generated": "2026-12-07T02:55:54.569Z",
  "icao": "ZBAA",
  "picks": [
    {
      "icao": "ZBAA",
      "role": "hub",
      "name": "Beijing Capital International Airport",
      "city": "Beijing",
      "country": "CN",
      "elev": 35,
      "rwy": 3800,
      "score": 131,
      "weather": {
        "text": "晴",
        "temp": -2,
        "cloud": 0,
        "vis": 16040,
        "wind": 8,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZBAA.jpg"
    },
    {
      "icao": "KSNA",
      "role": "challenge",
      "name": "John Wayne Orange County International Airport",
      "city": "Santa Ana",
      "country": "US",
      "elev": 17,
      "rwy": 1737,
      "score": 110.1,
      "weather": {
        "text": "晴",
        "temp": 15,
        "cloud": 0,
        "vis": 45800,
        "wind": 7,
        "isDay": false,
        "code": 0
      },
      "photo": "images/picks/2026-12-07/KSNA.jpg"
    },
    {
      "icao": "CYFB",
      "role": "scenic",
      "name": "Iqaluit Airport",
      "city": "Iqaluit",
      "country": "CA",
      "elev": 34,
      "rwy": 2623,
      "score": 66.9,
      "weather": {
        "text": "多云",
        "temp": -17,
        "cloud": 72,
        "vis": 51020,
        "wind": 13,
        "isDay": false,
        "code": 2
      },
      "photo": "images/picks/2026-12-07/CYFB.jpg"
    }
  ],
  "history": [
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
    "ESNS",
    "ZSSS",
    "KEYW",
    "EGPC",
    "ZBAA",
    "KSNA",
    "CYFB"
  ]
};
