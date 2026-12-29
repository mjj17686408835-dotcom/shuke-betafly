/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-29",
  "generated": "2026-12-29T04:03:26.832Z",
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
        "temp": 1,
        "cloud": 0,
        "vis": 19720,
        "wind": 7,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZBAA.jpg"
    },
    {
      "icao": "VQPR",
      "role": "challenge",
      "name": "Paro International Airport",
      "city": "Paro",
      "country": "BT",
      "elev": 2245,
      "rwy": 2265,
      "score": 19.5,
      "weather": {
        "text": "阴",
        "temp": 13,
        "cloud": 89,
        "vis": 11400,
        "wind": 4,
        "isDay": true,
        "code": 3
      },
      "photo": "images/airports/VQPR.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -85,
      "weather": {
        "text": "毛毛雨",
        "temp": 0,
        "cloud": 93,
        "vis": 4700,
        "wind": 11,
        "isDay": false,
        "code": 53
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "ZBAA",
    "VQPR",
    "PAJN"
  ]
};
