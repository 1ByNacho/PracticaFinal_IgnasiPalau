import { Injectable, signal, computed } from '@angular/core';
import { Residu, TipusResidu, EstatResidu } from '../models/residu.model';

@Injectable({ providedIn: 'root' })
export class ResidusService {
  private readonly STORAGE_KEY = 'ecotrack_residus';

  private _residus = signal<Residu[]>(this.loadFromStorage());

  readonly residus = this._residus.asReadonly();

  readonly residusPendents = computed(() =>
    this._residus().filter(r => r.estat === 'Pendent')
  );

  readonly totalKg = computed(() =>
    this._residus().reduce((acc, r) => acc + r.pes, 0)
  );

  readonly countPerillosos = computed(() =>
    this._residus().filter(r => r.tipus === 'Perillós').length
  );

  private loadFromStorage(): Residu[] {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return this.getDemoData();
  }

  private saveToStorage(residus: Residu[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(residus));
    } catch {}
  }

  private getDemoData(): Residu[] {
    const avui = new Date().toISOString().split('T')[0];
    return [
      { id: this.genId(), nom: 'Oli hidràulic usat',   tipus: 'Perillós',   pes: 45.5,  data: avui, estat: 'Pendent'   },
      { id: this.genId(), nom: 'Cartró industrial',     tipus: 'Reciclable', pes: 120.0, data: avui, estat: 'Pendent'   },
      { id: this.genId(), nom: 'Bateries de plom',      tipus: 'Especial',   pes: 80.2,  data: avui, estat: 'Processat' },
      { id: this.genId(), nom: 'Dissolvents orgànics',  tipus: 'Perillós',   pes: 22.8,  data: avui, estat: 'Pendent'   },
      { id: this.genId(), nom: 'Plàstic HDPE',          tipus: 'Reciclable', pes: 55.0,  data: avui, estat: 'Processat' },
    ];
  }

  private genId(): string {
    return `ECO-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
  }

  afegir(data: Omit<Residu, 'id'>): void {
    const nou: Residu = { id: this.genId(), ...data };
    const actualitzats = [...this._residus(), nou];
    this._residus.set(actualitzats);
    this.saveToStorage(actualitzats);
  }

  actualitzarEstat(id: string, estat: EstatResidu): void {
    const actualitzats = this._residus().map(r => r.id === id ? { ...r, estat } : r);
    this._residus.set(actualitzats);
    this.saveToStorage(actualitzats);
  }

  eliminar(id: string): void {
    const actualitzats = this._residus().filter(r => r.id !== id);
    this._residus.set(actualitzats);
    this.saveToStorage(actualitzats);
  }
}
