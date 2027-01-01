/* 自动生成，别手改 —— 每天北京时间 06:00 由 GitHub Actions 重新生成。
   数据源 OurAirports（机场/跑道）+ Open-Meteo（天气）。重新生成：node scripts/build-today.mjs
   字段：date 北京日期 / picks 三个方案（role: hub 好飞 / challenge 挑战 / scenic 风景）
        weather 当时的天气 / history 最近推过的机场 */
const TODAY_AUTO = {
  "date": "2027-01-01",
  "generated": "2027-01-01T02:17:53.874Z",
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
      "score": 90.5,
      "weather": {
        "text": "阴",
        "temp": 13,
        "cloud": 90,
        "vis": 18500,
        "wind": 17,
        "isDay": true,
        "code": 3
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
        "temp": 7,
        "cloud": 0,
        "vis": 41640,
        "wind": 6,
        "isDay": false,
        "code": 0
      },
      "photo": "images/airports/LXGB.jpg"
    },
    {
      "icao": "PAJN",
      "role": "scenic",
      "name": "Juneau International Airport",
      "city": "Juneau",
      "country": "US",
      "elev": 6,
      "rwy": 2700,
      "score": -63,
      "weather": {
        "text": "阵雨",
        "temp": 1,
        "cloud": 88,
        "vis": 7020,
        "wind": 10,
        "isDay": false,
        "code": 80
      },
      "photo": "images/airports/PAJN.jpg"
    }
  ],
  "history": [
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
    "PAJN",
    "ZGGG",
    "LXGB",
    "PAJN"
  ]
};
