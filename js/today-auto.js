/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-31",
  "generated": "2026-12-31T02:00:20.790Z",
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
      "score": 27.7,
      "weather": {
        "text": "多云",
        "temp": -8,
        "cloud": 74,
        "vis": 19780,
        "wind": 27,
        "isDay": true,
        "code": 2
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
      "score": 63.2,
      "weather": {
        "text": "晴",
        "temp": 7,
        "cloud": 0,
        "vis": 20620,
        "wind": 2,
        "isDay": true,
        "code": 0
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
      "score": 3.4,
      "weather": {
        "text": "大部晴朗",
        "temp": -1,
        "cloud": 41,
        "vis": 75320,
        "wind": 10,
        "isDay": false,
        "code": 1
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "VNKT",
    "ZPPP",
    "PAJN",
    "ZBAA",
    "VQPR",
    "PAJN"
  ]
};
