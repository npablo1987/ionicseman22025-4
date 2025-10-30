import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule} from "@ionic/angular";
import { FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [IonicModule,FormsModule, CommonModule ]
})
export class LoginComponent {

  constructor() { }

  usuario: string = "";
  contrasena: string = "";

  private router = inject(Router);

  login(){
    if(this.usuario === 'admin' && this.contrasena === '1234') {
      this.router.navigate(['/home']);
    } else {
      alert('Usuario o Contraseña Incorrectas')
    }

  }

}
