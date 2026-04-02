import React from "react";

type Props = {
  city: string;
  temperature: string;
  wind: string;
};

const WeatherBox: React.FC<Props> = ({ city, temperature, wind }) => {
  return (
    <div className="weather-box">
      <div className="weather-item">
        <span>Город</span>
        <strong>{city}</strong>
      </div>

      <div className="weather-item">
        <span>Температура сейчас</span>
        <strong>{temperature}</strong>
      </div>

      <div className="weather-item">
        <span>Скорость ветра</span>
        <strong>{wind}</strong>
      </div>
    </div>
  );
};

export default WeatherBox;