import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { PacientesService, Paciente } from './pacientes.service';

@Controller('pacientes')
export class PacientesController {
  constructor(private readonly service: PacientesService) {}

  @Get()
  findAll(): Paciente[] {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Paciente {
    const p = this.service.findOne(id);
    if (!p) throw new NotFoundException('Paciente no encontrado');
    return p;
  }

  @Post()
  create(@Body() data: any): Paciente {
    return this.service.create(data);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() cambios: any): Paciente {
    const p = this.service.update(id, cambios);
    if (!p) throw new NotFoundException('No se pudo actualizar');
    return p;
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    const ok = this.service.delete(id);
    if (!ok) throw new NotFoundException('No se pudo eliminar');
    return { success: true };
  }
}