/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-22",
  "generated": "2026-12-22T02:55:54.836Z",
  "icao": "ZSSS",
  "picks": [
    {
      "icao": "ZSSS",
      "role": "hub",
      "name": "Shanghai Hongqiao International Airport",
      "city": "Shanghai (Minhang)",
      "country": "CN",
      "elev": 3,
      "rwy": 3400,
      "score": 127.2,
      "weather": {
        "text": "晴",
        "temp": 8,
        "cloud": 0,
        "vis": 18760,
        "wind": 6,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZSSS.jpg"
    },
    {
      "icao": "KASE",
      "role": "challenge",
      "name": "Aspen-Pitkin County Airport (Sardy Field)",
      "city": "Aspen",
      "country": "US",
      "elev": 2384,
      "rwy": 2440,
      "score": 95.4,
      "weather": {
        "text": "大部晴朗",
        "temp": 0,
        "cloud": 32,
        "vis": 50900,
        "wind": 13,
        "isDay": false,
        "code": 1
      },
      "photo": "images/airports/KASE.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -18.2,
      "weather": {
        "text": "阴",
        "temp": -2,
        "cloud": 89,
        "vis": 60480,
        "wind": 7,
        "isDay": false,
        "code": 3
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "CYXY",
    "KLAS",
    "NZQN",
    "ESNS",
    "ZGGG",
    "LXGB",
    "ESNS",
    "ZSSS",
    "KASE",
    "PAJN"
  ]
};
