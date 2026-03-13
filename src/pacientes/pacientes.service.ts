import { Injectable } from '@nestjs/common';

export class Paciente {
  id: number;
  nombre: string;
  edad: number;
  genero: string;
  telefono: string;
}

@Injectable()
export class PacientesService {
  private pacientes: Paciente[] = [];
  private nextId = 1;

  findAll(): Paciente[] {
    return this.pacientes;
  }

  findOne(id: number): Paciente | undefined {
    return this.pacientes.find(p => p.id === id);
  }

  create(data: Omit<Paciente, 'id'>): Paciente {
    const nuevo = { id: this.nextId++, ...data };
    this.pacientes.push(nuevo);
    return nuevo;
  }

  update(id: number, cambios: Partial<Omit<Paciente, 'id'>>): Paciente | null {
    const index = this.pacientes.findIndex(p => p.id === id);
    if (index === -1) return null;
    this.pacientes[index] = { ...this.pacientes[index], ...cambios };
    return this.pacientes[index];
  }

  delete(id: number): boolean {
    const index = this.pacientes.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.pacientes.splice(index, 1);
    return true;
  }
}