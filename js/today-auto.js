/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2027-01-02",
  "generated": "2027-01-02T02:18:49.112Z",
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
        "temp": 2,
        "cloud": 0,
        "vis": 23320,
        "wind": 10,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/ZSSS.jpg"
    },
    {
      "icao": "NZQN",
      "role": "challenge",
      "name": "Queenstown Airport",
      "city": "Queenstown",
      "country": "NZ",
      "elev": 357,
      "rwy": 1891,
      "score": 46.8,
      "weather": {
        "text": "晴",
        "temp": 18,
        "cloud": 13,
        "vis": 70900,
        "wind": 12,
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
      "score": -49.3,
      "weather": {
        "text": "多云",
        "temp": 0,
        "cloud": 78,
        "vis": 1700,
        "wind": 7,
        "isDay": false,
        "code": 2
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "ZGGG",
    "LXGB",
    "PAJN",
    "ZSSS",
    "NZQN",
    "PAJN"
  ]
};
