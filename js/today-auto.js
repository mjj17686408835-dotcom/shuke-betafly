/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-11-30",
  "generated": "2026-11-30T03:00:17.531Z",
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
      "score": 125,
      "weather": {
        "text": "晴",
        "temp": 23,
        "cloud": 8,
        "vis": 21320,
        "wind": 11,
        "isDay": true,
        "code": 0
      },
      "photo": "images/picks/2026-11-30/VHHH.jpg"
    },
    {
      "icao": "ZULS",
      "role": "challenge",
      "name": "Lhasa Gonggar International Airport",
      "city": "Shannan (Gonggar)",
      "country": "CN",
      "elev": 3570,
      "rwy": 4000,
      "score": 83,
      "weather": {
        "text": "晴",
        "temp": 5,
        "cloud": 1,
        "vis": 15020,
        "wind": 3,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZULS.jpg"
    },
    {
      "icao": "CYDF",
      "role": "scenic",
      "name": "Deer Lake Airport",
      "city": "Deer Lake",
      "country": "CA",
      "elev": 22,
      "rwy": 2440,
      "score": 58.8,
      "weather": {
        "text": "阴",
        "temp": -3,
        "cloud": 100,
        "vis": 51500,
        "wind": 4,
        "isDay": false,
        "code": 3
      },
      "photo": "images/picks/2026-11-30/CYDF.jpg"
    }
  ],
  "history": [
    "VCBI",
    "HAAB",
    "CYQQ",
    "ZSSS",
    "KASE",
    "CYOA",
    "ZBAA",
    "LXGB",
    "CYQU",
    "VNKT",
    "KEYW",
    "LGSK",
    "OMDB",
    "KSNA",
    "CYFB",
    "OTHH",
    "ZPPP",
    "CYQT",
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
    "CYDF"
  ]
};
