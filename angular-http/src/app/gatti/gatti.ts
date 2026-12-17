import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CatFact } from '../modelli/cat-fact';
import { CatService } from '../services/cat-service';

@Component({
  imports: [],
  selector: 'app-gatti',
  styleUrl: './gatti.css',
  templateUrl: './gatti.html',
})
export class Gatti {
  private readonly catService = inject(CatService);

  readonly fact = signal<CatFact | null>(null);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);

  caricaFatto(): void {
    this.loading.set(true);
    this.errore.set(null);

    this.catService.getFact().subscribe({
      next: (dato) => {
        this.fact.set(dato);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errore.set(`Errore ${err.status}: ${err.message}`);
        this.loading.set(false);
      },
    });
  }
}
