import React, { useState } from "react";
import Button from "../components/Button";
import WeatherBox from "../components/WeatherBox";
import { WeatherResponse } from "../types";

const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

const cities = {
  moscow: { name: "Москва", lat: 55.7558, lon: 37.6176 },
  spb: { name: "Санкт-Петербург", lat: 59.9343, lon: 30.3351 },
  kazan: { name: "Казань", lat: 55.7961, lon: 49.1064 },
};

const WeatherPage: React.FC = () => {
  const [cityKey, setCityKey] = useState<keyof typeof cities>("moscow");
  const [weather, setWeather] = useState<{ city: string; temp: string; wind: string } | null>(null);
  const [weatherState, setWeatherState] = useState("Выберите город и нажмите кнопку.");

  const loadWeather = async (e: React.FormEvent) => {
    e.preventDefault();

    const city = cities[cityKey];
    setWeatherState("Загрузка погоды...");
    setWeather(null);

    try {
      const res = await fetch(
        `${WEATHER_API}?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`
      );

      if (!res.ok) throw new Error();

      const data: WeatherResponse = await res.json();

      if (!data.current_weather) {
        setWeatherState("Погодные данные не найдены.");
        return;
      }

      setWeather({
        city: city.name,
        temp: `${data.current_weather.temperature} °C`,
        wind: `${data.current_weather.windspeed} км/ч`,
      });
      setWeatherState("");
    } catch {
      setWeatherState("Ошибка загрузки погоды.");
      setWeather(null);
    }
  };

  return (
    <section className="panel">
      <div className="section-head">
        <div>
          <h2>3. Open-Meteo — прогноз погоды</h2>
          <p>GET-запрос погоды по выбранному городу</p>
        </div>
      </div>

      <article className="card">
        <h3>Выбрать город</h3>
        <form onSubmit={loadWeather} className="inline-form">
          <div className="form-group">
            <label htmlFor="weather-city">Город</label>
            <select
              id="weather-city"
              value={cityKey}
              onChange={(e) => setCityKey(e.target.value as keyof typeof cities)}
            >
              <option value="moscow">Москва</option>
              <option value="spb">Санкт-Петербург</option>
              <option value="kazan">Казань</option>
            </select>
          </div>
          <Button text="Показать погоду" type="submit" className="button-primary" />
        </form>
      </article>

      <article className="card">
        <h3>Прогноз</h3>
        <div className="state-box">{weatherState}</div>
        {weather && (
          <WeatherBox
            city={weather.city}
            temperature={weather.temp}
            wind={weather.wind}
          />
        )}
      </article>
    </section>
  );
};

export default WeatherPage;