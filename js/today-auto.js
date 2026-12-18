/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-18",
  "generated": "2026-12-18T01:03:50.750Z",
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
      "score": 125.6,
      "weather": {
        "text": "晴",
        "temp": -5,
        "cloud": 12,
        "vis": 19460,
        "wind": 13,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZBAA.jpg"
    },
    {
      "icao": "SKRG",
      "role": "challenge",
      "name": "Jose Maria Córdova International Airport",
      "city": "Medellín",
      "country": "CO",
      "elev": 2120,
      "rwy": 3440,
      "score": 12.5,
      "weather": {
        "text": "多云",
        "temp": 16,
        "cloud": 50,
        "vis": 5460,
        "wind": 4,
        "isDay": false,
        "code": 2
      },
      "photo": "images/picks/2026-12-18/SKRG.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -89.5,
      "weather": {
        "text": "毛毛雨",
        "temp": 5,
        "cloud": 100,
        "vis": 620,
        "wind": 21,
        "isDay": false,
        "code": 55
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
    "VYMD",
    "KASE",
    "LGSK",
    "LEIB",
    "LXGB",
    "CYXY",
    "EGLL",
    "EIWF",
    "LGSK",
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
    "PAJN"
  ]
};
