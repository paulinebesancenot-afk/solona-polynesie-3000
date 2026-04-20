export interface WeatherData {
  temperature: number
  windSpeed: number
  condition: string
  emoji: string
}

const FALLBACK: WeatherData = {
  temperature: 28,
  windSpeed: 12,
  condition: 'Tropical paradise',
  emoji: '🌴',
}

function decodeWeatherCode(code: number): { condition: string; emoji: string } {
  if (code === 0)                        return { condition: 'Clear sky',          emoji: '☀️'  }
  if (code <= 3)                         return { condition: 'Partly cloudy',       emoji: '⛅'  }
  if (code <= 48)                        return { condition: 'Foggy',               emoji: '🌫️' }
  if (code <= 57)                        return { condition: 'Light drizzle',       emoji: '🌦️' }
  if (code <= 67)                        return { condition: 'Rain',                emoji: '🌧️' }
  if (code <= 77)                        return { condition: 'Snow',                emoji: '❄️'  }
  if (code <= 82)                        return { condition: 'Rain showers',        emoji: '🌧️' }
  if (code <= 99)                        return { condition: 'Thunderstorm',        emoji: '⛈️'  }
  return { condition: 'Unknown', emoji: '🌡️' }
}

export async function fetchWeather(lat: number, lng: number): Promise<WeatherData> {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}&longitude=${lng}` +
      `&current=temperature_2m,weather_code,wind_speed_10m` +
      `&timezone=auto`

    const res = await fetch(url)
    if (!res.ok) return FALLBACK

    const json = await res.json()
    const current = json?.current
    if (!current) return FALLBACK

    const { condition, emoji } = decodeWeatherCode(current.weather_code ?? -1)

    return {
      temperature: Math.round(current.temperature_2m ?? FALLBACK.temperature),
      windSpeed:   Math.round(current.wind_speed_10m  ?? FALLBACK.windSpeed),
      condition,
      emoji,
    }
  } catch {
    return FALLBACK
  }
}
