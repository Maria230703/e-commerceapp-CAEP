/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/components/weather/weather.component.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
import { Component, inject, input, OnDestroy, OnInit } from '@angular/core';
import { CaepHorizontalLayoutComponent, CaepIconComponent, CaepMode, CaepTextComponent } from '@caep/ng-ui-kit';
import { ApplicationService } from '../../../../services/application.service';
interface WeatherData {
  temperature?: number;
  humidity?: number;
  weatherCode?: number;
}
interface LocationData {
  displayName?: string;
  city?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}
@Component({
  selector: 'eshop-weather',
  standalone: true,
  imports: [
    CaepHorizontalLayoutComponent,
    CaepIconComponent,
    CaepTextComponent
  ],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.scss'
})
export class WeatherComponent implements OnInit, OnDestroy {
  private readonly applicationService = inject(ApplicationService);
  // Input properties
  public mode = input<CaepMode>('secondary');
  public color = input<string | undefined>(undefined);
  public weatherIconSize = input<string>('5rem');
  public detailIconSize = input<string>('1.3rem');
  public detailTextSize = input<string>('1.3rem');
  public orientation = input<'vertical' | 'horizontal'>('vertical');
  public refreshInterval = input<number>(10); // in minutes
  public fallbackLocation = input<{ latitude: number; longitude: number } | undefined>({ latitude: 41.117, longitude: 16.871 }); // Default to Bari, IT
  protected meteo: WeatherData = {};
  protected location: LocationData = {};
  private intervalId?: number;
  ngOnInit(): void {
    this.loadWeather();
    this.setupRefreshInterval();
  }
  ngOnDestroy(): void {
    this.clearRefreshInterval();
  }
  private setupRefreshInterval(): void {
    const intervalMs = this.refreshInterval() * 60 * 1000; // Convert minutes to milliseconds
    this.intervalId = window.setInterval(() => {
      this.getWeather();
    }, intervalMs);
  }
  private clearRefreshInterval(): void {
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }
  protected getWeatherIcon(code: number | undefined): string {
    if (code === undefined) return 'ellipsis fa-light';
    if ([0].includes(code))
      return 'sun fa-light';
    if ([1, 2].includes(code))
      return 'cloud-sun fa-light';
    if ([3].includes(code))
      return 'cloud fa-light';
    if ([45, 48].includes(code))
      return 'fog fa-light';
    if ([51, 61, 63, 65, 80, 81].includes(code))
      return 'cloud-rain fa-light';
    if ([71, 73, 75, 85].includes(code))
      return 'snowflake fa-light';
    if ([95, 96, 99].includes(code))
      return 'cloud-bolt fa-light';
    return 'ellipsis fa-light';
  }
  private async getWeather(): Promise<void> {
    const unit = 'celsius';
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${this.location.latitude}&longitude=${this.location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=GMT&temperature_unit=${unit}`
      );
      const json = await res.json();
      const current = json.current;
      this.meteo.temperature = current.temperature_2m;
      this.meteo.humidity = current.relative_humidity_2m;
      this.meteo.weatherCode = current.weather_code;
    } catch (error) {
      this.applicationService.notifyMessage({
        message: 'Unable to fetch weather data',
        mode: 'error',
        title: 'Error'
      });
    }
  }
  private async loadWeather(): Promise<void> {
    if (!navigator.geolocation) {
      this.location.latitude = this.fallbackLocation()?.latitude;
      this.location.longitude = this.fallbackLocation()?.longitude;
      await this.getWeather();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        this.location.latitude = latitude;
        this.location.longitude = longitude;
        await this.getWeather();
      },
      async () => {
        this.location.latitude = this.fallbackLocation()?.latitude;
        this.location.longitude = this.fallbackLocation()?.longitude;
        await this.getWeather();
      },
      { timeout: 5000 }
    );
  }
}
