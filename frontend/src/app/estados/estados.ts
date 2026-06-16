import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-estados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estados.html',
  styleUrl: './estados.css',
})
export class Estados implements OnInit {

  estados: any[] = [];

  nuevoEstado = '';
  idEditar = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarEstados();
  }

  cargarEstados() {

    this.http.get<any[]>(
      'http://localhost:3001/estados'
    ).subscribe(data => {

      this.estados = data;

    });

  }

  agregarEstado() {

    if (this.nuevoEstado.trim() === '') {
      alert('Ingrese un estado');
      return;
    }

    if (this.idEditar > 0) {

      this.http.put(
        `http://localhost:3001/estados/${this.idEditar}`,
        {
          nombre: this.nuevoEstado
        }
      ).subscribe(() => {

        this.cargarEstados();

        this.nuevoEstado = '';
        this.idEditar = 0;

      });

    } else {

      this.http.post(
        'http://localhost:3001/estados',
        {
          nombre: this.nuevoEstado
        }
      ).subscribe(() => {

        this.cargarEstados();

        this.nuevoEstado = '';

      });

    }

  }

  editarEstado(estado: any) {

    this.nuevoEstado = estado.nombre;
    this.idEditar = estado.idEstado;

  }

  eliminarEstado(id: number) {

  if (!confirm('¿Desea eliminar este estado?')) {
    return;
  }

  this.http.delete(
    `http://localhost:3001/estados/${id}`
  ).subscribe(() => {

    this.cargarEstados();

  });

}

}