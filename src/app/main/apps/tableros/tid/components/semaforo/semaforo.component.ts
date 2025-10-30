import { NgClass } from '@angular/common';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-semaforo',
  template: ` <div [ngClass]="semaforoClass" class="semaforo-circle"></div> `,
  styles: [
    `
      .semaforo-circle {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background-color: gray;
      }
      .semaforo-verde {
        background-color: #4caf50;
      }
      .semaforo-amarillo {
        background-color: #ffc107;
      }
      .semaforo-rojo {
        background-color: #d32f2f;
      }
      .semaforo-azul {
        background-color: #8ec7f5;
      }
    `,
  ],
  standalone: true,
  imports: [NgClass]
})
export class SemaforoComponent implements OnInit, OnChanges {
  @Input() kpiReal = 0;
  @Input() kpiProgramado: number | null = 100;

  semaforoClass = '';

  ngOnInit(): void {
    this.calcularSemaforo();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.kpiReal || changes.kpiProgramado) {
      this.calcularSemaforo();
    }
  }

  calcularSemaforo(): void {
    if (this.kpiProgramado === null || this.kpiProgramado === undefined || !this.kpiProgramado) {
      this.semaforoClass = 'semaforo-azul';
    } else if (this.kpiProgramado === 0) {
      this.semaforoClass = 'semaforo-verde';
    } else {
      const porcentaje = (this.kpiReal / this.kpiProgramado) * 100;
      if (porcentaje >= 100) {
        this.semaforoClass = 'semaforo-verde';
      } else if (porcentaje >= 98) {
        this.semaforoClass = 'semaforo-amarillo';
      } else {
        this.semaforoClass = 'semaforo-rojo';
      }
    }
  }
}
