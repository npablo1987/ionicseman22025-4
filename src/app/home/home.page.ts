import { Component } from '@angular/core';

import { IonicModule} from "@ionic/angular";
import { CommonModule } from "@angular/common";
import {person} from "ionicons/icons";


interface Persona {
  nombre: string;
  edad: number;
  comuna: string;
  pais: string;
}



@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonicModule,
    CommonModule,
  ],

})
export class HomePage {
  constructor() {

  }

  nombre: String = 'Pablo';
  edad: Number = 23;
  estaActivo: boolean = false;

  nombres: string[] = ['Pablo', 'Juan', 'Maria', 'Pedro', 'Luis'];
  edades: number[] = [23, 24, 25, 26, 27];

  persona: Persona = {
    nombre: 'Pablo',
    edad: 23,
    comuna : 'Conchalí',
    pais: 'Chile'
  }

  obtenerSaludo(): string {
    return 'Hola ' + this.nombre;
  }


  protected readonly person = person;
}
