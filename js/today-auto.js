/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-30",
  "generated": "2026-12-30T02:19:01.389Z",
  "icao": "VNKT",
  "picks": [
    {
      "icao": "VNKT",
      "role": "hub",
      "name": "Tribhuvan International Airport",
      "city": "Kathmandu",
      "country": "NP",
      "elev": 1338,
      "rwy": 3350,
      "score": 49.3,
      "weather": {
        "text": "晴",
        "temp": 11,
        "cloud": 0,
        "vis": 9220,
        "wind": 2,
        "isDay": true,
        "code": 0
      },
      "photo": "images/airports/VNKT.jpg"
    },
    {
      "icao": "ZPPP",
      "role": "challenge",
      "name": "Kunming Changshui International Airport",
      "city": "Kunming",
      "country": "CN",
      "elev": 2104,
      "rwy": 4500,
      "score": 130.8,
      "weather": {
        "text": "大部晴朗",
        "temp": 14,
        "cloud": 27,
        "vis": 29100,
        "wind": 18,
        "isDay": true,
        "code": 1
      },
      "photo": "images/airports/ZPPP.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -22.3,
      "weather": {
        "text": "阴",
        "temp": -1,
        "cloud": 98,
        "vis": 78760,
        "wind": 11,
        "isDay": false,
        "code": 3
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "VNKT",
    "ZPPP",
    "PAJN"
  ]
};
