/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-28",
  "generated": "2026-12-28T01:46:28.071Z",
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
      "score": 57.4,
      "weather": {
        "text": "晴",
        "temp": -5,
        "cloud": 8,
        "vis": 18820,
        "wind": 5,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZBAA.jpg"
    },
    {
      "icao": "KASE",
      "role": "challenge",
      "name": "Aspen-Pitkin County Airport (Sardy Field)",
      "city": "Aspen",
      "country": "US",
      "elev": 2384,
      "rwy": 2440,
      "score": 39.8,
      "weather": {
        "text": "晴",
        "temp": -7,
        "cloud": 0,
        "vis": 41800,
        "wind": 7,
        "isDay": false,
        "code": 0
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
      "score": -28.6,
      "weather": {
        "text": "阴",
        "temp": 0,
        "cloud": 100,
        "vis": 19020,
        "wind": 7,
        "isDay": false,
        "code": 3
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "VNKT",
    "ZULS",
    "PAJN",
    "ZBAA",
    "VQPR",
    "PAJN",
    "ZBAA",
    "NZQN",
    "PAJN",
    "ZBAA",
    "NZQN",
    "PAJN",
    "ZBAA",
    "KASE",
    "PAJN"
  ]
};
