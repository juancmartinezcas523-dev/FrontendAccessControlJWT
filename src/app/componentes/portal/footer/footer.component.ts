import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../../../objetos/servicios/seguridad/usuario/usuario.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent implements OnInit {
  userService = inject(UsuarioService);

  ngOnInit(): void { }

}
