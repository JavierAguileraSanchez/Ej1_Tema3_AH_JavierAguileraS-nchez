import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonRouterOutlet,
  IonFooter,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { CounterComponent } from '../components/counter/counter.component';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RouterOutlet,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonRouterOutlet,
    IonFooter,
    CounterComponent,
    // Importar grid para layout de calculadora
    IonGrid,
    IonRow,
    IonCol
  ],
  templateUrl: './home.page.html'
})
export class HomePage {
  // Contador gestionado en el padre y mostrado en el hijo
  parentCount = 0;

  // Mensaje cuando el hijo alcanza una decena
  milestoneMsg = '';

  // Valores de la calculadora
  valor1: number = 0;
  valor2: number = 0;

  // Resultados de la calculadora
  resultadosCalc: { suma: number, resta: number, multi: number, div: number | string } | null = null;

  // Incrementar contador
  incrementFromParent() {
    this.parentCount++;
  }

  // Evento cuando el contador alcanza un hito
  onMilestoneReached(n: number) {
    this.milestoneMsg = `Ha llegado al ${n}`;
    setTimeout(() => this.milestoneMsg = '', 3000);
  }

  // Función para calcular operaciones básicas
  calcular() {
    const suma = this.valor1 + this.valor2;
    const resta = this.valor1 - this.valor2;
    const multi = this.valor1 * this.valor2;
    const div = this.valor2 !== 0 ? this.valor1 / this.valor2 : '∞';

    this.resultadosCalc = { suma, resta, multi, div };
  }
}
