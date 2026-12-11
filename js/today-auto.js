/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-11",
  "generated": "2026-12-11T11:14:06.382Z",
  "icao": "EGLL",
  "picks": [
    {
      "icao": "EGLL",
      "role": "hub",
      "name": "London Heathrow Airport",
      "city": "London",
      "country": "GB",
      "elev": 25,
      "rwy": 3901,
      "score": 113,
      "weather": {
        "text": "晴",
        "temp": 6,
        "cloud": 0,
        "vis": 18820,
        "wind": 11,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-11/EGLL.jpg"
    },
    {
      "icao": "EIWF",
      "role": "challenge",
      "name": "Waterford Airport",
      "city": "Waterford",
      "country": "IE",
      "elev": 36,
      "rwy": 1433,
      "score": 70.5,
      "weather": {
        "text": "阴",
        "temp": 9,
        "cloud": 100,
        "vis": 27640,
        "wind": 5,
        "isDay": true,
        "code": 3
      },
      "photo": "images/picks/2026-12-11/EIWF.jpg"
    },
    {
      "icao": "LGSK",
      "role": "scenic",
      "name": "Skiathos Island National Airport",
      "city": "Skiathos",
      "country": "GR",
      "elev": 16,
      "rwy": 1628,
      "score": 8.8,
      "weather": {
        "text": "大部晴朗",
        "temp": 13,
        "cloud": 27,
        "vis": 1820,
        "wind": 7,
        "isDay": true,
        "code": 1
      },
      "photo": "images/picks/2026-12-11/LGSK.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "VYMD",
    "KASE",
    "LGSK",
    "LEIB",
    "LXGB",
    "CYXY",
    "EGLL",
    "EIWF",
    "LGSK"
  ]
};
