import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel } from '@ionic/angular/standalone';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  standalone: true,
  selector: 'app-datos-cliente',
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonItem,
    IonLabel
  ],
  templateUrl: './datos-cliente.component.html'
})
export class DatosClientePage {
  cliente: Cliente | null = null;

  constructor(private clienteService: ClienteService) {
    this.cliente = this.clienteService.obtenerCliente();
  }
}