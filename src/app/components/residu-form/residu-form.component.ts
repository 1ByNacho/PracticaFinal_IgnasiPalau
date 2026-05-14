import { Component, inject, output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ResidusService } from '../../services/residus.service';
import { TipusResidu } from '../../models/residu.model';

@Component({
  selector: 'app-residu-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './residu-form.component.html',
  styleUrl: './residu-form.component.scss'
})
export class ResidusFormComponent {
  private fb      = inject(FormBuilder);
  private service = inject(ResidusService);

  tancar = output<void>();

  readonly tipusOpcions: TipusResidu[] = ['Perillós', 'Reciclable', 'Especial'];

  form = this.fb.group({
    nom:   ['', [Validators.required, Validators.minLength(3)]],
    tipus: ['Reciclable' as TipusResidu, Validators.required],
    pes:   [null as number | null, [Validators.required, Validators.min(0.1)]],
    data:  [new Date().toISOString().split('T')[0], Validators.required],
    estat: ['Pendent' as const],
  });

  get nomInvalid()  { return this.form.controls.nom.invalid  && this.form.controls.nom.touched;  }
  get pesInvalid()  { return this.form.controls.pes.invalid  && this.form.controls.pes.touched;  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const val = this.form.value;
    this.service.afegir({
      nom:   val.nom!,
      tipus: val.tipus as TipusResidu,
      pes:   val.pes!,
      data:  val.data!,
      estat: 'Pendent',
    });
    this.form.reset({
      tipus: 'Reciclable',
      data: new Date().toISOString().split('T')[0],
      estat: 'Pendent',
    });
    this.tancar.emit();
  }

  cancel(): void { this.tancar.emit(); }
}
