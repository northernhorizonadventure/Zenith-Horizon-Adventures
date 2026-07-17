import React, { useState } from 'react';
import { Sun, Cloud, CloudRain, Wind, Thermometer, Droplets, MapPin } from 'lucide-react';
import { WEATHER_SIMULATIONS } from '../context/StateContext';
import { DESTINATIONS } from '../data/tours';

export const WeatherWidget: React.FC = () => {
  const [selectedLoc, setSelectedLoc] = useState<string>('hunza');
  const weather = WEATHER_SIMULATIONS[selectedLoc] || WEATHER_SIMULATIONS.hunza;

  const getWeatherIcon = (condition: string) => {
    const cond = condition.toLowerCase();
    if (cond.includes('sunny') || cond.includes('clear')) {
      return <Sun className="w-8 h-8 text-amber-400 animate-spin-slow" id="weather-sun-icon" />;
    }
    if (cond.includes('shower') || cond.includes('rain')) {
      return <CloudRain className="w-8 h-8 text-blue-400 animate-bounce" id="weather-rain-icon" />;
    }
    return <Cloud className="w-8 h-8 text-gray-300" id="weather-cloud-icon" />;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 text-slate-800 shadow-sm" id="weather-widget-container">
      <div className="flex items-center justify-between mb-4 gap-4" id="weather-header">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-800" id="weather-pin" />
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-850">Mountain Weather</span>
        </div>
        <select
          value={selectedLoc}
          onChange={(e) => setSelectedLoc(e.target.value)}
          className="bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-lg px-2 py-1 outline-none cursor-pointer focus:border-emerald-700"
          id="weather-location-select"
        >
          {DESTINATIONS.map((dest) => (
            <option key={dest.id} value={dest.id}>
              {dest.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4 justify-between" id="weather-body">
        <div className="flex items-center gap-3">
          {getWeatherIcon(weather.condition)}
          <div>
            <div className="flex items-baseline" id="weather-temp-container">
              <span className="text-3xl font-display font-bold tracking-tight text-slate-900">{weather.temp}</span>
              <span className="text-emerald-800 text-sm font-semibold">°C</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">{weather.condition}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-500 text-xs border-l border-slate-200 pl-4" id="weather-details">
          <div className="flex items-center gap-1">
            <Thermometer className="w-3.5 h-3.5 text-rose-500" />
            <span>High: {weather.temp + 3}°C</span>
          </div>
          <div className="flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-sky-500" />
            <span>{weather.windSpeed} km/h</span>
          </div>
          <div className="flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-blue-500" />
            <span>Hum: {weather.humidity}%</span>
          </div>
          <span className="text-[10px] text-emerald-800 font-mono font-medium self-center">July-Summer</span>
        </div>
      </div>
    </div>
  );
};
