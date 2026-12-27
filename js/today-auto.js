/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-27",
  "generated": "2026-12-27T01:04:54.753Z",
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
      "score": 60.9,
      "weather": {
        "text": "晴",
        "temp": -6,
        "cloud": 0,
        "vis": 19660,
        "wind": 9,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZBAA.jpg"
    },
    {
      "icao": "NZQN",
      "role": "challenge",
      "name": "Queenstown Airport",
      "city": "Queenstown",
      "country": "NZ",
      "elev": 357,
      "rwy": 1891,
      "score": 50,
      "weather": {
        "text": "晴",
        "temp": 25,
        "cloud": 6,
        "vis": 65920,
        "wind": 3,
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
      "score": -28.6,
      "weather": {
        "text": "阴",
        "temp": -2,
        "cloud": 100,
        "vis": 17900,
        "wind": 4,
        "isDay": false,
        "code": 3
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN"
  ]
};
