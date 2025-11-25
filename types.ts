
export interface DailyForecast {
  day: string;
  tempHigh: number;
  tempLow: number;
  condition: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: string;
  wind: string;
  location: string;
  summary: string;
  feelsLike: number;
  sources?: GroundingSource[];
  aqi: number;
  warning: string;
  tips: string[];
  isDay: boolean;
  forecast: DailyForecast[];
  localTime: string;
  localDate: string;
  timeZone: string;
}

export interface NewsItem {
  headline: string;
  summary: string;
  location: string;
  category: 'Storm' | 'Heat' | 'Cold' | 'Rain' | 'Snow' | 'General';
  url: string;
}

export enum WeatherCondition {
  Sunny = 'Sunny',
  Cloudy = 'Cloudy',
  Rainy = 'Rainy',
  Snowy = 'Snowy',
  Stormy = 'Stormy',
  Foggy = 'Foggy',
  Clear = 'Clear',
  Unknown = 'Unknown'
}

export type Unit = 'C' | 'F';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh';

export interface AppSettings {
  unit: Unit;
  language: Language;
}
