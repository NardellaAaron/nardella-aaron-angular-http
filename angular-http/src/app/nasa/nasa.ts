import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NasaApod } from '../modelli/nasa-apod';
import { NasaService } from '../services/nasa-service';

@Component({
  imports: [],
  selector: 'app-nasa',
  styleUrl: './nasa.css',
  templateUrl: './nasa.html',
})
export class Nasa {
  private readonly nasaService = inject(NasaService);

  readonly apod = signal<NasaApod | null>(null);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);

  caricaFoto(): void {
    this.loading.set(true);
    this.errore.set(null);

    this.nasaService.getApod().subscribe({
      next: (dato) => {
        this.apod.set(dato);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errore.set(`Errore ${err.status}: ${err.message}`);
        this.loading.set(false);
      },
    });
  }
}
