/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-21",
  "generated": "2026-12-21T00:49:55.669Z",
  "icao": "ZGGG",
  "picks": [
    {
      "icao": "ZGGG",
      "role": "hub",
      "name": "Guangzhou Baiyun International Airport",
      "city": "Guangzhou (Huadu)",
      "country": "CN",
      "elev": 15,
      "rwy": 3800,
      "score": 131,
      "weather": {
        "text": "晴",
        "temp": 6,
        "cloud": 0,
        "vis": 17600,
        "wind": 12,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZGGG.jpg"
    },
    {
      "icao": "LXGB",
      "role": "challenge",
      "name": "Gibraltar Airport",
      "city": "Gibraltar",
      "country": "GI",
      "elev": 4,
      "rwy": 1829,
      "score": 110.1,
      "weather": {
        "text": "晴",
        "temp": 12,
        "cloud": 0,
        "vis": 38080,
        "wind": 16,
        "isDay": false,
        "code": 0
      },
      "photo": "images/airports/LXGB.jpg"
    },
    {
      "icao": "ESNS",
      "role": "scenic",
      "name": "Skellefteå Airport",
      "city": "Skellefteå",
      "country": "SE",
      "elev": 48,
      "rwy": 2520,
      "score": -15.7,
      "weather": {
        "text": "阴",
        "temp": 1,
        "cloud": 100,
        "vis": 55520,
        "wind": 9,
        "isDay": false,
        "code": 3
      },
      "photo": "images/picks/2026-12-21/ESNS.jpg"
    }
  ],
  "history": [
    "VIDP",
    "ZULS",
    "EGPC",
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
    "ESNS"
  ]
};
