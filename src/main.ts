import "./style.css";

type WeatherInfo = {
  temperatureC: number;
  windSpeedMs: number;
  rainChancePct: number;
};

type TimeInfo = {
  yearLabel: string;
  monthLabel: string;
  dayLabel: string;
  timeLabel: string;
};

function decideRainGear(info: WeatherInfo): string {
  if (info.rainChancePct < 30) return "不要";
  if (info.windSpeedMs >= 8) return "レインコート";
  return "傘";
}

const sampleTime:TimeInfo = {
  yearLabel: "2024",
  monthLabel: "06",
  dayLabel: "01",
  timeLabel: "12:00:00",
}
const sampleWeather: WeatherInfo = {
  temperatureC: 4,
  windSpeedMs: 10,
  rainChancePct: 70,
};

const gear = decideRainGear(sampleWeather);

const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML = `
  <header>
    <h1>室蘭の天気</h1>
    <h2>${sampleTime.yearLabel}-${sampleTime.monthLabel}-${sampleTime.dayLabel} ${sampleTime.timeLabel}</h2>
  </header>

  <main>
  </main>

  <section class="weather-details">
    <div class="weather-main">
      <img
        class="weather-icon"
        src="/sun.svg"
        alt="現在の天気"
      />
      <div class="weather-info">
        <p>気温: ${sampleWeather.temperatureC}℃</p>
      </div>
      <div class="Pop-info">
        <p>降水確率: ${sampleWeather.rainChancePct}%</p>
      </div>
    </div>
    <div class="wind-main">
      <img
        class="wind-icon"
        src="/RainCoat.svg"
        alt="風"
      />
      <div class="wind-info">
        <p>風速: ${sampleWeather.windSpeedMs} m/s</p>
      </div>
      <div class="gear-info">
        <p>"${gear}"推奨</p>
      </div>
    </div> 
  </section>
`;