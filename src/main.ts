type WeatherInfo = {
  timeLabel: string;
  temperatureC: number;
  windSpeedMs: number;
  rainChancePct: number;
};

function decideRainGear(info: WeatherInfo): string {
  if (info.rainChancePct < 30) return "不要";
  if (info.windSpeedMs >= 8) return "レインコート（強風のため傘NG）";
  return "傘";
}

const sampleWeather: WeatherInfo = {
  timeLabel: "12:00",
  temperatureC: 4,
  windSpeedMs: 10,
  rainChancePct: 70,
};

const gear = decideRainGear(sampleWeather);

const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML = `
  <h1>室蘭の天気</h1>
  <p>時間: ${sampleWeather.timeLabel}</p>
  <p>気温: ${sampleWeather.temperatureC}℃ / 風速: ${sampleWeather.windSpeedMs}m/s / 降水確率: ${sampleWeather.rainChancePct}%</p>
  <h2>持ち物判定: ${gear}</h2>
`;