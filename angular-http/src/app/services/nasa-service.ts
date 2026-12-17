import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { NasaApod } from '../modelli/nasa-apod';

@Injectable({ providedIn: 'root' })
export class NasaService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY';

  getApod(): Observable<NasaApod> {
    return this.http.get<NasaApod>(this.url).pipe(timeout(10000));
  }
}
  