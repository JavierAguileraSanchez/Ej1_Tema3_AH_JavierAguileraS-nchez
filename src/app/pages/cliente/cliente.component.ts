import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonItem, IonLabel, IonInput, IonFooter } from '@ionic/angular/standalone';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  standalone: true,
  selector: 'app-cliente',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonItem,
    IonLabel,
    IonInput,
    IonFooter
  ],
  templateUrl: './cliente.component.html'
})
export class ClientePage {
  clienteForm: FormGroup;

  constructor(private fb: FormBuilder, private clienteService: ClienteService, private router: Router) {
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      nacionalidad: ['', Validators.required]
    });
  }

  guardar() {
    if (this.clienteForm.valid) {
      const cliente: Cliente = this.clienteForm.value;
      this.clienteService.guardarCliente(cliente);
      this.router.navigate(['/datos-cliente']); // Redirigir a la ruta DatosCliente
    } else {
      this.clienteForm.markAllAsTouched();
    }
  }
}
