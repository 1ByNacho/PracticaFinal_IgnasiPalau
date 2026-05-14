import { Component, inject, signal } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { ResidusService } from '../../services/residus.service';
import { Residu, EstatResidu } from '../../models/residu.model';
import { ResidusFormComponent } from '../residu-form/residu-form.component';

@Component({
  selector: 'app-residu-list',
  standalone: true,
  imports: [CommonModule, NgClass, ResidusFormComponent],
  templateUrl: './residu-list.component.html',
  styleUrl: './residu-list.component.scss'
})
export class ResidusListComponent {
  service = inject(ResidusService);

  mostrarFormulari = signal(false);
  nomesPendents = signal(false);
  eliminantId = signal<string | null>(null);

  get llista() {
    return this.nomesPendents()
      ? this.service.residusPendents()
      : this.service.residus();
  }

  toggleEstat(residu: Residu): void {
    const nou: EstatResidu = residu.estat === 'Pendent' ? 'Processat' : 'Pendent';
    this.service.actualitzarEstat(residu.id, nou);
  }

  confirmarEliminar(id: string): void {
    this.eliminantId.set(id);
  }

  eliminar(id: string): void {
    this.service.eliminar(id);
    this.eliminantId.set(null);
  }

  cancelEliminar(): void {
    this.eliminantId.set(null);
  }

  tipusBadgeClass(tipus: string): Record<string, boolean> {
    return {
      'badge--danger': tipus === 'Perillós',
      'badge--success': tipus === 'Reciclable',
      'badge--warning': tipus === 'Especial',
    };
  }

  tipusIcon(tipus: string): string {
    return { 'Perillós': '☣', 'Reciclable': '♻', 'Especial': '⚡' }[tipus] ?? '●';
  }
}
