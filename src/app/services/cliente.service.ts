import { Injectable, signal } from '@angular/core';
import { Cliente } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private clienteData = signal<Cliente>({
    nombre: '',
    apellido: '',
    email: '',
    nacionalidad: ''
  });

  setCliente(cliente: Cliente) {
    this.clienteData.set(cliente);
  }

  getCliente() {
    return this.clienteData();
  }
}