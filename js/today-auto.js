/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-10",
  "generated": "2026-12-10T10:02:32.712Z",
  "icao": "LEIB",
  "picks": [
    {
      "icao": "LEIB",
      "role": "hub",
      "name": "Ibiza Airport",
      "city": "Ibiza (Eivissa)",
      "country": "ES",
      "elev": 7,
      "rwy": 2800,
      "score": 110.9,
      "weather": {
        "text": "晴",
        "temp": 15,
        "cloud": 3,
        "vis": 46480,
        "wind": 6,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-12-10/LEIB.jpg"
    },
    {
      "icao": "LXGB",
      "role": "challenge",
      "name": "Gibraltar Airport",
      "city": "Gibraltar",
      "country": "GI",
      "elev": 4,
      "rwy": 1829,
      "score": 96.2,
      "weather": {
        "text": "大部晴朗",
        "temp": 14,
        "cloud": 39,
        "vis": 7280,
        "wind": 6,
        "isDay": true,
        "code": 1
      },
      "photo": "images/airports/LXGB.jpg"
    },
    {
      "icao": "CYXY",
      "role": "scenic",
      "name": "Whitehorse / Erik Nielsen International Airport",
      "city": "Whitehorse",
      "country": "CA",
      "elev": 706,
      "rwy": 2895,
      "score": 8.9,
      "weather": {
        "text": "小雪",
        "temp": -8,
        "cloud": 100,
        "vis": 12400,
        "wind": 5,
        "isDay": false,
        "code": 71
      },
      "photo": "images/picks/2026-12-10/CYXY.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "VYMD",
    "KASE",
    "LGSK",
    "LEIB",
    "LXGB",
    "CYXY"
  ]
};
