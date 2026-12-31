const WMO_CODES = {
  0: { label: 'Clear sky', type: 'sun' },
  1: { label: 'Mainly clear', type: 'sun' },
  2: { label: 'Partly cloudy', type: 'partly' },
  3: { label: 'Overcast', type: 'cloud' },
  45: { label: 'Foggy', type: 'cloud' },
  48: { label: 'Depositing rime fog', type: 'cloud' },
  51: { label: 'Light drizzle', type: 'rain' },
  53: { label: 'Moderate drizzle', type: 'rain' },
  55: { label: 'Dense drizzle', type: 'rain' },
  61: { label: 'Slight rain', type: 'rain' },
  63: { label: 'Moderate rain', type: 'rain' },
  65: { label: 'Heavy rain', type: 'rain' },
  71: { label: 'Slight snowfall', type: 'snow' },
  73: { label: 'Moderate snowfall', type: 'snow' },
  75: { label: 'Heavy snowfall', type: 'snow' },
  80: { label: 'Rain showers', type: 'rain' },
  81: { label: 'Moderate rain showers', type: 'rain' },
  82: { label: 'Violent rain showers', type: 'rain' },
  95: { label: 'Thunderstorm', type: 'storm' },
  96: { label: 'Thunderstorm with hail', type: 'storm' },
  99: { label: 'Severe thunderstorm', type: 'storm' },
};

async function fetchFromOpenWeatherMap(city, apiKey, signal) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;
  const res = await fetch(url, { signal });
  if (res.status === 404) {
    const err = new Error('City not found');
    err.code = 'NOT_FOUND';
    throw err;
  }
  if (!res.ok) {
    throw new Error('Unable to fetch weather data');
  }
  const data = await res.json();
  const mainCondition = (data.weather?.[0]?.main || '').toLowerCase();
  let iconType = 'cloud';
  if (mainCondition.includes('clear')) iconType = 'sun';
  else if (mainCondition.includes('rain') || mainCondition.includes('drizzle')) iconType = 'rain';
  else if (mainCondition.includes('snow')) iconType = 'snow';
  else if (mainCondition.includes('thunder')) iconType = 'storm';

  return {
    city: data.name,
    country: data.sys?.country || '',
    tempC: data.main.temp,
    feelsLikeC: data.main.feels_like,
    humidity: data.main.humidity,
    windKmh: Number((data.wind.speed * 3.6).toFixed(1)),
    pressure: data.main.pressure,
    condition: data.weather?.[0]?.description || 'Clear',
    iconType,
    provider: 'OpenWeatherMap',
    updatedAt: new Date().toLocaleTimeString(),
  };
}

async function fetchFromOpenMeteo(city, signal) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city
  )}&count=1&language=en&format=json`;
  const geoRes = await fetch(geoUrl, { signal });
  if (!geoRes.ok) throw new Error('Unable to fetch weather data');
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    const err = new Error('City not found');
    err.code = 'NOT_FOUND';
    throw err;
  }

  const place = geoData.results[0];
  const wxUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m&timezone=auto`;
  const wxRes = await fetch(wxUrl, { signal });
  if (!wxRes.ok) throw new Error('Unable to fetch weather data');
  const wxData = await wxRes.json();
  const current = wxData.current;
  const info = WMO_CODES[current.weather_code] || { label: 'Partly cloudy', type: 'partly' };

  return {
    city: place.name,
    country: place.country || '',
    tempC: current.temperature_2m,
    feelsLikeC: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windKmh: current.wind_speed_10m,
    pressure: Math.round(current.surface_pressure),
    condition: info.label,
    iconType: info.type,
    provider: 'Open-Meteo (Live)',
    updatedAt: new Date().toLocaleTimeString(),
  };
}

export async function fetchWeatherByCity(city, signal) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (apiKey && apiKey.trim().length > 0) {
    return fetchFromOpenWeatherMap(city, apiKey.trim(), signal);
  }
  return fetchFromOpenMeteo(city, signal);
}
