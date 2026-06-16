import { Component } from '@angular/core';
import { Estados } from './estados/estados';
import { Genero } from './genero/genero';

@Component({
  selector: 'app-root',
  imports: [Estados, Genero],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}