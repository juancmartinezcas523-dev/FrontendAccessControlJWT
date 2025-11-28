import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../../../objetos/servicios/seguridad/usuario/usuario.service';
import { Router } from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-header',
  imports: [NgbDropdownModule, NgbDropdownToggle, DatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  userService = inject(UsuarioService);
  router = inject(Router);
  fechaActual = new Date();
  ngOnInit(): void { }

  public logOut(): void {
    localStorage.removeItem('userName');
    localStorage.removeItem('appName');
    localStorage.removeItem('shortAppName');
    localStorage.removeItem('version');
    localStorage.removeItem('profileShortName');
    localStorage.removeItem('token');

    this.router.navigate(['/']);
  }    

}
