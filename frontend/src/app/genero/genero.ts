import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-genero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './genero.html',
  styleUrl: './genero.css',
})
export class Genero implements OnInit {

  generos: any[] = [];

  nuevoGenero = '';
  idEditar = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarGeneros();
  }

  cargarGeneros() {

    this.http.get<any[]>(
      'http://localhost:3001/genero'
    ).subscribe(data => {

      this.generos = data;

    });

  }

  agregarGenero() {

    if (this.nuevoGenero.trim() === '') {
      alert('Ingrese un género');
      return;
    }

    if (this.idEditar > 0) {

      this.http.put(
        `http://localhost:3001/genero/${this.idEditar}`,
        {
          genero: this.nuevoGenero
        }
      ).subscribe(() => {

        this.cargarGeneros();

        this.nuevoGenero = '';
        this.idEditar = 0;

      });

    } else {

      this.http.post(
        'http://localhost:3001/genero',
        {
          genero: this.nuevoGenero
        }
      ).subscribe(() => {

        this.cargarGeneros();

        this.nuevoGenero = '';

      });

    }

  }

  editarGenero(genero: any) {

    this.nuevoGenero = genero.genero;
    this.idEditar = genero.idGenero;

  }

  eliminarGenero(id: number) {

    if (!confirm('¿Desea eliminar este género?')) {
      return;
    }

    this.http.delete(
      `http://localhost:3001/genero/${id}`
    ).subscribe(() => {

      this.cargarGeneros();

    });

  }

}