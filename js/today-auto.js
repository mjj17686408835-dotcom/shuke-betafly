/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2026-12-24",
  "generated": "2026-12-24T02:01:19.930Z",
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
      "score": 108,
      "weather": {
        "text": "大部晴朗",
        "temp": 12,
        "cloud": 25,
        "vis": 12220,
        "wind": 1,
        "isDay": true,
        "code": 1
      },
      "photo": "images/airports/VNKT.jpg"
    },
    {
      "icao": "ZULS",
      "role": "challenge",
      "name": "Lhasa Gonggar International Airport",
      "city": "Shannan (Gonggar)",
      "country": "CN",
      "elev": 3570,
      "rwy": 4000,
      "score": 65,
      "weather": {
        "text": "大部晴朗",
        "temp": 3,
        "cloud": 33,
        "vis": 11880,
        "wind": 2,
        "isDay": true,
        "code": 1
      },
      "photo": "images/airports/ZULS.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -61.6,
      "weather": {
        "text": "毛毛雨",
        "temp": 3,
        "cloud": 100,
        "vis": 12380,
        "wind": 20,
        "isDay": false,
        "code": 53
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "VNKT",
    "ZULS",
    "PAJN"
  ]
};
