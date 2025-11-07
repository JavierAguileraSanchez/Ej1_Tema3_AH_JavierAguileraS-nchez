import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonItem, IonLabel, IonInput, IonButton } from '@ionic/angular';

@Component({
  standalone: true,
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  imports: [CommonModule, FormsModule, IonItem, IonLabel, IonInput, IonButton]
})
export class CalculadoraComponent {
  @Input() num1!: number;  // valor desde el padre
  @Input() num2!: number;  // valor desde el padre
  @Output() result = new EventEmitter<{ suma: number, resta: number, multi: number, div: number | string }>();

  resultados: { suma: number, resta: number, multi: number, div: number | string } | null = null;

  calcular() {
    const suma = this.num1 + this.num2;
    const resta = this.num1 - this.num2;
    const multi = this.num1 * this.num2;
    const div = this.num2 !== 0 ? this.num1 / this.num2 : '∞';
    
    this.resultados = { suma, resta, multi, div };
    this.result.emit(this.resultados);
  }
}
