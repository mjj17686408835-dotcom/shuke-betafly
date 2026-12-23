/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-23",
  "generated": "2026-12-23T01:51:01.210Z",
  "icao": "ZWWW",
  "picks": [
    {
      "icao": "ZWWW",
      "role": "hub",
      "name": "Ürümqi Tianshan International Airport",
      "city": "Ürümqi",
      "country": "CN",
      "elev": 648,
      "rwy": 3600,
      "score": 87.8,
      "weather": {
        "text": "阴",
        "temp": -12,
        "cloud": 96,
        "vis": 19740,
        "wind": 5,
        "isDay": true,
        "code": 3
      },
      "photo": "images/airports/ZWWW.jpg"
    },
    {
      "icao": "NZQN",
      "role": "challenge",
      "name": "Queenstown Airport",
      "city": "Queenstown",
      "country": "NZ",
      "elev": 357,
      "rwy": 1891,
      "score": 48.7,
      "weather": {
        "text": "晴",
        "temp": 23,
        "cloud": 9,
        "vis": 67820,
        "wind": 8,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/NZQN.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -59.6,
      "weather": {
        "text": "毛毛雨",
        "temp": 3,
        "cloud": 100,
        "vis": 11600,
        "wind": 18,
        "isDay": false,
        "code": 51
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "ZWWW",
    "NZQN",
    "PAJN"
  ]
};
