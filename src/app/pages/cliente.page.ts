import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonList } from '@ionic/angular/standalone';
import { ClienteService } from '../services/cliente.service';
import { Cliente } from '../models/cliente.model';

@Component({
  standalone: true,
  selector: 'app-cliente',
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonList],
  templateUrl: './cliente.page.html'
})
export class ClientePage {
  private clienteService = inject(ClienteService);

  model: Cliente = this.clienteService.getCliente();

  feedbackActive = false;

  guardar(f: NgForm) {
    if (!f.valid) return;
    this.clienteService.setCliente(this.model);

    this.feedbackActive = true;
    setTimeout(() => this.feedbackActive = false, 1000);
  }
}
